(function(){
var aa=typeof Object.create=="function"?Object.create:function(a){
function b(){
}
b.prototype=a;
return new b}
,
t=typeof Object.defineProperties=="function"?Object.defineProperty:function(a,
b,
c){
if(a==Array.prototype||a==Object.prototype)return a;
a[b]=c.value;
return a}
;
 
function ba(a){
a=["object"==typeof globalThis&&globalThis,
a,
"object"==typeof window&&window,
"object"==typeof self&&self,
"object"==typeof global&&global];
for(var b=0;
b<a.length;
++b){
var c=a[b];
if(c&&c.Math==Math)return c}
throw Error("Cannot find global object");
}
var ca=ba(this);
function v(a,
b){
if(b)a:{
var c=ca;
a=a.split(".");
for(var d=0;
d<a.length-1;
d++){
var e=a[d];
if(!(e in c))break a;
c=c[e]}
a=a[a.length-1];
d=c[a];
b=b(d);
b!=d&&b!=null&&t(c,
a,
{
configurable:!0,
writable:!0,
value:b}
)}
}
var da;
 
if(typeof Object.setPrototypeOf=="function")da=Object.setPrototypeOf;
else{
var ea;
a:{
var fa={
a:!0}
,
ha={
}
;
try{
ha.__proto__=fa;
ea=ha.a;
break a}
catch(a){
}
ea=!1}
da=ea?function(a,
b){
a.__proto__=b;
if(a.__proto__!==b)throw new TypeError(a+" is not extensible");
return a}
:null}
var ia=da;
 
function ja(a,
b){
a.prototype=aa(b.prototype);
a.prototype.constructor=a;
if(ia)ia(a,
b);
else for(var c in b)if(c!="prototype")if(Object.defineProperties){
var d=Object.getOwnPropertyDescriptor(b,
c);
d&&Object.defineProperty(a,
c,
d)}
else a[c]=b[c];
a.N=b.prototype}
function ka(a){
var b=0;
return function(){
return b<a.length?{
done:!1,
value:a[b++]}
:{
done:!0}
}
}
 
function w(a){
var b=typeof Symbol!="undefined"&&Symbol.iterator&&a[Symbol.iterator];
if(b)return b.call(a);
if(typeof a.length=="number")return{
next:ka(a)}
;
throw Error(String(a)+" is not an iterable or ArrayLike");
}
function la(a){
if(!(a instanceof Array)){
a=w(a);
for(var b,
c=[];
!(b=a.next()).done;
)c.push(b.value);
a=c}
return a}
function x(a,
b){
return Object.prototype.hasOwnProperty.call(a,
b)}
 
var ma=typeof Object.assign=="function"?Object.assign:function(a,
b){
if(a==null)throw new TypeError("No nullish arg");
a=Object(a);
for(var c=1;
c<arguments.length;
c++){
var d=arguments[c];
if(d)for(var e in d)x(d,
e)&&(a[e]=d[e])}
return a}
;
v("Object.assign",
function(a){
return a||ma}
);
 
v("Symbol",
function(a){
function b(l){
if(this instanceof b)throw new TypeError("Symbol is not a constructor");
return new c(d+(l||"")+"_"+e++,
l)}
function c(l,
h){
this.g=l;
t(this,
"description",
{
configurable:!0,
writable:!0,
value:h}
)}
if(a)return a;
c.prototype.toString=function(){
return this.g}
;
var d="jscomp_symbol_"+(Math.random()*1E9>>>0)+"_",
e=0;
return b}
);
 
v("Symbol.iterator",
function(a){
if(a)return a;
a=Symbol("Symbol.iterator");
t(Array.prototype,
a,
{
configurable:!0,
writable:!0,
value:function(){
return na(ka(this))}
}
);
return a}
);
function na(a){
a={
next:a}
;
a[Symbol.iterator]=function(){
return this}
;
return a}
v("Symbol.dispose",
function(a){
return a?a:Symbol("Symbol.dispose")}
);
 
v("WeakMap",
function(a){
function b(f){
this.g=(g+=Math.random()+1).toString();
if(f){
f=w(f);
for(var k;
!(k=f.next()).done;
)k=k.value,
this.set(k[0],
k[1])}
}
function c(){
}
function d(f){
var k=typeof f;
return k==="object"&&f!==null||k==="function"}
function e(f){
if(!x(f,
h)){
var k=new c;
t(f,
h,
{
value:k}
)}
}
function l(f){
var k=Object[f];
k&&(Object[f]=function(m){
if(m instanceof c)return m;
Object.isExtensible(m)&&e(m);
return k(m)}
)}
if(function(){
if(!a||!Object.seal)return!1;
try{
var f=Object.seal({
}
),
k=Object.seal({
}
),
m=new a([[f,
2],
[k,
3]]);
if(m.get(f)!=2||m.get(k)!=3)return!1;
m.delete(f);
m.set(k,
4);
return!m.has(f)&&m.get(k)==4}
catch(n){
return!1}
}
())return a;
var h="$jscomp_hidden_"+Math.random();
l("freeze");
l("preventExtensions");
l("seal");
var g=0;
b.prototype.set=function(f,
k){
if(!d(f))throw Error("Invalid WeakMap key");
e(f);
if(!x(f,
h))throw Error("WeakMap key fail: "+f);
f[h][this.g]=k;
return this}
;
b.prototype.get=function(f){
return d(f)&&x(f,
h)?f[h][this.g]:void 0}
;
b.prototype.has=function(f){
return d(f)&&x(f,
h)&&x(f[h],
this.g)}
;
b.prototype.delete=function(f){
return d(f)&&x(f,
h)&&x(f[h],
this.g)?delete f[h][this.g]:!1}
;
return b}
);
 
v("Map",
function(a){
function b(){
var g={
}
;
return g.m=g.next=g.head=g}
function c(g,
f){
var k=g[1];
return na(function(){
if(k){
for(;
k.head!=g[1];
)k=k.m;
for(;
k.next!=k.head;
)return k=k.next,
{
done:!1,
value:f(k)}
;
k=null}
return{
done:!0,
value:void 0}
}
)}
function d(g,
f){
var k=f&&typeof f;
k=="object"||k=="function"?l.has(f)?k=l.get(f):(k=""+ ++h,
l.set(f,
k)):k="p_"+f;
var m=g[0][k];
if(m&&x(g[0],
k))for(g=0;
g<m.length;
g++){
var n=m[g];
if(f!==f&&n.key!==n.key||f===n.key)return{
id:k,
list:m,
index:g,
entry:n}
}
return{
id:k,
list:m,
index:-1,
entry:void 0}
}
function e(g){
this[0]={
}
;
this[1]=b();
this.size=0;
if(g){
g=w(g);
for(var f;
!(f=g.next()).done;
)f=f.value,
this.set(f[0],
f[1])}
}
if(function(){
if(!a||typeof a!="function"||!a.prototype.entries||typeof Object.seal!="function")return!1;
try{
var g=Object.seal({
x:4}
),
f=new a(w([[g,
"s"]]));
if(f.get(g)!="s"||f.size!=1||f.get({
x:4}
)||f.set({
x:4}
,
"t")!=f||f.size!=2)return!1;
var k=f.entries(),
m=k.next();
if(m.done||m.value[0]!=g||m.value[1]!="s")return!1;
m=k.next();
return m.done||m.value[0].x!= 
4||m.value[1]!="t"||!k.next().done?!1:!0}
catch(n){
return!1}
}
())return a;
var l=new WeakMap;
e.prototype.set=function(g,
f){
g=g===0?0:g;
var k=d(this,
g);
k.list||(k.list=this[0][k.id]=[]);
k.entry?k.entry.value=f:(k.entry={
next:this[1],
m:this[1].m,
head:this[1],
key:g,
value:f}
,
k.list.push(k.entry),
this[1].m.next=k.entry,
this[1].m=k.entry,
this.size++);
return this}
;
e.prototype.delete=function(g){
g=d(this,
g);
return g.entry&&g.list?(g.list.splice(g.index,
1),
g.list.length||delete this[0][g.id],
g.entry.m.next=g.entry.next,
g.entry.next.m=g.entry.m,
g.entry.head=null,
this.size--,
!0):!1}
;
e.prototype.clear=function(){
this[0]={
}
;
this[1]=this[1].m=b();
this.size=0}
;
e.prototype.has=function(g){
return!!d(this,
g).entry}
;
e.prototype.get=function(g){
return(g=d(this,
g).entry)&&g.value}
;
e.prototype.entries=function(){
return c(this,
function(g){
return[g.key,
g.value]}
)}
;
e.prototype.keys=function(){
return c(this,
function(g){
return g.key}
)}
;
e.prototype.values=function(){
return c(this,
function(g){
return g.value}
)}
;
e.prototype.forEach= 
function(g,
f){
for(var k=this.entries(),
m;
!(m=k.next()).done;
)m=m.value,
g.call(f,
m[1],
m[0],
this)}
;
e.prototype[Symbol.iterator]=e.prototype.entries;
var h=0;
return e}
);
v("Object.is",
function(a){
return a?a:function(b,
c){
return b===c?b!==0||1/b===1/c:b!==b&&c!==c}
}
);
v("Number.isFinite",
function(a){
return a?a:function(b){
return typeof b!=="number"?!1:!isNaN(b)&&b!==Infinity&&b!==-Infinity}
}
);
v("Number.MAX_SAFE_INTEGER",
function(){
return [REDACTED]}
);
v("Number.MIN_SAFE_INTEGER",
function(){
return-[REDACTED]}
);
 
v("Number.isNaN",
function(a){
return a?a:function(b){
return typeof b==="number"&&isNaN(b)}
}
);
/* 
 
 Copyright The Closure Library Authors. 
 SPDX-License-Identifier: Apache-2.0 
*/ 
var y=this||self;
function oa(a,
b,
c){
return a.call.apply(a.bind,
arguments)}
function pa(a,
b,
c){
if(!a)throw Error();
if(arguments.length>2){
var d=Array.prototype.slice.call(arguments,
2);
return function(){
var e=Array.prototype.slice.call(arguments);
Array.prototype.unshift.apply(e,
d);
return a.apply(b,
e)}
}
return function(){
return a.apply(b,
arguments)}
}
function z(a,
b,
c){
z=Function.prototype.bind&&Function.prototype.bind.toString().indexOf("native code")!=-1?oa:pa;
return z.apply(null,
arguments)}
 
function qa(a,
b){
function c(){
}
c.prototype=b.prototype;
a.N=b.prototype;
a.prototype=new c;
a.prototype.constructor=a;
a.S=function(d,
e,
l){
for(var h=Array(arguments.length-2),
g=2;
g<arguments.length;
g++)h[g-2]=arguments[g];
return b.prototype[e].apply(d,
h)}
}
;
function ra(a){
y.setTimeout(function(){
throw a;
}
,
0)}
;
var sa,
ta;
a:{
for(var ua=["CLOSURE_FLAGS"],
va=y,
wa=0;
wa<ua.length;
wa++)if(va=va[ua[wa]],
va==null){
ta=null;
break a}
ta=va}
var xa=ta&&ta[748402147];
sa=xa!=null?xa:!0;
var ya=Array.prototype.indexOf?function(a,
b){
return Array.prototype.indexOf.call(a,
b,
void 0)}
:function(a,
b){
if(typeof a==="string")return typeof b!=="string"||b.length!=1?-1:a.indexOf(b,
0);
for(var c=0;
c<a.length;
c++)if(c in a&&a[c]===b)return c;
return-1}
,
za=Array.prototype.forEach?function(a,
b){
Array.prototype.forEach.call(a,
b,
void 0)}
:function(a,
b){
for(var c=a.length,
d=typeof a==="string"?a.split(""):a,
e=0;
e<c;
e++)e in d&&b.call(void 0,
d[e],
e,
a)}
;
var Aa=void 0;
var Ba=typeof Symbol==="function"&&typeof Symbol()==="symbol";
function Ca(a,
b,
c){
return typeof Symbol==="function"&&typeof Symbol()==="symbol"?(c===void 0?0:c)&&Symbol.for&&a?Symbol.for(a):a!=null?Symbol(a):Symbol():b}
var Da=Ca("jas",
void 0,
!0),
Ea=Ca(void 0,
"0actk"),
Fa=Ca("m_m",
"U",
!0);
var Ga={
P:{
value:0,
configurable:!0,
writable:!0,
enumerable:!1}
}
,
Ha=Object.defineProperties,
C=Ba?Da:"P",
Ia,
Ja=[];
D(Ja,
7);
Ia=Object.freeze(Ja);
function Ka(a,
b){
Ba||C in a||Ha(a,
Ga);
a[C]|=b}
function D(a,
b){
Ba||C in a||Ha(a,
Ga);
a[C]=b}
;
var La={
}
;
function F(a,
b){
return b===void 0?a.h!==G&&!!(2&(a.g[C]|0)):!!(2&b)&&a.h!==G}
var G={
}
,
Ma=Object.freeze({
}
);
function Na(a){
a.T=!0;
return a}
;
var Oa=Na(function(a){
return typeof a==="number"}
),
Pa=Na(function(a){
return typeof a==="string"}
),
Ra=Na(function(a){
return typeof a==="function"}
);
var Ta=typeof y.BigInt==="function"&&typeof y.BigInt(0)==="bigint";
var $a=Na(function(a){
return Ta?a>=Va&&a<=Wa:a[0]==="-"?Xa(a,
Ya):Xa(a,
Za)}
),
Ya=Number.MIN_SAFE_INTEGER.toString(),
Va=Ta?BigInt(Number.MIN_SAFE_INTEGER):void 0,
Za=Number.MAX_SAFE_INTEGER.toString(),
Wa=Ta?BigInt(Number.MAX_SAFE_INTEGER):void 0;
function Xa(a,
b){
if(a.length>b.length)return!1;
if(a.length<b.length||a===b)return!0;
for(var c=0;
c<a.length;
c++){
var d=a[c],
e=b[c];
if(d>e)return!1;
if(d<e)return!0}
}
;
var ab=Number.isFinite;
function bb(a){
if(a==null)return a;
if(typeof a==="string"&&a)a=+a;
else if(typeof a!=="number")return;
return ab(a)?a|0:void 0}
function cb(a,
b,
c){
if(a!=null&&a[Fa]===La)return a;
if(Array.isArray(a)){
var d=a[C]|0;
c=d|c&32|c&2;
c!==d&&D(a,
c);
return new b(a)}
}
;
function db(a){
return a}
;
function eb(a,
b,
c,
d){
var e=d!==void 0;
d=!!d;
var l=[],
h=a.length,
g=[REDACTED],
f=!1,
k=!!(b&64),
m=k?b&128?0:-1:void 0;
if(!(b&1)){
var n=h&&a[h-1];
n!=null&&typeof n==="object"&&n.constructor===Object?(h--,
g=h):n=void 0;
if(k&&!(b&128)&&!e){
f=!0;
var q;
g=((q=fb)!=null?q:db)(g-m,
m,
a,
n,
void 0)+m}
}
b=void 0;
for(e=0;
e<h;
e++)if(q=a[e],
q!=null&&(q=c(q,
d))!=null)if(k&&e>=g){
var E=e-m,
r=void 0;
((r=b)!=null?r:b={
}
)[E]=q}
else l[e]=q;
if(n)for(var p in n)a=n[p],
a!=null&&(a=c(a,
d))!=null&&(h=+p,
e=void 0,
k&&!Number.isNaN(h)&& 
(e=h+m)<g?l[e]=a:(h=void 0,
((h=b)!=null?h:b={
}
)[p]=a));
b&&(f?l.push(b):l[g]=b);
return l}
function gb(a){
switch(typeof a){
case "number":return Number.isFinite(a)?a:""+a;
case "bigint":return $a(a)?Number(a):""+a;
case "boolean":return a?1:0;
case "object":if(Array.isArray(a)){
var b=a[C]|0;
return a.length===0&&b&1?void 0:eb(a,
b,
gb)}
if(a!=null&&a[Fa]===La)return hb(a);
return}
return a}
var fb;
function hb(a){
a=a.g;
return eb(a,
a[C]|0,
gb)}
;
function ib(a,
b,
c,
d){
d=d===void 0?0:d;
if(a==null){
var e=32;
c?(a=[c],
e|=128):a=[];
b&&(e=e&-16760833|(b&1023)<<14)}
else{
if(!Array.isArray(a))throw Error("narr");
e=a[C]|0;
if(sa&&1&e)throw Error("rfarr");
2048&e&&!(2&e)&&jb();
if(e&256)throw Error("farr");
if(e&64)return(e|d)!==e&&D(a,
e|d),
a;
if(c&&(e|=128,
c!==a[0]))throw Error("mid");
a:{
c=a;
e|=64;
var l=c.length;
if(l){
var h=l-1,
g=c[h];
if(g!=null&&typeof g==="object"&&g.constructor===Object){
b=e&128?0:-1;
h-=b;
if(h>=1024)throw Error("pvtlmt");
for(var f in g)l= 
+f,
l<h&&(c[l+b]=g[f],
delete g[f]);
e=e&-16760833|(h&1023)<<14;
break a}
}
if(b){
f=Math.max(b,
l-(e&128?0:-1));
if(f>1024)throw Error("spvt");
e=e&-16760833|(f&1023)<<14}
}
}
D(a,
e|64|d);
return a}
function jb(){
if(sa)throw Error("carr");
if(Ea!=null){
var a;
var b=(a=Aa)!=null?a:Aa={
}
;
a=b[Ea]||0;
a>=5||(b[Ea]=a+1,
b=Error(),
b.id_115||(b.id_115={
}
),
b.id_115.severity="incident",
ra(b))}
}
;
function kb(a,
b){
if(typeof a!=="object")return a;
if(Array.isArray(a)){
var c=a[C]|0;
a.length===0&&c&1?a=void 0:c&2||(!b||4096&c||16&c?a=lb(a,
c,
!1,
b&&!(c&16)):(Ka(a,
34),
c&4&&Object.freeze(a)));
return a}
if(a!=null&&a[Fa]===La)return b=a.g,
c=b[C]|0,
F(a,
c)?a:mb(a,
b,
c)?nb(a,
b):lb(b,
c)}
function nb(a,
b,
c){
a=new a.constructor(b);
c&&(a.h=G);
a.i=G;
return a}
function lb(a,
b,
c,
d){
d!=null||(d=!!(34&b));
a=eb(a,
b,
kb,
d);
d=32;
c&&(d|=2);
b=b&16769217|d;
D(a,
b);
return a}
 
function ob(a){
var b=a.g,
c=b[C]|0;
if(F(a,
c)){
var d;
mb(a,
b,
c)?d=nb(a,
b,
!0):d=new a.constructor(lb(b,
c,
!1));
a=d}
return a}
function pb(a){
if(a.h!==G)return!1;
var b=a.g;
b=lb(b,
b[C]|0);
Ka(b,
2048);
a.g=b;
a.h=void 0;
a.i=void 0;
return!0}
function qb(a,
b){
b===void 0&&(b=a[C]|0);
b&32&&!(b&4096)&&D(a,
b|4096)}
function mb(a,
b,
c){
return c&2?!0:c&32&&!(c&4096)?(D(b,
c|2),
a.h=G,
!0):!1}
;
function rb(a,
b){
a=sb(a.g,
b);
if(a!==null)return a}
function sb(a,
b,
c,
d){
if(b===-1)return null;
var e=b+(c?0:-1),
l=a.length-1;
if(!(l<1+(c?0:-1))){
if(e>=l){
var h=a[l];
if(h!=null&&typeof h==="object"&&h.constructor===Object){
c=h[b];
var g=!0}
else if(e===l)c=h;
else return}
else c=a[e];
if(d&&c!=null){
d=d(c);
if(d==null)return d;
if(!Object.is(d,
c))return g?h[b]=d:a[e]=d,
d}
return c}
}
 
function tb(a,
b,
c){
var d=a.length-1;
if(d>=0&&0>=d){
var e=a[d];
if(e!=null&&typeof e==="object"&&e.constructor===Object)return e[1]=c,
b}
if(0<=d)return a[0]=c,
b;
if(c!==void 0){
var l;
d=((l=b)!=null?l:b=a[C]|0)>>14&1023||536870912;
1>=d?c!=null&&(l={
}
,
a[d+-1]=(l[1]=c,
l)):a[0]=c}
return b}
function ub(a){
return!!(2&a)&&!!(4&a)||!!(256&a)}
function vb(a,
b){
var c=wb,
d=!1,
e=sb(a,
1,
void 0,
function(l){
var h=cb(l,
c,
b);
d=h!==l&&h!=null;
return h}
);
if(e!=null)return d&&!F(e)&&qb(a,
b),
e}
 
function xb(a){
var b=a.g,
c=b[C]|0,
d=vb(b,
c);
if(d==null)return d;
c=b[C]|0;
if(!F(a,
c)){
var e=ob(d);
e!==d&&(pb(a)&&(b=a.g,
c=b[C]|0),
d=e,
c=tb(b,
c,
d),
qb(b,
c))}
return d}
function yb(a,
b){
return a=(2&b?a|2:a&-3)&-273}
function H(a,
b){
var c=c===void 0?!1:c;
a=rb(a,
b);
a=a==null||typeof a==="boolean"?a:typeof a==="number"?!!a:void 0;
return a!=null?a:c}
function I(a,
b){
var c=c===void 0?0:c;
a=bb(rb(a,
b));
return a!=null?a:c}
 
function J(a){
var b=b===void 0?"":b;
a=rb(a,
1);
a=a==null||typeof a==="string"?a:void 0;
return a!=null?a:b}
function K(a,
b){
var c=1;
c=c===void 0?0:c;
a=rb(a,
b);
a=a==null?a:ab(a)?a|0:void 0;
return a!=null?a:c}
;
function L(a,
b,
c){
this.g=ib(a,
b,
c,
2048)}
L.prototype.toJSON=function(){
return hb(this)}
;
L.prototype[Fa]=La;
L.prototype.toString=function(){
return this.g.toString()}
;
function zb(a){
this.g=ib(a,
void 0,
void 0,
2048)}
ja(zb,
L);
function wb(a){
this.g=ib(a,
void 0,
void 0,
2048)}
ja(wb,
L);
 
function Ab(a){
var b=a.g,
c=b,
d=b[C]|0;
b=void 0===Ma?2:4;
var e=F(a,
d),
l=e?1:b;
b=l===3;
var h=!e;
(l===2||h)&&pb(a)&&(c=a.g,
d=c[C]|0);
a=sb(c,
1);
e=Array.isArray(a)?a:Ia;
var g=e===Ia?7:e[C]|0;
a=g;
2&d&&(a|=2);
var f=a|1;
if(a=!(4&f)){
var k=e,
m=d,
n=!!(2&f);
n&&(m|=2);
for(var q=!n,
E=!0,
r=0,
p=0;
r<k.length;
r++){
var A=cb(k[r],
zb,
m);
if(A instanceof zb){
if(!n){
var u=F(A);
q&&(q=!u);
E&&(E=u)}
k[p++]=A}
}
p<r&&(k.length=p);
f|=4;
f=E?f&-4097:f|4096;
f=q?f|8:f&-9}
f!==g&&(D(e,
f),
2&f&&Object.freeze(e));
if(h&&!(8&f||!e.length&& 
(l===1||(l!==4?0:2&f||!(16&f)&&32&d)))){
ub(f)&&(e=Array.prototype.slice.call(e),
f=yb(f,
d),
d=tb(c,
d,
e));
h=e;
g=f;
for(k=0;
k<h.length;
k++)f=h[k],
m=ob(f),
f!==m&&(h[k]=m);
g|=8;
f=g=h.length?g|4096:g&-4097;
D(e,
f)}
g=h=f;
l===1||(l!==4?0:2&h||!(16&h)&&32&d)?ub(h)||(h|=!e.length||a&&!(4096&h)||32&d&&!(4096&h||16&h)?2:256,
h!==g&&D(e,
h),
Object.freeze(e)):(l===2&&ub(h)&&(e=Array.prototype.slice.call(e),
g=0,
h=yb(h,
d),
d=tb(c,
d,
e)),
ub(h)||(b||(h|=16),
h!==g&&D(e,
h)));
2&h||!(4096&h||16&h)||qb(c,
d);
return e}
;
function Bb(a){
this.g=ib(a,
void 0,
void 0,
2048)}
ja(Bb,
L);
function Cb(){
var a=a===void 0?y:a;
return a.oneAfmaInstance}
;
function Db(a,
b){
if(a)for(var c in a)Object.prototype.hasOwnProperty.call(a,
c)&&b(a[c],
c,
a)}
;
function Eb(){
}
function Fb(a){
var b=!1,
c;
return function(){
b||(c=a(),
b=!0);
return c}
}
;
/* 
 
 Copyright Google LLC 
 SPDX-License-Identifier: Apache-2.0 
*/ 
function M(a){
this.g=a}
M.prototype.toString=function(){
return this.g}
;
var Gb=new M("about:invalid#zClosurez");
function Hb(a){
this.R=a}
function O(a){
return new Hb(function(b){
return b.substr(0,
a.length+1).toLowerCase()===a+":"}
)}
var Ib=new Hb(function(a){
return/^[^:]*([/?#]|$)/.test(a)}
),
Jb=O("http"),
Kb=O("https"),
Lb=O("ftp"),
Mb=O("mailto"),
Nb=O("intent"),
Ob=O("market"),
Pb=O("itms"),
Qb=O("itms-appss"),
Rb=[O("data"),
Jb,
Kb,
Mb,
Lb,
Ib],
Sb=/^\s*(?!javascript:)(?:[\w+.-]+:|[^:/?#]*(?:[/?#]|$))/i;
function Tb(a){
a=a===void 0?document:a;
return a.createElement("img")}
;
var Ub=[];
function Vb(){
var a=Ub;
Ub=[];
a=w(a);
for(var b=a.next();
!b.done;
b=a.next()){
b=b.value;
try{
b()}
catch(c){
}
}
}
;
var Wb={
capture:!0}
,
Xb={
passive:!0}
,
Yb=Fb(function(){
var a=!1;
try{
var b=Object.defineProperty({
}
,
"passive",
{
get:function(){
a=!0}
}
);
y.addEventListener("test",
null,
b)}
catch(c){
}
return a}
);
function Zb(a){
return a?a.passive&&Yb()?a:a.capture||!1:!1}
function P(a,
b,
c,
d){
typeof a.addEventListener==="function"&&a.addEventListener(b,
c,
Zb(d))}
 
function $b(a){
var b=Q;
b.readyState==="complete"||b.readyState==="interactive"?(Ub.push(a),
Ub.length===1&&(window.Promise?Promise.resolve().then(Vb):(a=window.setImmediate,
Ra(a)?a(Vb):setTimeout(Vb,
0)))):b.addEventListener("DOMContentLoaded",
a)}
;
function ac(a,
b,
c){
var d=!1;
d=d===void 0?!1:d;
a.google_image_requests||(a.google_image_requests=[]);
var e=Tb(a.document);
if(c){
var l=function(){
if(c){
var h=a.google_image_requests,
g=ya(h,
e);
g>=0&&Array.prototype.splice.call(h,
g,
1)}
typeof e.removeEventListener==="function"&&e.removeEventListener("load",
l,
Zb());
typeof e.removeEventListener==="function"&&e.removeEventListener("error",
l,
Zb())}
;
P(e,
"load",
l);
P(e,
"error",
l)}
d&&(e.attributionSrc="");
e.src=b;
a.google_image_requests.push(e)}
;
function bc(){
var a=document.currentScript;
return(a=a===void 0?null:a)&&a.getAttribute("data-jc")==="23"?a:document.querySelector('[data-jc="23"]')}
 
function cc(){
var a=a===void 0?.01:a;
if(!(Math.random()>a)){
var b=bc();
b="https://"+(b&&b.getAttribute("data-jc-rcd")==="true"?"pagead2.googlesyndication-cn.com":"pagead2.googlesyndication.com")+"/pagead/gen_204?id=jca&jc=23&version=";
var c=(c=bc())&&c.getAttribute("data-jc-version")||"unknown";
a=b+c+"&sample="+a;
b=window;
var d=d===void 0?!1:d;
if(c=b.navigator)c=b.navigator.userAgent,
c=/Chrome/.test(c)&&!/Edge/.test(c)?!0:!1;
c&&typeof b.navigator.sendBeacon==="function"?b.navigator.sendBeacon(a): 
ac(b,
a,
d===void 0?!1:d)}
}
;
var Q=document,
R=window;
function dc(a){
a=a===void 0?[]:a;
y.google_logging_queue||(y.google_logging_queue=[]);
y.google_logging_queue.push([12,
a])}
;
var ec=null;
function fc(){
var a=a===void 0?y:a;
return(a=a.performance)&&a.now&&a.timing?Math.floor(a.now()+a.timing.navigationStart):Date.now()}
function hc(){
var a=a===void 0?y:a;
return(a=a.performance)&&a.now?a.now():null}
;
function ic(a,
b){
var c=hc()||fc();
this.label=a;
this.type=b;
this.value=c;
this.duration=0;
this.taskId=this.slotId=void 0;
this.uniqueId=Math.random()}
;
var S=y.performance,
jc=!!(S&&S.mark&&S.measure&&S.clearMarks),
T=Fb(function(){
var a;
if(a=jc){
var b=b===void 0?window:b;
if(ec===null){
ec="";
try{
a="";
try{
a=b.top.location.hash}
catch(d){
a=b.location.hash}
if(a){
var c=a.match(/\bdeid=([\d,
]+)/);
ec=c?c[1]:""}
}
catch(d){
}
}
b=ec;
a=!!b.indexOf&&b.indexOf("1337")>=0}
return a}
);
 
function kc(){
var a=window;
this.g=[];
this.i=a||y;
var b=null;
a&&(a.google_js_reporting_queue=a.google_js_reporting_queue||[],
this.g=a.google_js_reporting_queue,
b=a.google_measure_js_timing);
this.h=T()||(b!=null?b:Math.random()<1)}
function lc(a){
a&&S&&T()&&(S.clearMarks("goog_"+a.label+"_"+a.uniqueId+"_start"),
S.clearMarks("goog_"+a.label+"_"+a.uniqueId+"_end"))}
kc.prototype.start=function(a,
b){
if(!this.h)return null;
a=new ic(a,
b);
b="goog_"+a.label+"_"+a.uniqueId+"_start";
S&&T()&&S.mark(b);
return a}
;
 
kc.prototype.end=function(a){
if(this.h&&Oa(a.value)){
a.duration=(hc()||fc())-a.value;
var b="goog_"+a.label+"_"+a.uniqueId+"_end";
S&&T()&&S.mark(b);
!this.h||this.g.length>2048||this.g.push(a)}
}
;
function mc(){
this.i="&";
this.h={
}
;
this.l=0;
this.g=[]}
function nc(a,
b,
c,
d,
e){
var l=[];
Db(a,
function(h,
g){
(h=oc(h,
b,
c,
d,
e))&&l.push(g+"="+h)}
);
return l.join(b)}
function oc(a,
b,
c,
d,
e){
if(a==null)return"";
b=b||"&";
c=c||",
$";
Pa(c)&&(c=c.split(""));
if(a instanceof Array){
if(d||(d=0),
d<c.length){
for(var l=[],
h=0;
h<a.length;
h++)l.push(oc(a[h],
b,
c,
d+1,
e));
return l.join(c[d])}
}
else if(typeof a==="object")return e||(e=0),
e<2?encodeURIComponent(nc(a,
b,
c,
d,
e+1)):"...";
return encodeURIComponent(String(a))}
 
function pc(a,
b,
c){
b="https://"+b+c;
var d=qc(a)-c.length;
if(d<0)return"";
a.g.sort(function(m,
n){
return m-n}
);
c=null;
for(var e="",
l=0;
l<a.g.length;
l++)for(var h=a.g[l],
g=a.h[h],
f=0;
f<g.length;
f++){
if(!d){
c=c==null?h:c;
break}
var k=nc(g[f],
a.i,
",
$");
if(k){
k=e+k;
if(d>=k.length){
d-=k.length;
b+=k;
e=a.i;
break}
c=c==null?h:c}
}
a="";
c!=null&&(a=e+"trn="+c);
return b+a}
function qc(a){
var b=1,
c;
for(c in a.h)c.length>b&&(b=c.length);
return 3997-b-a.i.length-1}
;
function rc(a,
b,
c){
if(Array.isArray(b))for(var d=0;
d<b.length;
d++)rc(a,
String(b[d]),
c);
else b!=null&&c.push(a+(b===""?"":"="+encodeURIComponent(String(b))))}
;
function sc(){
}
;
function tc(){
this.domain="pagead2.googlesyndication.com";
this.path="/pagead/gen_204?id=";
this.g=Math.random()}
function uc(){
var a=vc,
b=window.google_srt;
b>=0&&b<=1&&(a.g=b)}
function wc(a){
var b=vc;
if(b.g<1)try{
if(a instanceof mc)var c=a;
else c=new mc,
Db(a,
function(e,
l){
var h=c,
g=h.l++,
f={
}
;
f[l]=e;
e=[f];
h.g.push(g);
h.h[g]=e}
);
var d=pc(c,
b.domain,
b.path+"fccs&");
d&&ac(y,
d,
!1)}
catch(e){
}
}
;
var xc=[Jb,
Kb,
Mb,
Lb,
Ib,
Ob,
Pb,
Nb,
Qb];
 
function yc(){
return function(a){
a={
id:"unsafeurl",
ctx:625,
url:a}
;
var b=[];
for(c in a)rc(c,
a[c],
b);
var c=b.join("&");
if(c){
a=-1;
a<0&&(a=52);
b=-1;
if(b<0||b>a){
b=a;
var d=""}
else d="https://pagead2.googlesyndication.com/pagead/gen_204".substring(b+1,
a);
a=["https://pagead2.googlesyndication.com/pagead/gen_204".slice(0,
b),
d,
"https://pagead2.googlesyndication.com/pagead/gen_204".slice(a)];
b=a[1];
a[1]=c?b?b+"&"+c:c:b;
c=a[0]+(a[1]?"?"+a[1]:"")+a[2]}
else c="https://pagead2.googlesyndication.com/pagead/gen_204";
navigator.sendBeacon&& 
navigator.sendBeacon(c,
"")}
}
;
var vc,
U=new kc;
function zc(){
window.google_measure_js_timing||(U.h=!1,
U.g!==U.i.google_js_reporting_queue&&(T()&&za(U.g,
lc),
U.g.length=0))}
(function(a){
vc=a!=null?a:new tc;
typeof window.google_srt!=="number"&&(window.google_srt=Math.random());
uc();
window.document.readyState==="complete"?zc():U.h&&P(window,
"load",
function(){
zc()}
)}
)();
function Ac(){
var a=Q;
try{
return a.querySelectorAll("*[data-ifc]")}
catch(b){
return[]}
}
function Bc(a,
b){
a&&Db(b,
function(c,
d){
a.style[d]=c}
)}
function Cc(a){
for(var b=Q.body,
c=document.createDocumentFragment(),
d=a.length,
e=0;
e<d;
++e)c.appendChild(a[e]);
b.appendChild(c)}
;
function Dc(a){
var b=b===void 0?null:b;
P(R,
"message",
function(c){
try{
var d=JSON.parse(c.data)}
catch(e){
return}
!d||d.googMsgType!=="ig"||b&&/[:|%3A]javascript\(/i.test(c.data)&&!b(d,
c)||a(d,
c)}
)}
;
function V(){
this.h=this.h;
this.i=this.i}
V.prototype.h=!1;
V.prototype.dispose=function(){
this.h||(this.h=!0,
this.l())}
;
V.prototype[Symbol.dispose]=function(){
this.dispose()}
;
V.prototype.l=function(){
if(this.i)for(;
this.i.length;
)this.i.shift()()}
;
function W(a,
b,
c){
V.call(this);
this.o=a;
this.F=b||0;
this.u=c;
this.A=z(this.B,
this)}
qa(W,
V);
W.prototype.g=0;
W.prototype.l=function(){
W.N.l.call(this);
this.isActive()&&y.clearTimeout(this.g);
this.g=0;
delete this.o;
delete this.u}
;
 
W.prototype.start=function(a){
this.isActive()&&y.clearTimeout(this.g);
this.g=0;
var b=this.A;
a=a!==void 0?a:this.F;
if(typeof b!=="function")if(b&&typeof b.handleEvent=="function")b=z(b.handleEvent,
b);
else throw Error("Invalid listener argument");
this.g=Number(a)>[REDACTED]?-1:y.setTimeout(b,
a||0)}
;
W.prototype.isActive=function(){
return this.g!=0}
;
W.prototype.B=function(){
this.g=0;
this.o&&this.o.call(this.u)}
;
var Ec={
display:"inline-block",
position:"absolute"}
,
Fc={
display:"none",
width:"100%",
height:"100%",
top:"0",
left:"0"}
;
function Y(a,
b){
a&&(a.style.display=b?"inline-block":"none")}
function Gc(a,
b){
if(a)return R.getComputedStyle(a).getPropertyValue(b)}
function Hc(a){
var b=b===void 0?!1:b;
a.preventDefault?a.preventDefault():a.returnValue=!1;
b&&a.stopPropagation()}
 
function Ic(){
var a=Jc;
this.o=[];
this.u=this.h=null;
this.I=[];
this.data=null;
this.F=[];
this.l=[];
this.A=[];
this.B={
}
;
this.O=[];
this.i=this.g=null;
this.K="";
this.J=!1;
this.L=a["send-fccs"]==="true";
this.K=a.qid||"";
this.J=a["is-fsn"]==="true"}
 
Ic.prototype.init=function(a){
var b=this;
dc([a]);
this.data=new Bb(a);
a=xb(this.data);
za(Ab(a),
function(m){
b.A.push({
G:0,
C:!1,
H:0,
j:m,
D:-1}
)}
);
this.l=Ac();
var c=!1;
a=this.l.length;
for(var d={
v:0}
;
d.v<a;
d={
v:d.v}
,
++d.v){
var e=new wb(JSON.parse(this.l[d.v].getAttribute("data-ifc")||"[]"));
za(Ab(e),
function(m){
return function(n){
b.A.push({
G:0,
C:!1,
H:0,
j:n,
D:m.v}
);
K(n,
4)===1&&(c=!0)}
}
(d))}
e=d=a=!1;
for(var l=H(this.data,
12),
h=!1,
g=w(this.A),
f=g.next();
!f.done;
f=g.next()){
f=f.value;
var k=f.j;
I(k,
2)>0&&K(k,
5)>0?(!this.h&&H(k,
9)&&(this.h=Kc(this,
Fc)),
Lc(this,
f)):J(k)&&H(k,
9)&&Mc(this,
J(k));
J(k)&&(a=!0,
this.J&&H(k,
13)&&Nc(f));
I(k,
11)>0&&(d=!0);
H(k,
12)&&(l=!0);
H(k,
14)&&(h=!0);
K(k,
4)===3&&(e=!0)}
g=[];
this.h&&g.push(this.h);
!c&&g.push.apply(g,
la(this.o));
Q.body&&Cc(g);
H(this.data,
13)&&$b(function(){
for(var m=Q.body.querySelectorAll(".amp-fcp,
.amp-bcp"),
n=0;
n<m.length;
++n)Gc(m[n],
"position")==="absolute"&&Y(m[n],
!1)}
);
P(Q,
"click",
function(m){
if(b.L){
var n={
cx:m.clientX,
cy:m.clientY,
et:Date.now(),
qid:b.K}
;
 
var q="M";
sc.M&&sc.hasOwnProperty(q)||(q=new sc,
sc.M=q);
q=[];
!n.eid&&q.length&&(n.eid=q.toString());
wc(n);
b.L=!1}
n=I(b.data,
15);
if(n>0&&(m.isTrusted===!1&&n&1||navigator.userActivation.hasBeenActive===!1&&n&2||navigator.userActivation.isActive===!1&&n&4))Hc(m),
m.stopImmediatePropagation(),
cc();
else{
n=-1;
q=[];
for(var E=w(b.A),
r=E.next();
!r.done;
r=E.next()){
r=r.value;
var p=r.D,
A=p!==-1;
if(!(I(r.j,
3)<=n||r.C||A&&q[p]===!1)){
var u=!A||q[p]||b.l[p].contains(m.target);
A&&u&&(q[p]=!0);
if(p=u)if(p=b,
A=m,
u=r.j,
I(u,
2)>0&&K(u,
5)>0)p=p.B[K(u,
5)],
p=p!==void 0&&Date.now()<p+I(u,
2);
else if(J(u)){
u=(r.D>=0?p.l[r.D]:Q.body).getBoundingClientRect();
var Qa=Number(Gc(Q.body,
"zoom")||"1"),
N=u.height;
if(u.width>0&&N>0){
var Sa=Oc(J(r.j));
N=Pc(A.clientX,
A.clientY,
u,
Qa,
Sa);
var Ua=H(r.j,
12);
if(p.g&&(H(p.data,
12)||Ua)&&A.timeStamp-p.g.timeStamp<300){
var X=p.g.changedTouches[0];
X=Pc(X.clientX,
X.clientY,
u,
Qa,
Sa);
N=H(p.data,
16)||Ua?N||X:X}
p.i&&p.g&&Ua&&H(r.j,
14)&&A.timeStamp-p.g.timeStamp<300&&(p=p.i.changedTouches[0],
p=Pc(p.clientX,
p.clientY,
u,
Qa,
Sa),
N=N||p);
p=N}
else p=!1}
else p=I(u,
11)>0?Qc(p,
A,
r):!0;
if(p){
var B=r;
n=I(r.j,
3)}
}
}
if(B)switch(n=B.j,
K(n,
4)){
case 2:case 3:Hc(m);
q=Date.now();
q-B.H>500&&(B.H=q,
++B.G);
q=B.j;
if(I(q,
8)&&B.G>=I(q,
8))if(B.C=!0,
b.h&&I(q,
2)>0)Rc(b);
else if(b.o.length>0&&J(q))for(B=w(b.o),
q=B.next();
!q.done;
q=B.next())Y(q.value,
!1);
cc();
B=hb(n);
q=n=null;
b.g&&m.timeStamp-b.g.timeStamp<300&&(n=b.i,
q=b.g);
E=w(b.F);
for(r=E.next();
!r.done;
r=E.next())r=r.value,
r(m,
B,
n,
q,
b.B)}
}
}
,
Wb);
(d||h||e)&&P(Q,
"touchstart",
function(m){
b.i=m}
,
Xb);
(a&&l||d||e)&&P(Q,
"touchend",
function(m){
b.g=m}
,
Xb)}
;
Ic.prototype.registerCallback=function(a){
this.F.push(a)}
;
function Mc(a,
b){
b=Oc(b);
var c=I(a.data,
9);
a.o=[{
width:"100%",
height:b.top+c+"px",
top:-c+"px",
left:"0"}
,
{
width:b.right+c+"px",
height:"100%",
top:"0",
right:-c+"px"}
,
{
width:"100%",
height:b.bottom+c+"px",
bottom:-c+"px",
left:"0"}
,
{
width:b.left+c+"px",
height:"100%",
top:"0",
left:-c+"px"}
].map(function(d){
return Kc(a,
d,
9019)}
)}
 
function Z(a,
b){
if(!b.C){
var c=K(b.j,
5);
a.B[c]=Date.now();
H(b.j,
9)&&(a.I.push(b),
Rc(a))}
}
 
function Lc(a,
b){
switch(K(b.j,
5)){
case 2:var c,
d;
(c=R.afma_1)==null||(d=c.addEventListener)==null||d.call(c,
"onshow",
function(){
Z(a,
b)}
);
break;
case 10:P(R,
"i-creative-view",
function(){
Z(a,
b)}
);
break;
case 4:P(Q,
"DOMContentLoaded",
function(){
Z(a,
b)}
);
break;
case 8:Dc(function(h){
h.rr&&Z(a,
b)}
);
break;
case 9:"IntersectionObserver"in R&&(c=new IntersectionObserver(function(h){
h=w(h);
for(var g=h.next();
!g.done;
g=h.next())if(g.value.intersectionRatio>0){
Z(a,
b);
break}
}
),
c.observe(Q.body),
a.O.push(c));
 
break;
case 11:var e,
l;
(e=R.afma_1)==null||(l=e.addEventListener)==null||l.call(e,
"onAdVisibilityChanged",
function(){
Z(a,
b)}
)}
}
 
function Nc(a){
var b=Cb();
b&&b.getNativeClickMeta().then(function(c){
if(c){
var d=c.adViewRectangle;
c=c.mediaViewRectangle;
if(d&&c){
d=JSON.parse(d);
var e=JSON.parse(c);
if(d&&e){
var l=Oc(J(a.j));
c=d.width;
var h=d.height;
var g=e.x;
var f=e.y;
d=Math.max(0,
l.top-f);
c=Math.max(0,
g+e.width-(c-l.right));
e=Math.max(0,
f+e.height-(h-l.bottom));
g=Math.max(0,
l.left-g);
l=a.j;
d=d+",
"+c+",
"+e+",
"+g;
if(d!=null&&typeof d!=="string")throw Error();
if(!pb(l)&&F(l,
l.g[C]|0))throw Error();
c=l.g;
tb(c,
c[C]|0,
d)}
}
}
}
)}
 
function Pc(a,
b,
c,
d,
e){
b=w([a/d-c.left,
b/d-c.top]);
a=b.next().value;
b=b.next().value;
if(isNaN(a)||isNaN(b)||a<0||b<0)return!1;
d=c.width;
c=c.height;
return!(a>=e.left&&d-a>e.right&&b>=e.top&&c-b>e.bottom)}
 
function Qc(a,
b,
c){
if(!a.g||!a.i||b.timeStamp-a.g.timeStamp>=300)return!1;
var d=new Map;
za(a.i.changedTouches,
function(l){
d.set(l.identifier,
{
x:l.clientX,
y:l.clientY}
)}
);
b=I(c.j,
11)||10;
a=w(a.g.changedTouches);
for(c=a.next();
!c.done;
c=a.next()){
c=c.value;
var e=d.get(c.identifier);
if(!e||Math.abs(e.x-c.clientX)>b||Math.abs(e.y-c.clientY)>b)return!0}
return!1}
 
function Rc(a){
for(var b=0,
c=w(a.I),
d=c.next();
!d.done;
d=c.next()){
d=d.value;
var e=d.j,
l=a.B[K(e,
5)];
d.C||l===void 0||(b=Math.max(b,
l+I(e,
2)))}
a.u&&a.u.dispose();
b-=Date.now();
var h=a.h;
b>0?(Y(h,
!0),
a.u=new W(function(){
Y(h,
!1)}
,
b),
a.u.start()):Y(h,
!1)}
 
function Kc(a,
b,
c){
var d=Q.createElement("div");
Bc(d,
Object.assign({
}
,
Ec,
{
"z-index":String(c===void 0?[REDACTED]:c)}
,
b));
H(a.data,
10)&&P(d,
"click",
Eb);
if(H(a.data,
11)){
a=Q.createElement("a");
b=yc();
c=xc;
c=c===void 0?Rb:c;
b:{
c=c===void 0?Rb:c;
for(var e=0;
e<c.length;
++e){
var l=c[e];
if(l instanceof Hb&&l.R("#")){
c=new M("#");
break b}
}
c=void 0}
c=c||Gb;
c===Gb&&b("#");
if(c instanceof M)if(c instanceof M)b=c.g;
else throw Error("");
else b=Sb.test(c)?c:void 0;
b!==void 0&&(a.href=b);
a.appendChild(d);
return a}
return d}
 
function Oc(a){
a=a===void 0?"":a;
var b={
top:0,
right:0,
bottom:0,
left:0}
;
a&&(a=a.split(",
"),
a.length===4&&a.reduce(function(c,
d){
return c&&!isNaN(+d)}
,
!0)&&(a=w(a.map(function(c){
return+c}
)),
b.top=a.next().value,
b.right=a.next().value,
b.bottom=a.next().value,
b.left=a.next().value));
return b}
;
var Sc=bc();
if(Sc==null)throw Error("JSC not found 23");
for(var Jc={
}
,
Tc=Sc.attributes,
Uc=Tc.length-1;
Uc>=0;
Uc--){
var Vc=Tc[Uc].name;
Vc.indexOf("data-jcp-")===0&&(Jc[Vc.substring(9)]=Tc[Uc].value)}
var Wc=window;
Wc.googqscp=new Ic;
Jc["init-data"]&&Wc.googqscp.init(JSON.parse(Jc["init-data"]));
}
).call(this);

