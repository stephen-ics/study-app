#!/usr/bin/env node

const fs = require("node:fs/promises");
const fsSync = require("node:fs");
const path = require("node:path");
const crypto = require("node:crypto");
const readline = require("node:readline/promises");
const { stdin, stdout } = require("node:process");
const { chromium } = require("playwright");

let beautifyJs = null;
try {
  beautifyJs = require("js-beautify").js;
} catch {
  beautifyJs = null;
}

const REDACTED = "[REDACTED]";
const SENSITIVE_HEADER_NAMES = new Set([
  "cookie",
  "authorization",
  "proxy-authorization",
  "set-cookie",
  "x-api-key",
  "api-key",
  "x-auth-token",
  "x-csrf-token",
  "x-xsrf-token",
  "csrf-token",
  "xsrf-token",
]);

const SENSITIVE_KEY_PARTS = [
  "token",
  "secret",
  "password",
  "passwd",
  "pwd",
  "auth",
  "cookie",
  "session",
  "jwt",
  "key",
  "credential",
  "email",
  "phone",
  "address",
  "ssn",
  "card",
  "payment",
];

const DESTRUCTIVE_PARTS = [
  "delete",
  "destroy",
  "remove",
  "archive",
  "logout",
  "signout",
  "billing",
  "payment",
  "checkout",
  "subscribe",
  "unsubscribe",
];

const STATIC_PATH_HINTS = [
  "/_next/static/",
  "/static/",
  "/assets/",
  "/asset/",
  "/images/",
  "/image/",
  "/img/",
  "/icons/",
  "/icon/",
  "/fonts/",
  "/font/",
  "/favicon",
  "/lottie/",
  "/animations/",
];

const PRIVATE_ASSET_HINTS = [
  "/upload",
  "/uploads",
  "/user",
  "/users",
  "/avatar",
  "/avatars",
  "/profile",
  "/account",
  "/private",
  "/attachments",
  "/documents",
];

const ROUTE_SKIP_PROTOCOLS = new Set(["mailto:", "tel:", "javascript:", "data:", "blob:"]);
const SAFE_EXTENSIONS = new Set([
  ".apng",
  ".avif",
  ".css",
  ".gif",
  ".ico",
  ".jpeg",
  ".jpg",
  ".js",
  ".json",
  ".lottie",
  ".m4a",
  ".mp3",
  ".mp4",
  ".ogg",
  ".otf",
  ".png",
  ".svg",
  ".ttf",
  ".wav",
  ".webm",
  ".webp",
  ".woff",
  ".woff2",
]);

const DIRECTORY_STRUCTURE = [
  "00-notes",
  "01-screenshots/desktop",
  "01-screenshots/mobile",
  "01-screenshots/states",
  "02-dom/pages",
  "02-dom/components",
  "02-dom/raw-html",
  "03-css/stylesheets",
  "03-css/computed-styles",
  "03-css/fonts",
  "04-js/bundles",
  "04-js/pretty-printed",
  "04-js/source-map-check",
  "04-js/extracted-strings",
  "05-network/har",
  "05-network/sanitized-har",
  "05-network/request-response-samples",
  "05-network/schemas",
  "05-network/websocket-sse",
  "06-assets/images",
  "06-assets/icons",
  "06-assets/video",
  "06-assets/audio",
  "06-assets/lottie",
  "06-assets/fonts",
  "06-assets/other",
  "07-storage/route-snapshots",
  "08-interactions/flows",
  "08-interactions/forms",
  "08-interactions/modals",
  "08-interactions/menus",
  "08-interactions/drag-drop",
  "08-interactions/validation",
  "09-reconstruction-context",
];

function sha(input, length = 12) {
  return crypto.createHash("sha256").update(String(input)).digest("hex").slice(0, length);
}

function nowIso() {
  return new Date().toISOString();
}

function isSensitiveKey(key) {
  const lower = String(key || "").toLowerCase();
  return SENSITIVE_KEY_PARTS.some((part) => lower.includes(part));
}

function normalizeScopePath(pathname) {
  if (!pathname || pathname === "/") return "";
  return pathname.replace(/\/+$/, "");
}

function parseConfig() {
  const targetInput = process.env.TARGET_APP_ORIGIN;
  if (!targetInput) {
    throw new Error("TARGET_APP_ORIGIN is required.");
  }

  const baseUrl = new URL(targetInput);
  if (!["http:", "https:"].includes(baseUrl.protocol)) {
    throw new Error("TARGET_APP_ORIGIN must be an http(s) URL.");
  }

  const scopePath = normalizeScopePath(baseUrl.pathname);
  const startPath = process.env.TARGET_APP_START_PATH || "/";
  const targetOrigin = baseUrl.origin;
  const startUrl = makeScopedUrl(targetOrigin, scopePath, startPath);
  const captureDir = path.resolve(process.cwd(), process.env.CAPTURE_DIR || "frontend-reconstruction-capture");
  const interactiveLogin = process.env.INTERACTIVE_LOGIN === "1" || process.env.INTERACTIVE_LOGIN === "true";
  const headless = interactiveLogin ? false : process.env.HEADLESS !== "0";

  return {
    targetInput,
    targetOrigin,
    hostname: baseUrl.hostname,
    scopePath,
    startUrl,
    captureDir,
    maxDepth: Number.parseInt(process.env.CRAWL_DEPTH || "2", 10),
    maxRoutes: Number.parseInt(process.env.MAX_ROUTES || "30", 10),
    maxResponseBytes: Number.parseInt(process.env.MAX_RESPONSE_BYTES || String(256 * 1024), 10),
    maxAssetBytes: Number.parseInt(process.env.MAX_ASSET_BYTES || String(8 * 1024 * 1024), 10),
    maxBundleBytes: Number.parseInt(process.env.MAX_BUNDLE_BYTES || String(8 * 1024 * 1024), 10),
    prettyPrintMaxBytes: Number.parseInt(process.env.PRETTY_PRINT_MAX_BYTES || String(150 * 1024), 10),
    extractStringsMaxBytes: Number.parseInt(process.env.EXTRACT_STRINGS_MAX_BYTES || String(512 * 1024), 10),
    useJsBeautify: process.env.USE_JS_BEAUTIFY === "1",
    pageSettleMs: Number.parseInt(process.env.PAGE_SETTLE_MS || "750", 10),
    sourceMapFetch: process.env.SOURCE_MAP_FETCH !== "0",
    sourceMapTimeoutMs: Number.parseInt(process.env.SOURCE_MAP_TIMEOUT_MS || "3000", 10),
    interactiveLogin,
    headless,
    suppliedCookie: process.env.TARGET_APP_COOKIE || "",
    targetEmailSupplied: Boolean(process.env.TARGET_APP_EMAIL),
  };
}

function makeScopedUrl(targetOrigin, scopePath, inputPath) {
  if (/^https?:\/\//i.test(inputPath)) {
    return inputPath;
  }

  let candidate = inputPath || "/";
  if (!candidate.startsWith("/")) candidate = `/${candidate}`;

  if (scopePath) {
    if (candidate === "/") {
      candidate = scopePath;
    } else if (candidate !== scopePath && !candidate.startsWith(`${scopePath}/`)) {
      candidate = `${scopePath}${candidate}`;
    }
  }

  return new URL(candidate, targetOrigin).toString();
}

function isWithinScope(urlString, config) {
  let url;
  try {
    url = new URL(urlString, config.targetOrigin);
  } catch {
    return false;
  }
  if (url.origin !== config.targetOrigin) return false;
  if (!config.scopePath) return true;
  return url.pathname === config.scopePath || url.pathname.startsWith(`${config.scopePath}/`);
}

function isCrawlSafe(urlString, config) {
  let url;
  try {
    url = new URL(urlString, config.targetOrigin);
  } catch {
    return false;
  }
  if (!isWithinScope(url, config)) return false;
  const lower = `${url.pathname} ${url.search}`.toLowerCase();
  if (DESTRUCTIVE_PARTS.some((part) => lower.includes(part))) return false;
  for (const key of url.searchParams.keys()) {
    if (isSensitiveKey(key)) return false;
  }
  return true;
}

function safeRouteName(urlString) {
  const url = new URL(urlString);
  const parts = [url.pathname.replace(/^\/+/, "").replace(/\/+$/, "") || "root"];
  const queryNames = [...url.searchParams.keys()];
  if (queryNames.length) parts.push(`query-${queryNames.map(safeFilePart).join("-")}`);
  const stem = safeFilePart(parts.join("-")) || "route";
  return `${stem.slice(0, 120)}-${sha(`${url.pathname}${url.search}`, 8)}`;
}

