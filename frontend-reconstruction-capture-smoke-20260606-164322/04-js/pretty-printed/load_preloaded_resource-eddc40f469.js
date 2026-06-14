(function(){
function h(a){
var b=0;
return function(){
return b<a.length?{
done:!1,
value:a[b++]}
:{
done:!0}
}
}
;
/* 
 
 Copyright The Closure Library Authors. 
 SPDX-License-Identifier: Apache-2.0 
*/ 
var k=Array.prototype.indexOf?function(a,
b){
return Array.prototype.indexOf.call(a,
b,
void 0)}
:function(a,
b){
if(typeof a==="string")return typeof b!=="string"||b.length!=1?-1:a.indexOf(b,
0);
for(var f=0;
f<a.length;
f++)if(f in a&&a[f]===b)return f;
return-1}
;
function l(a){
a=a===void 0?document:a;
return a.createElement("img")}
;
var m=[];
function p(){
var a=m;
m=[];
var b=typeof Symbol!="undefined"&&Symbol.iterator&&a[Symbol.iterator];
if(b)a=b.call(a);
else if(typeof a.length=="number")a={
next:h(a)}
;
else throw Error(String(a)+" is not an iterable or ArrayLike");
for(b=a.next();
!b.done;
b=a.next()){
b=b.value;
try{
b()}
catch(f){
}
}
}
;
function q(a,
b,
f){
var d=!1;
d=d===void 0?!1:d;
a.google_image_requests||(a.google_image_requests=[]);
var c=l(a.document);
if(f){
var e=function(){
if(f){
var g=a.google_image_requests,
n=k(g,
c);
n>=0&&Array.prototype.splice.call(g,
n,
1)}
typeof c.removeEventListener==="function"&&c.removeEventListener("load",
e,
!1);
typeof c.removeEventListener==="function"&&c.removeEventListener("error",
e,
!1)}
;
typeof c.addEventListener==="function"&&c.addEventListener("load",
e,
!1);
typeof c.addEventListener==="function"&&c.addEventListener("error",
e,
!1)}
d&&(c.attributionSrc="");
c.src=b;
a.google_image_requests.push(c)}
;
function r(){
var a=document.currentScript;
return(a=a===void 0?null:a)&&a.getAttribute("data-jc")==="26"?a:document.querySelector('[data-jc="26"]')}
;
var t=document;
function u(){
for(var a=t.querySelectorAll("link[data-reload-stylesheet][as=style][rel=preload]"),
b=0;
b<a.length;
b++){
var f=a[b],
d="link",
c=document;
d=String(d);
c.contentType==="application/xhtml+xml"&&(d=d.toLowerCase());
d=c.createElement(d);
d.setAttribute("rel",
"stylesheet");
d.setAttribute("href",
f.getAttribute("href"));
t.head.appendChild(d)}
if(a.length>0){
var e=e===void 0?.01:e;
if(!(Math.random()>e)){
a=r();
a="https://"+(a&&a.getAttribute("data-jc-rcd")==="true"?"pagead2.googlesyndication-cn.com": 
"pagead2.googlesyndication.com")+"/pagead/gen_204?id=jca&jc=26&version=";
b=(b=r())&&b.getAttribute("data-jc-version")||"unknown";
e=a+b+"&sample="+e;
a=window;
var g=g===void 0?!1:g;
if(b=a.navigator)b=a.navigator.userAgent,
b=/Chrome/.test(b)&&!/Edge/.test(b)?!0:!1;
b&&typeof a.navigator.sendBeacon==="function"?a.navigator.sendBeacon(e):q(a,
e,
g===void 0?!1:g)}
}
}
;
var v=r();
if(v==null)throw Error("JSC not found 26");
for(var w=v.attributes.length-1;
w>=0;
w--);
var x=document;
if(x.readyState==="complete"||x.readyState==="interactive"){
if(m.push(u),
m.length===1)if(window.Promise)Promise.resolve().then(p);
else{
var y=window.setImmediate;
typeof y==="function"?y(p):setTimeout(p,
0)}
}
else x.addEventListener("DOMContentLoaded",
u);
}
).call(this);

