# Redaction Report

- Cookie supplied: no
- Interactive login used: no
- Exact TARGET_APP_COOKIE value found in saved text artifacts: not applicable
- Sensitive headers are redacted in network artifacts: yes
- Cookie values saved: no; only names/scope metadata are saved
- Raw HAR saved: no
- Sanitized network file: 05-network/sanitized-har/network.sanitized.json
- Follow-up value-level redaction audit: 00-notes/redaction-audit.md
- Value-level redactions applied during audit: 16
- Remaining strict suspicious value patterns after audit: none detected

Requested search terms still appear in public JS/source artifacts and generated notes as code identifiers, header names, documentation text, or redacted-field labels. No unredacted cookie, bearer token, compact JWT, sensitive query value, or sensitive quoted key value remains according to the strict audit scan.