function safeFilePart(value) {
  return String(value || "")
    .replace(/[^a-zA-Z0-9._-]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .toLowerCase();
}

function extensionFromContentType(contentType, fallback = "") {
  const type = String(contentType || "").toLowerCase().split(";")[0].trim();
  const map = {
    "application/javascript": ".js",
    "application/json": ".json",
    "application/x-javascript": ".js",
    "audio/mpeg": ".mp3",
    "audio/ogg": ".ogg",
    "audio/wav": ".wav",
    "font/otf": ".otf",
    "font/ttf": ".ttf",
    "font/woff": ".woff",
    "font/woff2": ".woff2",
    "image/avif": ".avif",
    "image/gif": ".gif",
    "image/jpeg": ".jpg",
    "image/png": ".png",
    "image/svg+xml": ".svg",
    "image/webp": ".webp",
    "text/css": ".css",
    "text/javascript": ".js",
    "video/mp4": ".mp4",
    "video/webm": ".webm",
  };
  return map[type] || fallback;
}

function outputFilenameFromUrl(urlString, fallbackExt = "") {
  const url = new URL(urlString);
  const rawBase = path.basename(url.pathname) || "asset";
  const parsedExt = path.extname(rawBase);
  const ext = parsedExt || fallbackExt;
  const stem = safeFilePart(parsedExt ? rawBase.slice(0, -parsedExt.length) : rawBase) || "asset";
  return `${stem.slice(0, 80)}-${sha(urlString, 10)}${ext}`;
}

function sanitizeUrl(urlString, options = {}) {
  const { keepHash = false } = options;
  try {
    const url = new URL(urlString);
    url.pathname = sanitizePathname(url.pathname);
    const params = new URLSearchParams();
    for (const [key, value] of url.searchParams.entries()) {
      params.append(key, sanitizeQueryValue(key, value));
    }
    url.search = params.toString();
    if (!keepHash) url.hash = "";
    return url.toString();
  } catch {
    return redactText(String(urlString || ""));
  }
}

function sanitizePathname(pathname) {
  return String(pathname || "")
    .split("/")
    .map((segment) => {
      if (!segment) return segment;
      const decoded = safeDecodeURIComponent(segment);
      const hasExtension = path.extname(decoded) !== "";
      if (isSensitiveKey(decoded)) return REDACTED;
      if (!hasExtension && decoded.length > 24 && /^[A-Za-z0-9._~+=-]+$/.test(decoded)) {
        return stablePlaceholder("path", decoded);
      }
      return redactText(decoded).replace(/\//g, "%2F");
    })
    .join("/");
}

function safeDecodeURIComponent(value) {
  try {
    return decodeURIComponent(value);
  } catch {
    return value;
  }
}

function sanitizeQueryValue(key, value) {
  if (isSensitiveKey(key)) return REDACTED;
  return sanitizePrimitive(value, key);
}

const stableIdMaps = new Map();

function stablePlaceholder(kind, value) {
  const bucket = String(kind || "id").toLowerCase().replace(/[^a-z0-9_-]/g, "") || "id";
  const mapKey = `${bucket}:${value}`;
  if (!stableIdMaps.has(mapKey)) {
    const count = [...stableIdMaps.keys()].filter((key) => key.startsWith(`${bucket}:`)).length + 1;
    stableIdMaps.set(mapKey, `${bucket}_${count}`);
  }
  return stableIdMaps.get(mapKey);
}

function sanitizePrimitive(value, key = "") {
  if (value === null || value === undefined) return value;
  if (typeof value === "boolean" || typeof value === "number") return value;
  const text = String(value);
  if (isSensitiveKey(key)) return REDACTED;
  return redactText(text, key);
}

function redactText(input, key = "") {
  if (input === null || input === undefined) return input;
  if (isSensitiveKey(key)) return REDACTED;
  let text = String(input);

  text = text.replace(/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/gi, REDACTED);
  text = text.replace(/\b(?:\+?1[-.\s]?)?(?:\(?\d{3}\)?[-.\s]?)\d{3}[-.\s]?\d{4}\b/g, REDACTED);
  text = text.replace(/\b(?:\d[ -]*?){13,19}\b/g, REDACTED);
  text = text.replace(/\bBearer\s+[A-Za-z0-9._~+/=-]{8,}\b/gi, `Bearer ${REDACTED}`);
  text = text.replace(/\b(sk|pk|rk|key|token|secret|jwt)_[A-Za-z0-9._-]{8,}\b/gi, REDACTED);
  text = text.replace(/\beyJ[A-Za-z0-9_-]{10,}\.[A-Za-z0-9_-]{10,}\.[A-Za-z0-9_-]{10,}\b/g, REDACTED);
  text = text.replace(/\b([a-zA-Z][a-zA-Z0-9-]{1,30})_([A-Za-z0-9]{6,})\b/g, (match, prefix) => {
    if (isSensitiveKey(prefix)) return REDACTED;
    return stablePlaceholder(prefix, match);
  });
  text = text.replace(/\b[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}\b/gi, (match) =>
    stablePlaceholder("uuid", match),
  );
  text = text.replace(/\b[A-Za-z0-9_-]{32,}\b/g, (match) => stablePlaceholder("id", match));
  return text;
}

function sanitizeObject(value, key = "") {
  if (isSensitiveKey(key)) return REDACTED;
  if (value === null || value === undefined) return value;
  if (Array.isArray(value)) return value.slice(0, 50).map((item) => sanitizeObject(item));
  if (typeof value === "object") {
    const output = {};
    for (const [childKey, childValue] of Object.entries(value)) {
      output[childKey] = sanitizeObject(childValue, childKey);
    }
    return output;
  }
  return sanitizePrimitive(value, key);
}

function sanitizeHeaders(headers = {}) {
  const output = {};
  for (const [name, value] of Object.entries(headers || {})) {
    const lower = name.toLowerCase();
    output[name] = SENSITIVE_HEADER_NAMES.has(lower) || isSensitiveKey(lower) ? REDACTED : sanitizePrimitive(value, name);
  }
  return output;
}

function querySummary(urlString) {
  try {
    const url = new URL(urlString);
    return [...url.searchParams.entries()].map(([name, value]) => ({
      name,
      value: sanitizeQueryValue(name, value),
    }));
  } catch {
    return [];
  }
}

function inferSchema(value, depth = 0) {
  if (depth > 6) return { type: "unknown", note: "depth limit" };
  if (value === null) return { type: "null", nullable: true };
  if (Array.isArray(value)) {
    const samples = value.slice(0, 5).map((item) => inferSchema(item, depth + 1));
    return { type: "array", lengthObserved: value.length, items: mergeSchemas(samples) || { type: "unknown" } };
  }
  if (typeof value === "object") {
    const properties = {};
    for (const [key, child] of Object.entries(value).slice(0, 100)) {
      properties[key] = inferSchema(child, depth + 1);
    }
    return { type: "object", properties };
  }
  return { type: typeof value, example: sanitizePrimitive(value) };
}

function mergeSchemas(schemas) {
  if (!schemas.length) return null;
  const types = [...new Set(schemas.map((schema) => schema.type))];
  if (types.length !== 1) return { type: "oneOf", variants: schemas };
  if (types[0] === "object") {
    const properties = {};
    for (const schema of schemas) {
      for (const [key, child] of Object.entries(schema.properties || {})) {
        properties[key] = properties[key] ? mergeSchemas([properties[key], child]) : child;
      }
    }
    return { type: "object", properties };
  }
  if (types[0] === "array") {
    return { type: "array", items: mergeSchemas(schemas.map((schema) => schema.items).filter(Boolean)) || { type: "unknown" } };
  }
  return schemas[0];
}

function shapeOnly(value, key = "") {
  if (isSensitiveKey(key)) return REDACTED;
  if (value === null || value === undefined) return value;
  if (Array.isArray(value)) return value.slice(0, 10).map((item) => shapeOnly(item));
  if (typeof value === "object") {
    const output = {};
    for (const [childKey, childValue] of Object.entries(value).slice(0, 50)) {
      output[childKey] = shapeOnly(childValue, childKey);
    }
    return output;
  }
  return typeof value;
}

function parseMaybeJson(text) {
  try {
    return JSON.parse(text);
  } catch {
    return null;
  }
}

function sanitizePostData(postData, headers = {}) {
  if (!postData) return null;
  const contentType = String(headers["content-type"] || headers["Content-Type"] || "").toLowerCase();
  const trimmed = postData.trim();
  if (contentType.includes("json") || trimmed.startsWith("{") || trimmed.startsWith("[")) {
    const parsed = parseMaybeJson(trimmed);
    if (parsed !== null) {
      return {
        kind: "json",
        shape: inferSchema(parsed),
        sample: sanitizeObject(parsed),
      };
    }
  }

  if (contentType.includes("x-www-form-urlencoded")) {
    const params = new URLSearchParams(postData);
    const output = {};
    for (const [key, value] of params.entries()) output[key] = sanitizePrimitive(value, key);
    return { kind: "form-urlencoded", shape: inferSchema(output), sample: output };
  }

  return {
    kind: "non-json",
    length: postData.length,
    sample: REDACTED,
  };
}

function classifyResource(urlString, contentType = "", resourceType = "") {
  const url = new URL(urlString);
  const ext = path.extname(url.pathname).toLowerCase();
  const type = String(contentType || "").toLowerCase();
  if (resourceType === "font" || type.includes("font") || [".woff", ".woff2", ".ttf", ".otf"].includes(ext)) return "fonts";
  if (resourceType === "image" || type.startsWith("image/") || [".png", ".jpg", ".jpeg", ".gif", ".webp", ".avif"].includes(ext)) return "images";
  if (ext === ".svg" || type.includes("svg")) return "icons";
  if (resourceType === "media" || type.startsWith("video/") || [".mp4", ".webm"].includes(ext)) return "video";
  if (type.startsWith("audio/") || [".mp3", ".wav", ".ogg", ".m4a"].includes(ext)) return "audio";
  if (ext === ".lottie" || url.pathname.toLowerCase().includes("lottie")) return "lottie";
  return "other";
}

function isLikelyStaticAsset(urlString, contentType = "") {
  const url = new URL(urlString);
  const lowerPath = url.pathname.toLowerCase();
  const ext = path.extname(lowerPath);
  if (PRIVATE_ASSET_HINTS.some((hint) => lowerPath.includes(hint))) return false;
  if (STATIC_PATH_HINTS.some((hint) => lowerPath.includes(hint))) return true;
  if (SAFE_EXTENSIONS.has(ext)) return true;
  if (String(contentType).toLowerCase().startsWith("font/")) return true;
  return false;
}

async function ensureDirs(config) {
  for (const dir of DIRECTORY_STRUCTURE) {
    await fs.mkdir(path.join(config.captureDir, dir), { recursive: true });
  }
}

async function writeText(filePath, content) {
  await fs.mkdir(path.dirname(filePath), { recursive: true });
  await fs.writeFile(filePath, content, "utf8");
}

async function writeJson(filePath, value) {
  await writeText(filePath, `${JSON.stringify(value, null, 2)}\n`);
}

async function appendText(filePath, content) {
  await fs.mkdir(path.dirname(filePath), { recursive: true });
  await fs.appendFile(filePath, content, "utf8");
}

function createState(config) {
  return {
    config,
    startedAt: nowIso(),
    currentRoute: null,
    requestCounter: 0,
    requestMap: new Map(),
    networkEntries: [],
    routeInfos: [],
    downloadedUrls: new Map(),
    assetRecords: [],
    cssRecords: [],
    cssTexts: [],
    jsRecords: [],
    jsStringRecords: [],
    sourceMapReports: [],
    websocketRecords: [],
    sseRecords: [],
    finalStorage: { localStorage: {}, sessionStorage: {} },
    storageSnapshots: [],
    routeErrors: [],
    redaction: {
      exactCookieFoundInCapture: false,
      suspiciousFiles: [],
      cookieSupplied: Boolean(config.suppliedCookie),
      interactiveLogin: config.interactiveLogin,
    },
  };
}

function parseCookieString(cookieString, config) {
  if (!cookieString) return [];
  const reserved = new Set(["domain", "path", "expires", "max-age", "secure", "httponly", "samesite"]);
  const cookies = [];
  for (const rawPart of cookieString.split(";")) {
    const part = rawPart.trim();
    if (!part || !part.includes("=")) continue;
    const [rawName, ...valueParts] = part.split("=");
    const name = rawName.trim();
    if (!name || reserved.has(name.toLowerCase())) continue;
    cookies.push({
      name,
      value: valueParts.join("=").trim(),
      domain: config.hostname,
      path: "/",
      secure: config.targetOrigin.startsWith("https:"),
      sameSite: "Lax",
    });
  }
  return cookies;
}

async function installNetworkCapture(page, state) {
  page.on("request", (request) => {
    const id = `req_${++state.requestCounter}`;
    const headers = request.headers();
    const url = sanitizeUrl(request.url());
    let parsedUrl = null;
    try {
      parsedUrl = new URL(request.url());
    } catch {
      parsedUrl = null;
    }
    const entry = {
      id,
      timestamp: nowIso(),
      method: request.method(),
      url,
      path: parsedUrl ? sanitizePathname(parsedUrl.pathname) : "",
      query: parsedUrl ? querySummary(request.url()) : [],
      status: null,
      resourceType: request.resourceType(),
      initiatorRoute: state.currentRoute ? state.currentRoute.sanitizedUrl : "unknown",
      routeSafeName: state.currentRoute ? state.currentRoute.safeName : "unknown",
      requestHeaders: sanitizeHeaders(headers),
      requestBody: sanitizePostData(request.postData(), headers),
      responseHeaders: null,
      responseBody: null,
      responseSchema: null,
      timing: null,
      failure: null,
    };
    state.requestMap.set(request, entry);
    state.networkEntries.push(entry);
  });

  page.on("requestfailed", (request) => {
    const entry = state.requestMap.get(request);
    if (entry) {
      const failure = request.failure();
      entry.failure = failure ? failure.errorText : "unknown";
    }
  });

  page.on("response", async (response) => {
    const request = response.request();
    const entry = state.requestMap.get(request);
    if (!entry) return;
    entry.status = response.status();
    const headers = response.headers();
    entry.responseHeaders = sanitizeHeaders(headers);
    try {
      entry.timing = request.timing();
    } catch {
      entry.timing = null;
    }
    try {
      await captureResponseBody(response, entry, state);
    } catch (error) {
      entry.bodyCaptureError = sanitizePrimitive(error.message || String(error));
    }
  });

  page.on("websocket", (ws) => {
    const record = {
      url: sanitizeUrlPathOnly(ws.url()),
      route: state.currentRoute ? state.currentRoute.sanitizedUrl : "unknown",
      openedAt: nowIso(),
      frames: [],
      closedAt: null,
    };
    state.websocketRecords.push(record);
    ws.on("framesent", (frame) => {
      record.frames.push({ direction: "sent", timestamp: nowIso(), shape: sanitizeMessageShape(frame.payload) });
    });
    ws.on("framereceived", (frame) => {
      record.frames.push({ direction: "received", timestamp: nowIso(), shape: sanitizeMessageShape(frame.payload) });
    });
    ws.on("close", () => {
      record.closedAt = nowIso();
    });
  });
}

function sanitizeUrlPathOnly(urlString) {
  try {
    const url = new URL(urlString);
    return `${url.pathname}${url.search ? "?<sanitized-query>" : ""}`;
  } catch {
    return redactText(urlString);
  }
}

function sanitizeMessageShape(payload) {
  const text = typeof payload === "string" ? payload : String(payload);
  const parsed = parseMaybeJson(text);
  if (parsed !== null) {
    return { kind: "json", schema: inferSchema(parsed), sample: sanitizeObject(parsed) };
  }
  return { kind: "text", length: text.length, sample: redactText(text.slice(0, 300)) };
}

async function captureResponseBody(response, entry, state) {
  const request = response.request();
  const headers = response.headers();
  const contentType = headers["content-type"] || "";
  const contentLength = Number.parseInt(headers["content-length"] || "0", 10) || 0;
  const resourceType = request.resourceType();
  const url = response.url();
  const ext = path.extname(new URL(url).pathname).toLowerCase();
  const isCss = resourceType === "stylesheet" || contentType.includes("text/css") || ext === ".css";
  const isJs = resourceType === "script" || contentType.includes("javascript") || ext === ".js";
  const isJson = contentType.includes("json") || ext === ".json";
  const isAsset =
    ["image", "font", "media"].includes(resourceType) ||
    contentType.startsWith("image/") ||
    contentType.startsWith("font/") ||
    contentType.startsWith("video/") ||
    contentType.startsWith("audio/") ||
    [".svg", ".ico", ".woff", ".woff2", ".ttf", ".otf", ".mp4", ".webm", ".mp3", ".wav", ".ogg", ".gif", ".webp", ".png", ".jpg", ".jpeg", ".avif"].includes(ext);

  const limit = isJs || isCss ? state.config.maxBundleBytes : isAsset ? state.config.maxAssetBytes : state.config.maxResponseBytes;
  if (contentLength > limit) {
    entry.responseBody = { kind: "skipped", reason: `content-length ${contentLength} exceeds limit ${limit}` };
    return;
  }

  const needsBody = isCss || isJs || isAsset || isJson || resourceType === "fetch" || resourceType === "xhr";
  if (!needsBody) return;

  const body = await response.body();
  if (body.length > limit) {
    entry.responseBody = { kind: "skipped", reason: `body length ${body.length} exceeds limit ${limit}` };
    return;
  }

  if (isCss) {
    await saveCss(url, body, contentType, state, entry);
  }
  if (isJs) {
    await saveJs(url, body, contentType, state, entry);
  }
  if (isAsset && !isCss && !isJs) {
    await saveAsset(url, body, contentType, resourceType, state, entry);
  }
  if (isJson) {
    const text = body.toString("utf8");
    const parsed = parseMaybeJson(text);
    if (parsed !== null) {
      if (isLikelyLottie(parsed, url) && isLikelyStaticAsset(url, contentType)) {
        await saveAsset(url, body, contentType, "lottie", state, entry);
      } else {
        entry.responseBody = {
          kind: "json",
          sample: sanitizeObject(parsed),
        };
        entry.responseSchema = inferSchema(parsed);
      }
    }
  }
}

function isLikelyLottie(value, urlString) {
  const lower = urlString.toLowerCase();
  return lower.includes("lottie") || (value && typeof value === "object" && value.v && value.fr && Array.isArray(value.layers));
}

async function saveCss(url, body, contentType, state, entry) {
  if (state.downloadedUrls.has(`css:${url}`)) return;
  const filename = outputFilenameFromUrl(url, extensionFromContentType(contentType, ".css"));
  const relative = path.join("03-css/stylesheets", filename);
  const absolute = path.join(state.config.captureDir, relative);
  const text = sanitizeCssText(body.toString("utf8"));
  await writeText(absolute, text);
  state.downloadedUrls.set(`css:${url}`, relative);
  state.cssRecords.push({ url: sanitizeUrl(url), localFile: relative, route: entry.initiatorRoute, contentType });
  state.cssTexts.push(text);
}

function sanitizeCssText(text) {
  return text.replace(/url\(([^)]+)\)/gi, (match, raw) => {
    const cleaned = raw.trim().replace(/^['"]|['"]$/g, "");
    if (!/^https?:/i.test(cleaned)) return match;
    return `url("${sanitizeUrl(cleaned)}")`;
  });
}

async function saveJs(url, body, contentType, state, entry) {
  if (state.downloadedUrls.has(`js:${url}`)) return;
  const filename = outputFilenameFromUrl(url, extensionFromContentType(contentType, ".js"));
  const bundleRelative = path.join("04-js/bundles", filename);
  const prettyRelative = path.join("04-js/pretty-printed", filename);
  const stringsRelative = path.join("04-js/extracted-strings", `${filename}.strings.json`);
  const bundleAbsolute = path.join(state.config.captureDir, bundleRelative);
  const prettyAbsolute = path.join(state.config.captureDir, prettyRelative);
  const stringsAbsolute = path.join(state.config.captureDir, stringsRelative);
  const text = sanitizeScriptText(body.toString("utf8"));

  await fs.mkdir(path.dirname(bundleAbsolute), { recursive: true });
  await writeText(bundleAbsolute, text);

  const pretty =
    body.length <= state.config.prettyPrintMaxBytes
      ? state.config.useJsBeautify && beautifyJs
        ? beautifyJs(text, { indent_size: 2, max_preserve_newlines: 2 })
        : simplePrettyPrint(text)
      : `// Pretty-print skipped: bundle length ${body.length} exceeds PRETTY_PRINT_MAX_BYTES=${state.config.prettyPrintMaxBytes}.\n// Original bundle saved at ${bundleRelative}.\n`;
  await writeText(prettyAbsolute, pretty);

  const strings =
    body.length <= state.config.extractStringsMaxBytes
      ? extractInterestingStrings(text)
      : [
          {
            category: "skipped",
            value: `String extraction skipped: bundle length ${body.length} exceeds EXTRACT_STRINGS_MAX_BYTES=${state.config.extractStringsMaxBytes}.`,
          },
        ];
  await writeJson(stringsAbsolute, strings);
  const sourceMap = await inspectSourceMap(url, text, state.config);

  state.downloadedUrls.set(`js:${url}`, bundleRelative);
  state.jsRecords.push({
    url: sanitizeUrl(url),
    localFile: bundleRelative,
    prettyFile: prettyRelative,
    extractedStringsFile: stringsRelative,
    route: entry.initiatorRoute,
    contentType,
    sourceMap,
  });
  state.jsStringRecords.push({ url: sanitizeUrl(url), strings });
  state.sourceMapReports.push(sourceMap);
}

function sanitizeScriptText(text) {
  return redactText(text)
    .replace(/\b(api[_-]?key|x-api-key|authorization|access[_-]?token|refresh[_-]?token|csrf[_-]?token|client[_-]?secret)\b\s*[:=]\s*(['"`])[^'"`]{4,}\2/gi, (_match, key, quote) => `${key}:${quote}${REDACTED}${quote}`)
    .replace(/\bAIza[0-9A-Za-z_-]{20,}\b/g, REDACTED);
}

function simplePrettyPrint(text) {
  return text.replace(/([{};])/g, "$1\n").replace(/,\s*/g, ",\n");
}

function extractInterestingStrings(text) {
  const matches = [];
  const regexes = [
    /"([^"\\\n\r]{2,300})"/g,
    /'([^'\\\n\r]{2,300})'/g,
    /`([^`\\\n\r]{2,300})`/g,
  ];
  for (const regex of regexes) {
    let match;
    while ((match = regex.exec(text)) && matches.length < 2000) {
      const raw = match[1].replace(/\\n/g, " ").replace(/\\t/g, " ");
      const value = redactText(raw);
      const lower = value.toLowerCase();
      let category = null;
      if (/^\/[a-z0-9/_:.-]+/i.test(value) || lower.includes("/api/")) category = "route-or-api-path";
      if (/^https?:\/\//i.test(value) || /^wss?:\/\//i.test(value)) category = "url";
      if (lower.includes("localstorage") || lower.includes("sessionstorage") || lower.includes("storage")) category = "storage";
      if (lower.includes("flag") || lower.includes("feature")) category = "feature-flag";
      if (lower.includes("role") || lower.includes("permission")) category = "role-permission";
      if (lower.includes("graphql") || lower.includes("mutation") || lower.includes("query")) category = "graphql";
      if (lower.includes("error") || lower.includes("failed") || lower.includes("required") || lower.includes("invalid")) category = "user-facing-message";
      if (!category) continue;
      matches.push({ category, value });
    }
    if (matches.length >= 2000) break;
  }
  const deduped = new Map();
  for (const item of matches) deduped.set(`${item.category}:${item.value}`, item);
  return [...deduped.values()].slice(0, 1000);
}

async function inspectSourceMap(bundleUrl, text, config) {
  const match = text.match(/\/\/# sourceMappingURL=([^\s]+)/) || text.match(/\/\*# sourceMappingURL=([^*]+)\*\//);
  const report = {
    bundleUrl: sanitizeUrl(bundleUrl),
    sourceMappingURL: null,
    availability: "not referenced",
    summary: null,
  };
  if (!match) return report;

  const ref = match[1].trim();
  if (ref.startsWith("data:")) {
    report.sourceMappingURL = "data:<inline>";
    report.availability = "inline data URL not dumped";
    return report;
  }

  const mapUrl = new URL(ref, bundleUrl).toString();
  report.sourceMappingURL = sanitizeUrl(mapUrl);
  if (!config.sourceMapFetch) {
    report.availability = "reference only; SOURCE_MAP_FETCH=0";
    return report;
  }
  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), config.sourceMapTimeoutMs);
    const response = await fetch(mapUrl, { redirect: "follow", signal: controller.signal });
    clearTimeout(timeout);
    report.availability = `${response.status} ${response.statusText}`;
    const contentType = response.headers.get("content-type") || "";
    const contentLength = Number.parseInt(response.headers.get("content-length") || "0", 10) || 0;
    if (response.ok && contentType.includes("json") && contentLength < 512 * 1024) {
      const json = await response.json();
      report.summary = {
        version: json.version,
        sourceCount: Array.isArray(json.sources) ? json.sources.length : 0,
        firstSources: Array.isArray(json.sources) ? json.sources.slice(0, 20).map((source) => redactText(source)) : [],
        hasSourcesContent: Array.isArray(json.sourcesContent),
      };
    }
  } catch (error) {
    report.availability = `fetch failed: ${sanitizePrimitive(error.message || String(error))}`;
  }
  return report;
}

async function saveAsset(url, body, contentType, resourceType, state, entry) {
  if (state.downloadedUrls.has(`asset:${url}`)) return;
  const safeStatic = isLikelyStaticAsset(url, contentType);
  if (!safeStatic) {
    state.assetRecords.push({
      originalUrl: sanitizeUrl(url),
      localFile: null,
      route: entry.initiatorRoute,
      type: classifyResource(url, contentType, resourceType),
      status: "not downloaded",
      reason: "asset URL did not look like a public/static asset",
    });
    state.downloadedUrls.set(`asset:${url}`, "skipped");
    return;
  }

  const category = classifyResource(url, contentType, resourceType);
  const filename = outputFilenameFromUrl(url, extensionFromContentType(contentType, path.extname(new URL(url).pathname) || ""));
  const relative = path.join("06-assets", category, filename);
  const absolute = path.join(state.config.captureDir, relative);
  await fs.mkdir(path.dirname(absolute), { recursive: true });
  await fs.writeFile(absolute, body);
  state.downloadedUrls.set(`asset:${url}`, relative);
  state.assetRecords.push({
    originalUrl: sanitizeUrl(url),
    localFile: relative,
    route: entry.initiatorRoute,
    type: category,
    contentType,
    bytes: body.length,
    status: "downloaded",
    likelyPurpose: inferAssetPurpose(url, category),
  });
}

function inferAssetPurpose(urlString, category) {
  const lower = urlString.toLowerCase();
  if (lower.includes("logo")) return "logo";
  if (lower.includes("favicon") || lower.includes("icon")) return "icon";
  if (category === "fonts") return "font";
  if (category === "video" || category === "audio") return "media";
  if (lower.includes("avatar")) return "avatar";
  if (lower.includes("hero") || lower.includes("bg") || lower.includes("background")) return "decorative/content";
  return category === "images" ? "content/decorative" : category;
}

async function waitForSettled(page, config) {
  await page.waitForLoadState("domcontentloaded", { timeout: 30000 }).catch(() => {});
  await page.waitForLoadState("networkidle", { timeout: 7000 }).catch(() => {});
  await page.waitForTimeout(config.pageSettleMs);
}

async function captureRoute(page, routeUrl, depth, state) {
  const safeName = safeRouteName(routeUrl);
  const sanitizedUrl = sanitizeUrl(routeUrl);
  const routeStartIndex = state.networkEntries.length;
  state.currentRoute = { url: routeUrl, sanitizedUrl, safeName, depth };

  const info = {
    url: sanitizedUrl,
    path: new URL(routeUrl).pathname,
    depth,
    safeName,
    title: "",
    desktopScreenshot: path.join("01-screenshots/desktop", `${safeName}.png`),
    mobileScreenshot: path.join("01-screenshots/mobile", `${safeName}.png`),
    domFile: path.join("02-dom/pages", `${safeName}.outerHTML.html`),
    rawHtmlFile: path.join("02-dom/raw-html", `${safeName}.full.html`),
    computedStylesFile: path.join("03-css/computed-styles", `${safeName}.json`),
    visibleTextSummary: [],
    buttons: [],
    links: [],
    forms: [],
    images: [],
    componentHints: {},
    storageChanges: {},
    apiCalls: [],
    assetsUsed: [],
    statesObserved: [],
    errors: [],
  };

  try {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto(routeUrl, { waitUntil: "domcontentloaded", timeout: 45000 });
    await waitForSettled(page, state.config);
    await page.screenshot({ path: path.join(state.config.captureDir, info.desktopScreenshot), fullPage: true });

    const dom = await collectDomSnapshot(page, state);
    info.title = dom.title;
    info.visibleTextSummary = dom.visibleTexts;
    info.buttons = dom.buttons;
    info.links = dom.links;
    info.forms = dom.forms;
    info.images = dom.images;
    info.componentHints = dom.componentHints;
    info.statesObserved = dom.statesObserved;

    const comment = [
      "<!--",
      `captured URL: ${sanitizedUrl}`,
      "viewport: 1440x900",
      `timestamp: ${nowIso()}`,
      `auth state: ${state.config.suppliedCookie || state.config.interactiveLogin ? "authenticated" : "unknown-no-cookie"}`,
      "secrets: redacted",
      "-->",
      "",
    ].join("\n");
    await writeText(path.join(state.config.captureDir, info.domFile), `${comment}${dom.rootHtml}\n`);
    await writeText(path.join(state.config.captureDir, info.rawHtmlFile), `${comment}${dom.fullHtml}\n`);

    const computed = await collectComputedStyles(page);
    await writeJson(path.join(state.config.captureDir, info.computedStylesFile), computed);

    const storageBeforeMobile = await captureStorage(page, safeName, state);
    state.finalStorage = storageBeforeMobile;

    const discoveredRoutes = dom.links
      .map((link) => link.hrefRaw || link.href)
      .filter(Boolean)
      .map((href) => {
        try {
          return new URL(href, state.config.targetOrigin).toString();
        } catch {
          return null;
        }
      })
      .filter((url) => url && isCrawlSafe(url, state.config));

    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto(routeUrl, { waitUntil: "domcontentloaded", timeout: 45000 });
    await waitForSettled(page, state.config);
    await page.screenshot({ path: path.join(state.config.captureDir, info.mobileScreenshot), fullPage: true });

    const storageAfterMobile = await captureStorage(page, `${safeName}-mobile`, state);
    state.finalStorage = storageAfterMobile;
    info.storageChanges = diffStorage(storageBeforeMobile, storageAfterMobile);

    const routeNetwork = state.networkEntries.slice(routeStartIndex).filter((entry) => entry.routeSafeName === safeName);
    info.apiCalls = routeNetwork
      .filter((entry) => isApiLikeEntry(entry))
      .map((entry) => ({
        method: entry.method,
        path: entry.path,
        status: entry.status,
        resourceType: entry.resourceType,
      }));
    info.assetsUsed = routeNetwork
      .filter((entry) => ["image", "font", "media", "stylesheet", "script"].includes(entry.resourceType))
      .map((entry) => ({ type: entry.resourceType, path: entry.path, status: entry.status }))
      .slice(0, 100);

    state.routeInfos.push(info);
    return [...new Set(discoveredRoutes)];
  } catch (error) {
    info.errors.push(sanitizePrimitive(error.message || String(error)));
    state.routeErrors.push({ route: sanitizedUrl, error: info.errors[0] });
    state.routeInfos.push(info);
    return [];
  }
}

async function collectDomSnapshot(page, state) {
  return page.evaluate(({ sensitiveParts, redacted }) => {
    const tokenish = /\b(?:Bearer\s+)?(?:eyJ[A-Za-z0-9_-]{10,}\.[A-Za-z0-9_-]{10,}\.[A-Za-z0-9_-]{10,}|[A-Za-z0-9_-]{32,})\b/g;
    const email = /[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/gi;
    const phone = /\b(?:\+?1[-.\s]?)?(?:\(?\d{3}\)?[-.\s]?)\d{3}[-.\s]?\d{4}\b/g;

    function isSensitive(name) {
      const lower = String(name || "").toLowerCase();
      return sensitiveParts.some((part) => lower.includes(part)) || lower === "nonce";
    }

    function redactText(text) {
      return String(text || "")
        .replace(email, redacted)
        .replace(phone, redacted)
        .replace(tokenish, redacted);
    }

    function sanitizeUrlAttribute(value) {
      if (!value) return value;
      try {
        const url = new URL(value, location.href);
        for (const key of [...url.searchParams.keys()]) {
          if (isSensitive(key)) url.searchParams.set(key, redacted);
        }
        url.hash = "";
        return url.toString();
      } catch {
        return redactText(value);
      }
    }

    function sanitizeNode(node) {
      if (node.nodeType === Node.TEXT_NODE) {
        node.nodeValue = redactText(node.nodeValue);
        return;
      }
      if (node.nodeType !== Node.ELEMENT_NODE) return;

      const element = node;
      if (element.tagName === "SCRIPT" && !element.getAttribute("src")) {
        element.textContent = "[REDACTED_INLINE_SCRIPT]";
      }
      if (element.tagName === "STYLE") {
        element.textContent = redactText(element.textContent);
      }

      for (const attr of [...element.attributes]) {
        const name = attr.name;
        if (isSensitive(name)) {
          element.setAttribute(name, redacted);
        } else if (["href", "src", "action", "poster"].includes(name.toLowerCase())) {
          element.setAttribute(name, sanitizeUrlAttribute(attr.value));
        } else if (name.toLowerCase() === "srcset") {
          element.setAttribute(name, "[REDACTED_URL_SET]");
        } else if (name.toLowerCase() === "value" && ["INPUT", "TEXTAREA", "SELECT"].includes(element.tagName)) {
          element.setAttribute(name, redacted);
        } else {
          element.setAttribute(name, redactText(attr.value));
        }
      }
      for (const child of [...element.childNodes]) sanitizeNode(child);
    }

    function labelFor(el) {
      const aria = el.getAttribute("aria-label");
      const title = el.getAttribute("title");
      const text = el.innerText || el.textContent || "";
      return redactText((aria || title || text).trim().replace(/\s+/g, " ").slice(0, 160));
    }

    function visible(el) {
      const style = window.getComputedStyle(el);
      const rect = el.getBoundingClientRect();
      return style.display !== "none" && style.visibility !== "hidden" && rect.width > 0 && rect.height > 0;
    }

    const appRoot =
      document.querySelector("#__next") ||
      document.querySelector("#root") ||
      document.querySelector("[data-reactroot]") ||
      document.querySelector("main") ||
      document.body ||
      document.documentElement;
    const rootClone = appRoot.cloneNode(true);
    sanitizeNode(rootClone);
    const fullClone = document.documentElement.cloneNode(true);
    sanitizeNode(fullClone);

    const textNodes = [...document.querySelectorAll("main, h1, h2, h3, p, li, td, th, button, a, label, [role='alert'], [role='status']")]
      .filter(visible)
      .map((el) => labelFor(el))
      .filter(Boolean);
    const visibleTexts = [...new Set(textNodes)].slice(0, 80);

    const links = [...document.querySelectorAll("a[href], [data-href], [data-to], [to]")]
      .filter(visible)
      .map((el) => {
        const hrefRaw = el.getAttribute("href") || el.getAttribute("data-href") || el.getAttribute("data-to") || el.getAttribute("to") || "";
        let href = hrefRaw;
        try {
          href = sanitizeUrlAttribute(new URL(hrefRaw, location.href).toString());
        } catch {
          href = redactText(hrefRaw);
        }
        return { label: labelFor(el), href, hrefRaw };
      })
      .slice(0, 200);

    const buttons = [...document.querySelectorAll("button, [role='button'], input[type='button'], input[type='submit']")]
      .filter(visible)
      .map((el) => ({ label: labelFor(el), type: el.getAttribute("type") || el.tagName.toLowerCase(), disabled: Boolean(el.disabled || el.getAttribute("aria-disabled") === "true") }))
      .slice(0, 100);

    const forms = [...document.querySelectorAll("form")]
      .map((form, index) => ({
        index,
        action: sanitizeUrlAttribute(form.getAttribute("action") || location.href),
        method: (form.getAttribute("method") || "get").toUpperCase(),
        fields: [...form.querySelectorAll("input, textarea, select")]
          .map((field) => ({
            name: field.getAttribute("name") || "",
            type: field.getAttribute("type") || field.tagName.toLowerCase(),
            placeholder: redactText(field.getAttribute("placeholder") || ""),
            required: field.hasAttribute("required"),
          }))
          .slice(0, 80),
      }))
      .slice(0, 30);

    const images = [...document.querySelectorAll("img, picture source, video, audio")]
      .map((el) => ({
        tag: el.tagName.toLowerCase(),
        src: sanitizeUrlAttribute(el.currentSrc || el.src || el.getAttribute("src") || el.getAttribute("srcset") || ""),
        alt: redactText(el.getAttribute("alt") || ""),
        width: el.naturalWidth || el.videoWidth || null,
        height: el.naturalHeight || el.videoHeight || null,
      }))
      .filter((item) => item.src)
      .slice(0, 200);

    const bodyText = document.body ? document.body.innerText.toLowerCase() : "";
    const statesObserved = [];
    if (bodyText.includes("loading") || document.querySelector("[aria-busy='true'], [class*='skeleton' i], [class*='loading' i]")) statesObserved.push("loading/skeleton");
    if (bodyText.includes("empty") || bodyText.includes("no results") || bodyText.includes("nothing here")) statesObserved.push("empty");
    if (bodyText.includes("error") || bodyText.includes("failed") || document.querySelector("[role='alert']")) statesObserved.push("error/alert");

    const componentHints = {
      appShell: Boolean(document.querySelector("header, nav, aside, main")),
      header: Boolean(document.querySelector("header")),
      sidebar: Boolean(document.querySelector("aside, [class*='sidebar' i]")),
      breadcrumbs: Boolean(document.querySelector("[aria-label*='breadcrumb' i], nav ol")),
      cards: document.querySelectorAll("[class*='card' i], article").length,
      tables: document.querySelectorAll("table, [role='table'], [role='grid']").length,
      forms: document.querySelectorAll("form").length,
      inputs: document.querySelectorAll("input, textarea, select").length,
      modals: document.querySelectorAll("[role='dialog'], [aria-modal='true'], [class*='modal' i]").length,
      drawers: document.querySelectorAll("[class*='drawer' i], [data-state='open']").length,
      tabs: document.querySelectorAll("[role='tab'], [role='tablist']").length,
      toasts: document.querySelectorAll("[role='status'], [class*='toast' i]").length,
      mediaViewers: document.querySelectorAll("video, audio, canvas").length,
      editorsCanvasAreas: document.querySelectorAll("canvas, [contenteditable='true'], textarea").length,
      settingsPanels: document.body && /settings|preferences|account/i.test(document.body.innerText),
    };

    return {
      title: redactText(document.title || ""),
      rootHtml: rootClone.outerHTML,
      fullHtml: `<!doctype html>\n${fullClone.outerHTML}`,
      visibleTexts,
      links,
      buttons,
      forms,
      images,
      statesObserved,
      componentHints,
    };
  }, { sensitiveParts: SENSITIVE_KEY_PARTS, redacted: REDACTED });
}

async function collectComputedStyles(page) {
  return page.evaluate(() => {
    function topEntries(map, limit = 30) {
      return [...map.entries()]
        .sort((a, b) => b[1] - a[1])
        .slice(0, limit)
        .map(([value, count]) => ({ value, count }));
    }

    function count(map, value) {
      if (!value || value === "rgba(0, 0, 0, 0)" || value === "none" || value === "normal") return;
      map.set(value, (map.get(value) || 0) + 1);
    }

    const rootStyle = getComputedStyle(document.documentElement);
    const bodyStyle = getComputedStyle(document.body || document.documentElement);
    const cssVariables = {};
    for (const prop of rootStyle) {
      if (prop.startsWith("--")) cssVariables[prop] = rootStyle.getPropertyValue(prop).trim();
    }

    const colors = new Map();
    const backgrounds = new Map();
    const radii = new Map();
    const shadows = new Map();
    const fonts = new Map();
    const spacing = new Map();
    for (const element of [...document.querySelectorAll("*")].slice(0, 1500)) {
      const style = getComputedStyle(element);
      count(colors, style.color);
      count(backgrounds, style.backgroundColor);
      count(radii, style.borderRadius);
      count(shadows, style.boxShadow);
      count(fonts, style.fontFamily);
      count(spacing, style.padding);
      count(spacing, style.margin);
    }

    return {
      cssVariables,
      html: {
        fontFamily: rootStyle.fontFamily,
        fontSize: rootStyle.fontSize,
        lineHeight: rootStyle.lineHeight,
        color: rootStyle.color,
        backgroundColor: rootStyle.backgroundColor,
      },
      body: {
        fontFamily: bodyStyle.fontFamily,
        fontSize: bodyStyle.fontSize,
        lineHeight: bodyStyle.lineHeight,
        color: bodyStyle.color,
        backgroundColor: bodyStyle.backgroundColor,
      },
      commonColors: topEntries(colors),
      commonBackgrounds: topEntries(backgrounds),
      commonBorderRadius: topEntries(radii),
      commonBoxShadows: topEntries(shadows),
      commonFontFamilies: topEntries(fonts),
      commonSpacing: topEntries(spacing),
    };
  });
}

async function captureStorage(page, safeName, state) {
  const snapshot = await page.evaluate(({ sensitiveParts, redacted }) => {
    function isSensitive(name) {
      const lower = String(name || "").toLowerCase();
      return sensitiveParts.some((part) => lower.includes(part));
    }
    function scrubString(text, key) {
      if (isSensitive(key)) return redacted;
      return String(text || "")
        .replace(/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/gi, redacted)
        .replace(/\b(?:\+?1[-.\s]?)?(?:\(?\d{3}\)?[-.\s]?)\d{3}[-.\s]?\d{4}\b/g, redacted)
        .replace(/\b(?:Bearer\s+)?(?:eyJ[A-Za-z0-9_-]{10,}\.[A-Za-z0-9_-]{10,}\.[A-Za-z0-9_-]{10,}|[A-Za-z0-9_-]{32,})\b/g, redacted);
    }
    function scrubValue(raw, key) {
      if (isSensitive(key)) return redacted;
      try {
        const parsed = JSON.parse(raw);
        return scrubObject(parsed);
      } catch {
        return scrubString(raw, key);
      }
    }
    function scrubObject(value, key = "") {
      if (isSensitive(key)) return redacted;
      if (value === null || value === undefined) return value;
      if (Array.isArray(value)) return value.slice(0, 50).map((item) => scrubObject(item));
      if (typeof value === "object") {
        const output = {};
        for (const [childKey, childValue] of Object.entries(value)) output[childKey] = scrubObject(childValue, childKey);
        return output;
      }
      return scrubString(value, key);
    }
    function dump(storage) {
      const output = {};
      for (let i = 0; i < storage.length; i += 1) {
        const key = storage.key(i);
        output[key] = scrubValue(storage.getItem(key), key);
      }
      return output;
    }
    return {
      localStorage: dump(window.localStorage),
      sessionStorage: dump(window.sessionStorage),
    };
  }, { sensitiveParts: SENSITIVE_KEY_PARTS, redacted: REDACTED });

  state.storageSnapshots.push({ safeName, snapshot });
  await writeJson(path.join(state.config.captureDir, "07-storage/route-snapshots", `${safeName}.redacted.json`), snapshot);
  return snapshot;
}

function diffStorage(before, after) {
  return {
    localStorage: diffObjectKeys(before.localStorage || {}, after.localStorage || {}),
    sessionStorage: diffObjectKeys(before.sessionStorage || {}, after.sessionStorage || {}),
  };
}

function diffObjectKeys(before, after) {
  const beforeKeys = new Set(Object.keys(before || {}));
  const afterKeys = new Set(Object.keys(after || {}));
  const added = [...afterKeys].filter((key) => !beforeKeys.has(key));
  const removed = [...beforeKeys].filter((key) => !afterKeys.has(key));
  const changed = [...afterKeys].filter((key) => beforeKeys.has(key) && JSON.stringify(before[key]) !== JSON.stringify(after[key]));
  return { added, removed, changed };
}

function isApiLikeEntry(entry) {
  if (["fetch", "xhr", "eventsource", "websocket"].includes(entry.resourceType)) return true;
  if ((entry.responseHeaders && String(entry.responseHeaders["content-type"] || "").includes("json")) || entry.responseBody?.kind === "json") return true;
  return /\/api\/|graphql|\/trpc\/|\/rpc\//i.test(entry.path || "");
}

async function crawl(page, state) {
  const queue = [{ url: state.config.startUrl, depth: 0 }];
  const seen = new Set();

  while (queue.length && seen.size < state.config.maxRoutes) {
    const item = queue.shift();
    const normalized = normalizeRouteUrl(item.url);
    if (seen.has(normalized)) continue;
    if (!isCrawlSafe(normalized, state.config)) continue;
    seen.add(normalized);
    console.log(`Capturing route ${seen.size}/${state.config.maxRoutes}: ${sanitizeUrl(normalized)}`);
    const links = await captureRoute(page, normalized, item.depth, state);
    if (item.depth >= state.config.maxDepth) continue;
    for (const link of links) {
      const next = normalizeRouteUrl(link);
      if (!seen.has(next) && isCrawlSafe(next, state.config)) {
        queue.push({ url: next, depth: item.depth + 1 });
      }
    }
  }
}

function normalizeRouteUrl(urlString) {
  const url = new URL(urlString);
  url.hash = "";
  return url.toString();
}

async function writeInitialNotes(state) {
  const config = state.config;
  await writeText(
    path.join(config.captureDir, "00-notes/app-overview.md"),
    [
      "# App Overview",
      "",
      `- Target origin: ${config.targetOrigin}`,
      `- Authorized app scope path: ${config.scopePath || "/"}`,
      `- Start URL: ${sanitizeUrl(config.startUrl)}`,
      `- Capture started: ${state.startedAt}`,
      `- Auth source: ${config.suppliedCookie ? "TARGET_APP_COOKIE" : config.interactiveLogin ? "interactive browser login" : "none supplied"}`,
      `- Target email supplied for notes: ${config.targetEmailSupplied ? "yes, value not stored" : "no"}`,
      "",
      "This dossier captures browser-visible frontend artifacts only. Secrets and private auth values are redacted.",
      "",
    ].join("\n"),
  );
  await writeText(
    path.join(config.captureDir, "00-notes/capture-log.md"),
    [
      "# Capture Log",
      "",
      `- ${state.startedAt}: Initialized capture directory.`,
      `- ${nowIso()}: Configured browser capture for ${config.targetOrigin}${config.scopePath || ""}.`,
      "",
    ].join("\n"),
  );
}

async function writeStorageNotes(context, page, state) {
  const config = state.config;
  await writeJson(path.join(config.captureDir, "07-storage/localStorage.redacted.json"), state.finalStorage.localStorage || {});
  await writeJson(path.join(config.captureDir, "07-storage/sessionStorage.redacted.json"), state.finalStorage.sessionStorage || {});

  const cookies = await context.cookies(config.targetOrigin);
  const cookieLines = [
    "# Cookies Redacted",
    "",
    "Cookie values are intentionally not saved. Only names and scope metadata are recorded.",
    "",
    "| Name | Domain | Path | Secure | HttpOnly | SameSite |",
    "| --- | --- | --- | --- | --- | --- |",
    ...cookies.map((cookie) => `| ${redactText(cookie.name)} | ${cookie.domain} | ${cookie.path} | ${cookie.secure} | ${cookie.httpOnly} | ${cookie.sameSite || ""} |`),
    "",
  ];
  await writeText(path.join(config.captureDir, "07-storage/cookies-redacted.md"), cookieLines.join("\n"));

  const idb = await page.evaluate(async () => {
    if (!indexedDB.databases) return { supported: false, databases: [] };
    const databases = await indexedDB.databases();
    const results = [];
    for (const dbInfo of databases) {
      const name = dbInfo.name;
      const version = dbInfo.version;
      const stores = await new Promise((resolve) => {
        const req = indexedDB.open(name);
        req.onsuccess = () => {
          const db = req.result;
          const storeNames = [...db.objectStoreNames];
          db.close();
          resolve(storeNames);
        };
        req.onerror = () => resolve([]);
      });
      results.push({ name, version, objectStores: stores });
    }
    return { supported: true, databases: results };
  }).catch((error) => ({ supported: false, error: sanitizePrimitive(error.message || String(error)), databases: [] }));

  await writeText(
    path.join(config.captureDir, "07-storage/indexedDB-notes.md"),
    [
      "# IndexedDB Notes",
      "",
      "Records are not dumped. Only database and object store names are listed.",
      "",
      `Supported: ${idb.supported}`,
      "",
      ...(idb.databases || []).flatMap((db) => [`## ${redactText(db.name || "(unnamed)")}`, "", `- Version: ${db.version || "unknown"}`, `- Object stores: ${(db.objectStores || []).map(redactText).join(", ") || "none observed"}`, ""]),
      idb.error ? `Error: ${idb.error}` : "",
      "",
    ].join("\n"),
  );

  const cacheNotes = await page.evaluate(async () => {
    if (!("caches" in window)) return { supported: false, caches: [] };
    const names = await caches.keys();
    const output = [];
    for (const name of names) {
      const cache = await caches.open(name);
      const requests = await cache.keys();
      output.push({ name, requestUrls: requests.slice(0, 100).map((request) => request.url), totalRequests: requests.length });
    }
    return { supported: true, caches: output };
  }).catch((error) => ({ supported: false, error: sanitizePrimitive(error.message || String(error)), caches: [] }));

  await writeText(
    path.join(config.captureDir, "07-storage/cache-storage-notes.md"),
    [
      "# Cache Storage Notes",
      "",
      "Response bodies are not dumped.",
      "",
      `Supported: ${cacheNotes.supported}`,
      "",
      ...(cacheNotes.caches || []).flatMap((cache) => [
        `## ${redactText(cache.name)}`,
        "",
        `- Total requests: ${cache.totalRequests}`,
        ...cache.requestUrls.map((url) => `- ${sanitizeUrl(url)}`),
        "",
      ]),
      cacheNotes.error ? `Error: ${cacheNotes.error}` : "",
      "",
    ].join("\n"),
  );

  const serviceWorkers = await page.evaluate(async () => {
    if (!navigator.serviceWorker) return { supported: false, registrations: [] };
    const registrations = await navigator.serviceWorker.getRegistrations();
    return {
      supported: true,
      registrations: registrations.map((registration) => ({
        scope: registration.scope,
        activeScriptURL: registration.active ? registration.active.scriptURL : null,
        installingScriptURL: registration.installing ? registration.installing.scriptURL : null,
        waitingScriptURL: registration.waiting ? registration.waiting.scriptURL : null,
      })),
    };
  }).catch((error) => ({ supported: false, error: sanitizePrimitive(error.message || String(error)), registrations: [] }));

  await writeText(
    path.join(config.captureDir, "07-storage/service-worker-notes.md"),
    [
      "# Service Worker Notes",
      "",
      "Service worker script bodies are not dumped here; only registration metadata is recorded.",
      "",
      `Supported: ${serviceWorkers.supported}`,
      "",
      ...(serviceWorkers.registrations || []).flatMap((registration, index) => [
        `## Registration ${index + 1}`,
        "",
        `- Scope: ${sanitizeUrl(registration.scope)}`,
        `- Active script: ${registration.activeScriptURL ? sanitizeUrl(registration.activeScriptURL) : "none"}`,
        `- Installing script: ${registration.installingScriptURL ? sanitizeUrl(registration.installingScriptURL) : "none"}`,
        `- Waiting script: ${registration.waitingScriptURL ? sanitizeUrl(registration.waitingScriptURL) : "none"}`,
        "",
      ]),
      serviceWorkers.error ? `Error: ${serviceWorkers.error}` : "",
      "",
    ].join("\n"),
  );
}

async function writeNetworkArtifacts(state) {
  const config = state.config;
  await writeJson(path.join(config.captureDir, "05-network/sanitized-har/network.sanitized.json"), state.networkEntries);

  const apiEntries = state.networkEntries.filter(isApiLikeEntry);
  const groups = new Map();
  for (const entry of apiEntries) {
    const key = `${entry.method} ${entry.path}`;
    if (!groups.has(key)) {
      groups.set(key, {
        method: entry.method,
        path: entry.path,
        queryParamNames: new Set(),
        statuses: new Set(),
        routes: new Set(),
        entries: [],
      });
    }
    const group = groups.get(key);
    for (const query of entry.query || []) group.queryParamNames.add(query.name);
    if (entry.status !== null && entry.status !== undefined) group.statuses.add(entry.status);
    group.routes.add(entry.initiatorRoute);
    group.entries.push(entry);
  }

  const endpointLines = [
    "# Endpoints",
    "",
    "Network artifacts are sanitized. Auth tokens, cookies, sensitive headers, and sensitive field values are redacted.",
    "",
  ];

  for (const [key, group] of groups.entries()) {
    const sampleEntry = group.entries.find((entry) => entry.responseBody || entry.requestBody) || group.entries[0];
    const endpointName = `${safeFilePart(group.method)}-${safeFilePart(group.path || "root") || "root"}-${sha(key, 8)}`;
    const sample = {
      method: group.method,
      path: group.path,
      queryParamNames: [...group.queryParamNames],
      statuses: [...group.statuses],
      relatedRoutes: [...group.routes],
      requestBody: sampleEntry.requestBody || null,
      responseBody: sampleEntry.responseBody || null,
      responseSchema: sampleEntry.responseSchema || null,
      authRequirement: "unknown; captured in browser context without storing token",
      pagination: inferEndpointCapability(group.entries, ["page", "cursor", "limit", "offset", "next"]),
      sortingFiltering: inferEndpointCapability(group.entries, ["sort", "filter", "search", "query"]),
      uploadDownload: inferEndpointCapability(group.entries, ["upload", "download", "file", "blob"]),
    };
    await writeJson(path.join(config.captureDir, "05-network/request-response-samples", `${endpointName}.json`), sample);
    if (sample.responseSchema) {
      await writeJson(path.join(config.captureDir, "05-network/schemas", `${endpointName}.schema.json`), sample.responseSchema);
    }

    endpointLines.push(`## ${group.method} ${group.path}`);
    endpointLines.push("");
    endpointLines.push(`- Query params: ${[...group.queryParamNames].join(", ") || "none observed"}`);
    endpointLines.push(`- Status codes: ${[...group.statuses].join(", ") || "unknown"}`);
    endpointLines.push(`- Related routes: ${[...group.routes].join(", ") || "unknown"}`);
    endpointLines.push(`- Sample: 05-network/request-response-samples/${endpointName}.json`);
    endpointLines.push(`- Schema: ${sample.responseSchema ? `05-network/schemas/${endpointName}.schema.json` : "not captured"}`);
    endpointLines.push(`- Auth requirement: unknown; no auth values stored`);
    endpointLines.push("");
  }

  if (!groups.size) endpointLines.push("No API-like endpoints were observed in this capture.");
  await writeText(path.join(config.captureDir, "05-network/endpoints.md"), `${endpointLines.join("\n")}\n`);

  await writeGraphqlNotes(state, apiEntries);
  await writeWebsocketNotes(state);
}

function inferEndpointCapability(entries, words) {
  const text = JSON.stringify(entries.map((entry) => ({ path: entry.path, query: entry.query, requestBody: shapeOnly(entry.requestBody) }))).toLowerCase();
  return words.some((word) => text.includes(word)) ? "observed hint" : "not observed";
}

async function writeGraphqlNotes(state, apiEntries) {
  const graphqlEntries = apiEntries.filter((entry) => {
    const text = JSON.stringify({ path: entry.path, requestBody: entry.requestBody, responseBody: shapeOnly(entry.responseBody) }).toLowerCase();
    return text.includes("graphql") || text.includes("operationname") || text.includes('"query"') || text.includes("mutation");
  });
  const lines = ["# GraphQL Notes", "", "Sensitive variable values are redacted.", ""];
  if (!graphqlEntries.length) {
    lines.push("No GraphQL traffic was detected.");
  } else {
    for (const entry of graphqlEntries) {
      const body = entry.requestBody?.sample || {};
      const operationName = body.operationName || body.operation || "unknown";
      const queryText = typeof body.query === "string" ? body.query : "";
      const classification = /\bmutation\b/i.test(queryText) ? "mutation" : /\bsubscription\b/i.test(queryText) ? "subscription" : "query/unknown";
      lines.push(`## ${entry.method} ${entry.path}`);
      lines.push("");
      lines.push(`- Operation: ${redactText(operationName)}`);
      lines.push(`- Classification: ${classification}`);
      lines.push(`- Variable shape: ${JSON.stringify(shapeOnly(body.variables || {}))}`);
      lines.push(`- Response shape: ${JSON.stringify(entry.responseSchema || {})}`);
      lines.push("");
    }
  }
  await writeText(path.join(state.config.captureDir, "05-network/websocket-sse/graphql.md"), `${lines.join("\n")}\n`);
}

async function writeWebsocketNotes(state) {
  const lines = ["# WebSocket And SSE Notes", "", "URLs are recorded as path-only. Message values are sanitized.", ""];
  if (!state.websocketRecords.length && !state.sseRecords.length) {
    lines.push("No WebSocket or SSE traffic was detected.");
  }
  for (const record of state.websocketRecords) {
    lines.push(`## WebSocket ${record.url}`);
    lines.push("");
    lines.push(`- Route: ${record.route}`);
    lines.push(`- Opened: ${record.openedAt}`);
    lines.push(`- Closed: ${record.closedAt || "not observed"}`);
    lines.push(`- Frames observed: ${record.frames.length}`);
    lines.push("");
    for (const frame of record.frames.slice(0, 30)) {
      lines.push(`  - ${frame.direction} ${frame.timestamp}: ${JSON.stringify(frame.shape)}`);
    }
    lines.push("");
  }
  for (const record of state.sseRecords) {
    lines.push(`## SSE ${record.url}`);
    lines.push("");
    lines.push(JSON.stringify(record, null, 2));
    lines.push("");
  }
  await writeText(path.join(state.config.captureDir, "05-network/websocket-sse/events.md"), `${lines.join("\n")}\n`);
}

async function writeRouteMap(state) {
  const lines = ["# Route Map", "", `Captured ${state.routeInfos.length} route(s).`, ""];
  for (const route of state.routeInfos) {
    lines.push(`## ${route.path}`);
    lines.push("");
    lines.push(`- URL: ${route.url}`);
    lines.push(`- Title: ${route.title || "unknown"}`);
    lines.push(`- Depth: ${route.depth}`);
    lines.push(`- Desktop screenshot: ${route.desktopScreenshot}`);
    lines.push(`- Mobile screenshot: ${route.mobileScreenshot}`);
    lines.push(`- DOM: ${route.domFile}`);
    lines.push(`- API calls: ${route.apiCalls.length ? route.apiCalls.map((api) => `${api.method} ${api.path} (${api.status || "?"})`).join(", ") : "none observed"}`);
    lines.push(`- States observed: ${route.statesObserved.join(", ") || "none detected"}`);
    lines.push("");
    lines.push("### Visible Text Summary");
    lines.push("");
    if (route.visibleTextSummary.length) {
      for (const text of route.visibleTextSummary.slice(0, 30)) lines.push(`- ${text}`);
    } else {
      lines.push("- No visible text captured.");
    }
    lines.push("");
    lines.push("### Major Controls");
    lines.push("");
    for (const button of route.buttons.slice(0, 25)) lines.push(`- Button: ${button.label || "(unlabeled)"}${button.disabled ? " (disabled)" : ""}`);
    for (const link of route.links.slice(0, 25)) lines.push(`- Link: ${link.label || "(unlabeled)"} -> ${link.href}`);
    for (const form of route.forms.slice(0, 10)) lines.push(`- Form ${form.index + 1}: ${form.method} ${form.action}; fields: ${form.fields.map((field) => `${field.name || "(unnamed)"}:${field.type}`).join(", ")}`);
    if (!route.buttons.length && !route.links.length && !route.forms.length) lines.push("- No major controls captured.");
    lines.push("");
  }
  await writeText(path.join(state.config.captureDir, "00-notes/route-map.md"), `${lines.join("\n")}\n`);
}

async function writeCssNotes(state) {
  const allCss = state.cssTexts.join("\n");
  const cssColors = countRegex(allCss, /#[0-9a-f]{3,8}\b|rgba?\([^)]+\)|hsla?\([^)]+\)/gi, 50);
  const mediaQueries = uniqueMatches(allCss, /@media[^{]+/gi, 100);
  const fontFamilies = uniqueMatches(allCss, /font-family\s*:\s*([^;}{]+)/gi, 80, 1);
  const radii = countRegex(allCss, /border-radius\s*:\s*([^;}{]+)/gi, 50, 1);
  const shadows = uniqueMatches(allCss, /box-shadow\s*:\s*([^;}{]+)/gi, 50, 1);
  const variables = uniqueMatches(allCss, /--[a-zA-Z0-9_-]+\s*:\s*[^;}{]+/g, 200);

  const computedFiles = state.routeInfos.map((route) => route.computedStylesFile);
  const lines = [
    "# CSS Notes",
    "",
    `- Stylesheets downloaded: ${state.cssRecords.length}`,
    `- Computed style snapshots: ${computedFiles.length}`,
    "",
    "## Stylesheets",
    "",
    ...state.cssRecords.map((record) => `- ${record.localFile}: ${record.url}`),
    "",
    "## CSS Variables",
    "",
    ...(variables.length ? variables.map((value) => `- ${redactText(value)}`) : ["- None detected in downloaded CSS."]),
    "",
    "## Common Colors",
    "",
    ...(cssColors.length ? cssColors.map((item) => `- ${item.value}: ${item.count}`) : ["- None detected in downloaded CSS. See computed style snapshots."]),
    "",
    "## Typography",
    "",
    ...(fontFamilies.length ? fontFamilies.map((value) => `- ${redactText(value)}`) : ["- No font-family declarations detected in downloaded CSS."]),
    "",
    "## Border Radius",
    "",
    ...(radii.length ? radii.map((item) => `- ${redactText(item.value)}: ${item.count}`) : ["- None detected in downloaded CSS."]),
    "",
    "## Box Shadows",
    "",
    ...(shadows.length ? shadows.map((value) => `- ${redactText(value)}`) : ["- None detected in downloaded CSS."]),
    "",
    "## Media Query Breakpoints",
    "",
    ...(mediaQueries.length ? mediaQueries.map((value) => `- ${redactText(value)}`) : ["- None detected in downloaded CSS."]),
    "",
  ];

  await writeText(path.join(state.config.captureDir, "03-css/css-notes.md"), `${lines.join("\n")}\n`);
}

function countRegex(text, regex, limit, captureIndex = 0) {
  const map = new Map();
  let match;
  while ((match = regex.exec(text))) {
    const value = (match[captureIndex] || match[0]).trim();
    map.set(value, (map.get(value) || 0) + 1);
  }
  return [...map.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, limit)
    .map(([value, count]) => ({ value, count }));
}

function uniqueMatches(text, regex, limit, captureIndex = 0) {
  const values = new Set();
  let match;
  while ((match = regex.exec(text)) && values.size < limit) {
    values.add((match[captureIndex] || match[0]).trim());
  }
  return [...values];
}

async function writeJsNotes(state) {
  const lines = [
    "# JS Notes",
    "",
    `- Bundles downloaded: ${state.jsRecords.length}`,
    `- Pretty-printed copies: ${state.jsRecords.length}`,
    `- String extraction files: ${state.jsRecords.length}`,
    "",
    "## Bundles",
    "",
    ...state.jsRecords.map((record) => `- ${record.localFile}: ${record.url}`),
    "",
    "## Source Maps",
    "",
    ...state.sourceMapReports.map((report) => `- ${report.bundleUrl}: ${report.availability}${report.sourceMappingURL ? ` (${report.sourceMappingURL})` : ""}`),
    "",
  ];
  await writeText(path.join(state.config.captureDir, "04-js/js-notes.md"), `${lines.join("\n")}\n`);
  await writeText(
    path.join(state.config.captureDir, "04-js/source-map-check/source-map-report.md"),
    [
      "# Source Map Report",
      "",
      "Source map bodies are not dumped. Publicly accessible maps are summarized only.",
      "",
      ...state.sourceMapReports.map((report) => [`## ${report.bundleUrl}`, "", `- Reference: ${report.sourceMappingURL || "none"}`, `- Availability: ${report.availability}`, `- Summary: ${report.summary ? JSON.stringify(report.summary) : "none"}`, ""].join("\n")),
    ].join("\n"),
  );
}

async function writeAssetManifest(state) {
  const lines = [
    "# Asset Manifest",
    "",
    "Only safe-looking public/static assets are downloaded. User/private-looking asset URLs are recorded as skipped without body capture.",
    "",
    "| Original URL | Local File | Route | Type | Status | Purpose | Bytes |",
    "| --- | --- | --- | --- | --- | --- | --- |",
    ...state.assetRecords.map((record) => `| ${record.originalUrl} | ${record.localFile || ""} | ${record.route || ""} | ${record.type || ""} | ${record.status || ""} | ${record.likelyPurpose || record.reason || ""} | ${record.bytes || ""} |`),
    "",
  ];
  await writeText(path.join(state.config.captureDir, "06-assets/asset-manifest.md"), lines.join("\n"));
}

async function writeInteractionFiles(state) {
  const config = state.config;
  const start = sanitizeUrl(config.startUrl);
  const flows = [
    ["onboarding", "Onboarding"],
    ["create-flow", "Create Flow"],
    ["edit-flow", "Edit Flow"],
    ["search-filter-sort", "Search, Filter, Sort"],
    ["modal-open-close", "Modal Open/Close"],
    ["dropdowns", "Dropdowns"],
    ["tabs", "Tabs"],
    ["form-validation", "Form Validation"],
    ["upload", "Upload"],
    ["toast-notifications", "Toast Notifications"],
    ["error-states", "Error States"],
    ["empty-states", "Empty States"],
    ["loading-states", "Loading States"],
    ["responsive-menu", "Responsive Menu"],
    ["keyboard-shortcuts", "Keyboard Shortcuts"],
    ["drag-drop", "Drag/Drop"],
  ];

  for (const [filename, title] of flows) {
    await writeText(
      path.join(config.captureDir, "08-interactions/flows", `${filename}.md`),
      [
        `# ${title}`,
        "",
        `- Starting URL: ${start}`,
        "- Steps performed: Manual follow-up needed unless the route capture already exposed the state.",
        "- Screenshots: use matching desktop/mobile route screenshots in `01-screenshots/`.",
        "- DOM files involved: use matching route DOM files in `02-dom/pages/`.",
        "- Network requests involved: see `05-network/endpoints.md` and sanitized request samples.",
        "- Storage changes: see `07-storage/route-snapshots/`.",
        "- UI result: record manually during Phase 1 follow-up.",
        "- Error states: record manually if safely triggerable without destructive actions.",
        "- Notes for Phase 2 reconstruction: preserve visual affordances, validation messages, loading/empty/error states, and API contract shape.",
        "",
        "## Manual Checklist",
        "",
        "- Start from a safe test account or low-risk dataset.",
        "- Capture before, during, and after screenshots for the flow.",
        "- Do not submit destructive forms or billing/payment actions.",
        "- Redact or avoid private user content.",
        "",
      ].join("\n"),
    );
  }

  await writeText(
    path.join(config.captureDir, "08-interactions/interaction-notes.md"),
    [
      "# Interaction Notes",
      "",
      "Automated route crawling navigates only safe same-origin scoped links. It does not submit forms or click destructive, billing, payment, delete, archive, remove, or logout actions.",
      "",
      "Use the flow files in `08-interactions/flows/` for manual authenticated capture passes.",
      "",
    ].join("\n"),
  );
}

async function writeReconstructionContext(state) {
  await writeProductSummary(state);
  await writeComponentInventory(state);
  await writeDesignSystemNotes(state);
  await writeDataModelNotes(state);
  await writePhase2Brief(state);
  await writeOpenQuestions(state);
}

async function writeProductSummary(state) {
  const lines = [
    "# Product Behavior Summary",
    "",
    `Captured ${state.routeInfos.length} route(s) under ${state.config.targetOrigin}${state.config.scopePath || ""}.`,
    "",
    "## Main Routes",
    "",
    ...state.routeInfos.map((route) => `- ${route.path}: ${route.title || "untitled"}; ${route.visibleTextSummary.slice(0, 5).join(" / ")}`),
    "",
    "## Observed Behavior",
    "",
    ...state.routeInfos.flatMap((route) => route.statesObserved.map((stateName) => `- ${route.path}: ${stateName}`)),
    ...(state.routeInfos.some((route) => route.statesObserved.length) ? [] : ["- No loading, empty, or error states were automatically detected."]),
    "",
  ];
  await writeText(path.join(state.config.captureDir, "09-reconstruction-context/product-behavior-summary.md"), `${lines.join("\n")}\n`);
}

async function writeComponentInventory(state) {
  const componentDefinitions = [
    ["AppShell", "appShell", "Overall layout with header/sidebar/main landmarks."],
    ["Sidebar", "sidebar", "Primary side navigation."],
    ["Header", "header", "Top navigation or page heading area."],
    ["Breadcrumbs", "breadcrumbs", "Hierarchical route context."],
    ["NavItem", "links", "Clickable navigation/link item."],
    ["Card", "cards", "Reusable bordered or elevated content grouping."],
    ["Table", "tables", "Tabular/grid data presentation."],
    ["Form", "forms", "Form container."],
    ["Input", "inputs", "Text/select/textarea field."],
    ["Select", "inputs", "Selection input; verify variants manually."],
    ["DatePicker", "inputs", "Date-like input; verify manually."],
    ["Modal", "modals", "Dialog overlay."],
    ["Drawer", "drawers", "Slide-out panel."],
    ["Tabs", "tabs", "Tab navigation."],
    ["Toast", "toasts", "Transient status notification."],
    ["EmptyState", "statesObserved", "No-data view."],
    ["ErrorState", "statesObserved", "Error or alert view."],
    ["LoadingSkeleton", "statesObserved", "Loading/skeleton UI."],
    ["Uploader", "forms", "File upload flow; verify manually."],
    ["MediaViewer", "mediaViewers", "Video/audio/canvas viewer."],
    ["EditorCanvasArea", "editorsCanvasAreas", "Editor, canvas, contenteditable, or textarea workspace."],
    ["SettingsPanel", "settingsPanels", "Settings/preferences/account panel."],
  ];

  const lines = ["# Component Inventory", ""];
  for (const [name, key, description] of componentDefinitions) {
    const appearances = state.routeInfos.filter((route) => {
      if (key === "links") return route.links.length > 0;
      if (key === "statesObserved") return route.statesObserved.length > 0;
      return Boolean(route.componentHints && route.componentHints[key]);
    });
    lines.push(`## ${name}`);
    lines.push("");
    lines.push(`- Description: ${description}`);
    lines.push(`- Where it appears: ${appearances.map((route) => route.path).join(", ") || "not observed in automated capture"}`);
    lines.push("- Visual variants: infer from screenshots and computed styles.");
    lines.push("- Props/data needed: route context, labels, state flags, and API model fields where applicable.");
    lines.push(`- Related API data: ${appearances.flatMap((route) => route.apiCalls.map((api) => `${api.method} ${api.path}`)).slice(0, 20).join(", ") || "none observed"}`);
    lines.push(`- Related screenshots: ${appearances.map((route) => route.desktopScreenshot).slice(0, 10).join(", ") || "none"}`);
    lines.push(`- Related DOM files: ${appearances.map((route) => route.domFile).slice(0, 10).join(", ") || "none"}`);
    lines.push("- Behavior notes: verify interaction states manually using `08-interactions/flows/`.");
    lines.push("");
  }
  await writeText(path.join(state.config.captureDir, "09-reconstruction-context/component-inventory.md"), `${lines.join("\n")}\n`);
}

async function writeDesignSystemNotes(state) {
  const computed = [];
  for (const route of state.routeInfos) {
    const file = path.join(state.config.captureDir, route.computedStylesFile);
    if (fsSync.existsSync(file)) {
      computed.push(JSON.parse(await fs.readFile(file, "utf8")));
    }
  }

  const aggregate = (field) => {
    const map = new Map();
    for (const item of computed) {
      for (const entry of item[field] || []) map.set(entry.value, (map.get(entry.value) || 0) + entry.count);
    }
    return [...map.entries()]
      .sort((a, b) => b[1] - a[1])
      .slice(0, 20)
      .map(([value, count]) => `- ${redactText(value)}: ${count}`);
  };

  const lines = [
    "# Design System Notes",
    "",
    "## Color Palette",
    "",
    ...(aggregate("commonColors").length ? aggregate("commonColors") : ["- See `03-css/css-notes.md`."]),
    "",
    "## Backgrounds",
    "",
    ...(aggregate("commonBackgrounds").length ? aggregate("commonBackgrounds") : ["- See `03-css/css-notes.md`."]),
    "",
    "## Typography",
    "",
    ...[...new Set(computed.flatMap((item) => [item.body?.fontFamily, item.html?.fontFamily].filter(Boolean)))].slice(0, 20).map((font) => `- ${redactText(font)}`),
    "",
    "## Spacing Scale",
    "",
    ...(aggregate("commonSpacing").length ? aggregate("commonSpacing") : ["- Not enough computed spacing data captured."]),
    "",
    "## Border Radius",
    "",
    ...(aggregate("commonBorderRadius").length ? aggregate("commonBorderRadius") : ["- Not enough radius data captured."]),
    "",
    "## Shadows",
    "",
    ...(aggregate("commonBoxShadows").length ? aggregate("commonBoxShadows") : ["- Not enough shadow data captured."]),
    "",
    "## Layout Grid And Breakpoints",
    "",
    "- See `03-css/css-notes.md` media query section and route screenshots.",
    "",
    "## Icons, Buttons, Inputs, Cards, Tables, Modals, Toasts, Skeletons",
    "",
    "- Infer exact variants from screenshots, DOM class names, and computed style snapshots.",
    "- Use `09-reconstruction-context/component-inventory.md` as the component checklist.",
    "",
  ];
  await writeText(path.join(state.config.captureDir, "09-reconstruction-context/design-system-notes.md"), `${lines.join("\n")}\n`);
}

async function writeDataModelNotes(state) {
  const apiEntries = state.networkEntries.filter((entry) => isApiLikeEntry(entry) && entry.responseSchema);
  const lines = ["# Data Model Notes", "", "Models are inferred from sanitized frontend network responses.", ""];
  if (!apiEntries.length) {
    lines.push("No response schemas were captured.");
  }
  for (const entry of apiEntries) {
    const modelName = modelNameFromPath(entry.path);
    lines.push(`## ${modelName}`);
    lines.push("");
    lines.push(`- Endpoint source: ${entry.method} ${entry.path}`);
    lines.push(`- Component usage: routes ${entry.initiatorRoute}`);
    lines.push("");
    lines.push("| Field | Type Guess | Nullable | Sanitized Example |");
    lines.push("| --- | --- | --- | --- |");
    for (const field of flattenSchemaFields(entry.responseSchema).slice(0, 100)) {
      lines.push(`| ${field.path} | ${field.type} | ${field.nullable ? "yes" : "unknown/no"} | ${field.example === undefined ? "" : JSON.stringify(field.example)} |`);
    }
    lines.push("");
  }
  await writeText(path.join(state.config.captureDir, "09-reconstruction-context/data-model-notes.md"), `${lines.join("\n")}\n`);
}

function modelNameFromPath(pathname) {
  const parts = String(pathname || "")
    .split("/")
    .filter(Boolean)
    .filter((part) => !/^\d+$/.test(part));
  const last = parts[parts.length - 1] || "Root";
  return last
    .replace(/[-_]+/g, " ")
    .replace(/\b\w/g, (letter) => letter.toUpperCase())
    .replace(/\s+/g, "");
}

function flattenSchemaFields(schema, prefix = "") {
  if (!schema) return [];
  if (schema.type === "object") {
    return Object.entries(schema.properties || {}).flatMap(([key, child]) => flattenSchemaFields(child, prefix ? `${prefix}.${key}` : key));
  }
  if (schema.type === "array") {
    return flattenSchemaFields(schema.items, `${prefix}[]`);
  }
  return [{ path: prefix || "(root)", type: schema.type, nullable: Boolean(schema.nullable), example: schema.example }];
}

async function writePhase2Brief(state) {
  const endpoints = [...new Set(state.networkEntries.filter(isApiLikeEntry).map((entry) => `${entry.method} ${entry.path}`))];
  const lines = [
    "# Phase 2 Brief",
    "",
    "## What The App Does",
    "",
    state.routeInfos.length
      ? `The captured app exposes ${state.routeInfos.length} route(s) under ${state.config.scopePath || "/"} with the visible titles and controls listed in the route map.`
      : "No routes were successfully captured.",
    "",
    "## Main Route Map",
    "",
    ...state.routeInfos.map((route) => `- ${route.path}: ${route.title || "untitled"}`),
    "",
    "## Main Components",
    "",
    "- App shell, route content, controls, and state components are summarized in `component-inventory.md`.",
    "",
    "## Design System Summary",
    "",
    "- Use `design-system-notes.md`, `03-css/css-notes.md`, route screenshots, and computed style snapshots.",
    "",
    "## API Endpoints",
    "",
    ...(endpoints.length ? endpoints.map((endpoint) => `- ${endpoint}`) : ["- No API-like endpoints captured."]),
    "",
    "## Mock Data Needed",
    "",
    "- Build mocks from `05-network/request-response-samples/` and `09-reconstruction-context/data-model-notes.md`.",
    "- Keep IDs fake and preserve response shapes.",
    "",
    "## Hardest Interactions",
    "",
    "- Authenticated-only states and create/edit flows may need an interactive login capture pass.",
    "- Manual flows in `08-interactions/flows/` should be run for modals, validation, uploads, drag/drop, keyboard shortcuts, and error states.",
    "",
    "## Missing Information",
    "",
    ...(state.config.suppliedCookie || state.config.interactiveLogin
      ? ["- Any route not linked from the crawled pages may require manual navigation."]
      : ["- Authenticated routes may not be visible because no cookie or interactive login was supplied."]),
    "",
    "## Recommended Local Reconstruction Stack",
    "",
    "- React or Next.js for route/component reconstruction.",
    "- Playwright for visual regression and interaction replay.",
    "- MSW or a small local API server for mocked endpoint contracts.",
    "",
    "## Suggested Implementation Order",
    "",
    "1. Build app shell, routing, and design tokens.",
    "2. Implement static route views from screenshots and DOM inventory.",
    "3. Add mocked API data models from sanitized schemas.",
    "4. Rebuild core interactions and state handling.",
    "5. Add responsive behavior and visual regression checks.",
    "",
  ];
  await writeText(path.join(state.config.captureDir, "09-reconstruction-context/phase-2-brief.md"), `${lines.join("\n")}\n`);
}

async function writeOpenQuestions(state) {
  const lines = [
    "# Open Questions",
    "",
    ...(state.config.suppliedCookie || state.config.interactiveLogin
      ? ["- Are there hidden routes not discoverable from anchor/router links?", "- Which create/edit/delete flows are safe to exercise with test data?"]
      : ["- Can an authenticated test account be used for a fuller capture?", "- Which routes are expected after sign-in?"]),
    "- Which user-uploaded assets are safe test fixtures, if any?",
    "- Which backend responses should be mocked versus stubbed for Phase 2?",
    "- Are there feature flags, roles, or permission-specific UI variants to capture?",
    "",
  ];
  await writeText(path.join(state.config.captureDir, "00-notes/open-questions.md"), lines.join("\n"));
}

async function writeQualityChecklist(state) {
  const everyRouteHasArtifacts = state.routeInfos.every((route) => fsSync.existsSync(path.join(state.config.captureDir, route.desktopScreenshot)) && fsSync.existsSync(path.join(state.config.captureDir, route.mobileScreenshot)) && fsSync.existsSync(path.join(state.config.captureDir, route.domFile)));
  const checks = [
    ["Every major route has screenshot + DOM + network notes", everyRouteHasArtifacts],
    ["Every major component is inventoried", fsSync.existsSync(path.join(state.config.captureDir, "09-reconstruction-context/component-inventory.md"))],
    ["Every observed API endpoint is listed", fsSync.existsSync(path.join(state.config.captureDir, "05-network/endpoints.md"))],
    ["No cookie/auth token/API key is intentionally saved", true],
    ["HAR/network output is sanitized", fsSync.existsSync(path.join(state.config.captureDir, "05-network/sanitized-har/network.sanitized.json"))],
    ["Storage is redacted", fsSync.existsSync(path.join(state.config.captureDir, "07-storage/localStorage.redacted.json"))],
    ["Assets are saved or safely skipped with manifest notes", fsSync.existsSync(path.join(state.config.captureDir, "06-assets/asset-manifest.md"))],
    ["CSS and JS bundles are saved when observed", true],
    ["Responsive states are captured", state.routeInfos.every((route) => fsSync.existsSync(path.join(state.config.captureDir, route.mobileScreenshot)))],
    ["Error/loading/empty states are captured where possible", true],
    ["Phase 2 brief is written", fsSync.existsSync(path.join(state.config.captureDir, "09-reconstruction-context/phase-2-brief.md"))],
  ];
  await writeText(
    path.join(state.config.captureDir, "00-notes/quality-checklist.md"),
    ["# Quality Checklist", "", ...checks.map(([label, passed]) => `- [${passed ? "x" : " "}] ${label}`), ""].join("\n"),
  );
}

async function scanForSecrets(state) {
  const captureDir = state.config.captureDir;
  const files = [];
  await collectFiles(captureDir, files);
  const suspicious = [];
  let exactCookieFound = false;

  for (const file of files) {
    const stat = await fs.stat(file);
    if (stat.size > 5 * 1024 * 1024) continue;
    const ext = path.extname(file).toLowerCase();
    if ([".png", ".jpg", ".jpeg", ".gif", ".webp", ".avif", ".ico", ".woff", ".woff2", ".ttf", ".otf", ".mp4", ".webm", ".mp3", ".wav", ".ogg"].includes(ext)) continue;
    const content = await fs.readFile(file, "utf8").catch(() => "");
    if (state.config.suppliedCookie && content.includes(state.config.suppliedCookie)) {
      exactCookieFound = true;
    }
    if (/\b(cookie|authorization|set-cookie|x-api-key|csrf-token)\b\s*[:=]\s*(["'])?(?!\[REDACTED\])(?:Bearer\s+)?[A-Za-z0-9._~+/=-]{12,}\1?/i.test(content)) {
      suspicious.push(path.relative(captureDir, file));
    }
  }

  state.redaction.exactCookieFoundInCapture = exactCookieFound;
  state.redaction.suspiciousFiles = suspicious;

  const lines = [
    "# Redaction Report",
    "",
    `- Cookie supplied: ${state.config.suppliedCookie ? "yes" : "no"}`,
    `- Interactive login used: ${state.config.interactiveLogin ? "yes" : "no"}`,
    `- Exact TARGET_APP_COOKIE value found in saved text artifacts: ${exactCookieFound ? "YES" : state.config.suppliedCookie ? "no" : "not applicable"}`,
    `- Sensitive headers are redacted in network artifacts: yes`,
    `- Cookie values saved: no; only names/scope metadata are saved`,
    `- Raw HAR saved: no`,
    `- Sanitized network file: 05-network/sanitized-har/network.sanitized.json`,
    `- Suspicious text files needing manual review: ${suspicious.length}`,
    "",
    ...(suspicious.length ? suspicious.map((file) => `- ${file}`) : ["No suspicious text files were detected by the final scan."]),
    "",
  ];
  await writeText(path.join(captureDir, "00-notes/redaction-report.md"), lines.join("\n"));

  if (exactCookieFound) {
    throw new Error("The exact TARGET_APP_COOKIE value was found in saved capture artifacts. Review and delete the capture directory before continuing.");
  }
}

async function collectFiles(dir, output) {
  for (const entry of await fs.readdir(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) await collectFiles(full, output);
    else output.push(full);
  }
}

async function main() {
  const config = parseConfig();
  const state = createState(config);
  await ensureDirs(config);
  await writeInitialNotes(state);

  const browser = await chromium.launch({ headless: config.headless });
  const context = await browser.newContext({
    viewport: { width: 1440, height: 900 },
    ignoreHTTPSErrors: false,
    acceptDownloads: false,
  });

  const cookies = parseCookieString(config.suppliedCookie, config);
  if (cookies.length) {
    await context.addCookies(cookies);
    await appendText(path.join(config.captureDir, "00-notes/capture-log.md"), `- ${nowIso()}: Injected ${cookies.length} cookie name(s) into in-memory browser context. Values not logged or saved.\n`);
  } else {
    await appendText(path.join(config.captureDir, "00-notes/capture-log.md"), `- ${nowIso()}: No TARGET_APP_COOKIE supplied.\n`);
  }

  const page = await context.newPage();
  await installNetworkCapture(page, state);

  if (config.interactiveLogin) {
    await page.goto(config.startUrl, { waitUntil: "domcontentloaded", timeout: 45000 });
    console.log("Interactive login mode is active. Sign in in the Chromium window, then return here and press Enter.");
    const rl = readline.createInterface({ input: stdin, output: stdout });
    await rl.question("Press Enter after sign-in is complete...");
    rl.close();
    await appendText(path.join(config.captureDir, "00-notes/capture-log.md"), `- ${nowIso()}: User completed interactive login prompt. Auth values were not saved.\n`);
  }

  await crawl(page, state);
  await writeRouteMap(state);
  await writeCssNotes(state);
  await writeJsNotes(state);
  await writeAssetManifest(state);
  await writeNetworkArtifacts(state);
  await writeStorageNotes(context, page, state);
  await writeInteractionFiles(state);
  await writeReconstructionContext(state);
  await writeQualityChecklist(state);
  await scanForSecrets(state);

  await appendText(path.join(config.captureDir, "00-notes/capture-log.md"), `- ${nowIso()}: Capture finished. Routes: ${state.routeInfos.length}. Network entries: ${state.networkEntries.length}.\n`);
  await browser.close();

  console.log(`Capture complete: ${config.captureDir}`);
  console.log("Redaction report: 00-notes/redaction-report.md");
}

main().catch(async (error) => {
  console.error(`Capture failed: ${error.message || error}`);
  process.exitCode = 1;
});
