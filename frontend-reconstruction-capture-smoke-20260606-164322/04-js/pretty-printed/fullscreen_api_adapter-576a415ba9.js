(function(){
var l,
aa=typeof Object.create=="function"?Object.create:function(a){
function b(){
}
b.prototype=a;
return new b}
,
ba=typeof Object.defineProperties=="function"?Object.defineProperty:function(a,
b,
c){
if(a==Array.prototype||a==Object.prototype)return a;
a[b]=c.value;
return a}
;
 
function ca(a){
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
var t=ca(this);
function v(a,
b){
if(b)a:{
var c=t;
a=a.split(".");
for(var d=0;
d<a.length-1;
d++){
var f=a[d];
if(!(f in c))break a;
c=c[f]}
a=a[a.length-1];
d=c[a];
b=b(d);
b!=d&&b!=null&&ba(c,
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
a.na=b.prototype}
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
if(!(a instanceof Object))throw new TypeError("Iterator result "+a+" is not an object");
}
function z(){
this.m=!1;
this.j=null;
this.o=void 0;
this.g=1;
this.i=this.l=0;
this.A=this.h=null}
function ma(a){
if(a.m)throw new TypeError("Generator is already running");
a.m=!0}
 
z.prototype.u=function(a){
this.o=a}
;
function na(a,
b){
a.h={
L:b,
M:!0}
;
a.g=a.l||a.i}
z.prototype.getNextAddressJsc=function(){
return this.g}
;
z.prototype.getYieldResultJsc=function(){
return this.o}
;
z.prototype.return=function(a){
this.h={
return:a}
;
this.g=this.i}
;
z.prototype["return"]=z.prototype.return;
z.prototype.K=function(a){
this.h={
H:a}
;
this.g=this.i}
;
z.prototype.jumpThroughFinallyBlocks=z.prototype.K;
z.prototype.v=function(a,
b){
this.g=b;
return{
value:a}
}
;
z.prototype.yield=z.prototype.v;
 
z.prototype.P=function(a,
b){
a=w(a);
var c=a.next();
la(c);
if(c.done)this.o=c.value,
this.g=b;
else return this.j=a,
this.v(c.value,
b)}
;
z.prototype.yieldAll=z.prototype.P;
z.prototype.H=function(a){
this.g=a}
;
z.prototype.jumpTo=z.prototype.H;
z.prototype.C=function(){
this.g=0}
;
z.prototype.jumpToEnd=z.prototype.C;
z.prototype.F=function(a,
b){
this.l=a;
b!=void 0&&(this.i=b)}
;
z.prototype.setCatchFinallyBlocks=z.prototype.F;
z.prototype.O=function(a){
this.l=0;
this.i=a||0}
;
z.prototype.setFinallyBlock=z.prototype.O;
 
z.prototype.D=function(a,
b){
this.g=a;
this.l=b||0}
;
z.prototype.leaveTryBlock=z.prototype.D;
z.prototype.B=function(a){
this.l=a||0;
a=this.h.L;
this.h=null;
return a}
;
z.prototype.enterCatchBlock=z.prototype.B;
z.prototype.G=function(a,
b,
c){
c?this.A[c]=this.h:this.A=[this.h];
this.l=a||0;
this.i=b||0}
;
z.prototype.enterFinallyBlock=z.prototype.G;
 
z.prototype.N=function(a,
b){
b=this.A.splice(b||0)[0];
(b=this.h=this.h||b)?b.M?this.g=this.l||this.i:b.H!=void 0&&this.i<b.H?(this.g=b.H,
this.h=null):this.g=this.i:this.g=a}
;
z.prototype.leaveFinallyBlock=z.prototype.N;
z.prototype.I=function(a){
return new A(a)}
;
z.prototype.forIn=z.prototype.I;
function A(a){
this.i=a;
this.g=[];
for(var b in a)this.g.push(b);
this.g.reverse()}
A.prototype.h=function(){
for(;
this.g.length>0;
){
var a=this.g.pop();
if(a in this.i)return a}
return null}
;
A.prototype.getNext=A.prototype.h;
 
function oa(a){
this.g=new z;
this.h=a}
function pa(a,
b){
ma(a.g);
var c=a.g.j;
if(c)return qa(a,
"return"in c?c["return"]:function(d){
return{
value:d,
done:!0}
}
,
b,
a.g.return);
a.g.return(b);
return B(a)}
function qa(a,
b,
c,
d){
try{
var f=b.call(a.g.j,
c);
la(f);
if(!f.done)return a.g.m=!1,
f;
var h=f.value}
catch(e){
return a.g.j=null,
na(a.g,
e),
B(a)}
a.g.j=null;
d.call(a.g,
h);
return B(a)}
 
function B(a){
for(;
a.g.g;
)try{
var b=a.h(a.g);
if(b)return a.g.m=!1,
{
value:b.value,
done:!1}
}
catch(c){
a.g.o=void 0,
na(a.g,
c)}
a.g.m=!1;
if(a.g.h){
b=a.g.h;
a.g.h=null;
if(b.M)throw b.L;
return{
value:b.return,
done:!0}
}
return{
value:void 0,
done:!0}
}
 
function ra(a){
this.next=function(b){
ma(a.g);
a.g.j?b=qa(a,
a.g.j.next,
b,
a.g.u):(a.g.u(b),
b=B(a));
return b}
;
this.throw=function(b){
ma(a.g);
a.g.j?b=qa(a,
a.g.j["throw"],
b,
a.g.u):(na(a.g,
b),
b=B(a));
return b}
;
this.return=function(b){
return pa(a,
b)}
;
this[Symbol.iterator]=function(){
return this}
}
function sa(a){
function b(d){
return a.next(d)}
function c(d){
return a.throw(d)}
return new Promise(function(d,
f){
function h(e){
e.done?d(e.value):Promise.resolve(e.value).then(b,
c).then(h,
f)}
h(a.next())}
)}
 
function ta(a){
return sa(new ra(new oa(a)))}
function ua(){
for(var a=Number(this),
b=[],
c=a;
c<arguments.length;
c++)b[c-a]=arguments[c];
return b}
v("Symbol",
function(a){
function b(h){
if(this instanceof b)throw new TypeError("Symbol is not a constructor");
return new c(d+(h||"")+"_"+f++,
h)}
function c(h,
e){
this.g=h;
ba(this,
"description",
{
configurable:!0,
writable:!0,
value:e}
)}
if(a)return a;
c.prototype.toString=function(){
return this.g}
;
var d="jscomp_symbol_"+(Math.random()*1E9>>>0)+"_",
f=0;
return b}
);
 
v("Symbol.iterator",
function(a){
if(a)return a;
a=Symbol("Symbol.iterator");
ba(Array.prototype,
a,
{
configurable:!0,
writable:!0,
value:function(){
return va(ka(this))}
}
);
return a}
);
function va(a){
a={
next:a}
;
a[Symbol.iterator]=function(){
return this}
;
return a}
 
v("Promise",
function(a){
function b(e){
this.h=0;
this.i=void 0;
this.g=[];
this.o=!1;
var g=this.j();
try{
e(g.resolve,
g.reject)}
catch(k){
g.reject(k)}
}
function c(){
this.g=null}
function d(e){
return e instanceof b?e:new b(function(g){
g(e)}
)}
if(a)return a;
c.prototype.h=function(e){
if(this.g==null){
this.g=[];
var g=this;
this.i(function(){
g.l()}
)}
this.g.push(e)}
;
var f=t.setTimeout;
c.prototype.i=function(e){
f(e,
0)}
;
c.prototype.l=function(){
for(;
this.g&&this.g.length;
){
var e=this.g;
this.g=[];
for(var g=0;
g<e.length;
++g){
var k= 
e[g];
e[g]=null;
try{
k()}
catch(m){
this.j(m)}
}
}
this.g=null}
;
c.prototype.j=function(e){
this.i(function(){
throw e;
}
)}
;
b.prototype.j=function(){
function e(m){
return function(n){
k||(k=!0,
m.call(g,
n))}
}
var g=this,
k=!1;
return{
resolve:e(this.C),
reject:e(this.l)}
}
;
b.prototype.C=function(e){
if(e===this)this.l(new TypeError("A Promise cannot resolve to itself"));
else if(e instanceof b)this.F(e);
else{
a:switch(typeof e){
case "object":var g=e!=null;
break a;
case "function":g=!0;
break a;
default:g=!1}
g?this.B(e):this.m(e)}
}
;
 
b.prototype.B=function(e){
var g=void 0;
try{
g=e.then}
catch(k){
this.l(k);
return}
typeof g=="function"?this.G(g,
e):this.m(e)}
;
b.prototype.l=function(e){
this.u(2,
e)}
;
b.prototype.m=function(e){
this.u(1,
e)}
;
b.prototype.u=function(e,
g){
if(this.h!=0)throw Error("Cannot settle("+e+",
"+g+"): Promise already settled in state"+this.h);
this.h=e;
this.i=g;
this.h===2&&this.D();
this.A()}
;
b.prototype.D=function(){
var e=this;
f(function(){
if(e.v()){
var g=t.console;
typeof g!=="undefined"&&g.error(e.i)}
}
,
1)}
;
b.prototype.v= 
function(){
if(this.o)return!1;
var e=t.CustomEvent,
g=t.Event,
k=t.dispatchEvent;
if(typeof k==="undefined")return!0;
typeof e==="function"?e=new e("unhandledrejection",
{
cancelable:!0}
):typeof g==="function"?e=new g("unhandledrejection",
{
cancelable:!0}
):(e=t.document.createEvent("CustomEvent"),
e.initCustomEvent("unhandledrejection",
!1,
!0,
e));
e.promise=this;
e.reason=this.i;
return k(e)}
;
b.prototype.A=function(){
if(this.g!=null){
for(var e=0;
e<this.g.length;
++e)h.h(this.g[e]);
this.g=null}
}
;
var h=new c;
b.prototype.F= 
function(e){
var g=this.j();
e.J(g.resolve,
g.reject)}
;
b.prototype.G=function(e,
g){
var k=this.j();
try{
e.call(g,
k.resolve,
k.reject)}
catch(m){
k.reject(m)}
}
;
b.prototype.then=function(e,
g){
function k(p,
r){
return typeof p=="function"?function(u){
try{
m(p(u))}
catch(y){
n(y)}
}
:r}
var m,
n,
q=new b(function(p,
r){
m=p;
n=r}
);
this.J(k(e,
m),
k(g,
n));
return q}
;
b.prototype.catch=function(e){
return this.then(void 0,
e)}
;
b.prototype.J=function(e,
g){
function k(){
switch(m.h){
case 1:e(m.i);
break;
case 2:g(m.i);
break;
default:throw Error("Unexpected state: "+ 
m.h);
}
}
var m=this;
this.g==null?h.h(k):this.g.push(k);
this.o=!0}
;
b.resolve=d;
b.reject=function(e){
return new b(function(g,
k){
k(e)}
)}
;
b.race=function(e){
return new b(function(g,
k){
for(var m=w(e),
n=m.next();
!n.done;
n=m.next())d(n.value).J(g,
k)}
)}
;
b.all=function(e){
var g=w(e),
k=g.next();
return k.done?d([]):new b(function(m,
n){
function q(u){
return function(y){
p[u]=y;
r--;
r==0&&m(p)}
}
var p=[],
r=0;
do p.push(void 0),
r++,
d(k.value).J(q(p.length-1),
n),
k=g.next();
while(!k.done)}
)}
;
return b}
);
 
v("Symbol.dispose",
function(a){
return a?a:Symbol("Symbol.dispose")}
);
v("Object.values",
function(a){
return a?a:function(b){
var c=[],
d;
for(d in b)Object.prototype.hasOwnProperty.call(b,
d)&&c.push(b[d]);
return c}
}
);
v("Object.is",
function(a){
return a?a:function(b,
c){
return b===c?b!==0||1/b===1/c:b!==b&&c!==c}
}
);
 
v("Array.prototype.includes",
function(a){
return a?a:function(b,
c){
var d=this;
d instanceof String&&(d=String(d));
var f=d.length;
c=c||0;
for(c<0&&(c=Math.max(c+f,
0));
c<f;
c++){
var h=d[c];
if(h===b||Object.is(h,
b))return!0}
return!1}
}
);
 
v("String.prototype.includes",
function(a){
return a?a:function(b,
c){
if(this==null)throw new TypeError("The 'this' value for String.prototype.includes must not be null or undefined");
if(b instanceof RegExp)throw new TypeError("First argument to String.prototype.includes must not be a regular expression");
return this.indexOf(b,
c||0)!==-1}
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
function wa(a,
b){
a instanceof String&&(a+="");
var c=0,
d=!1,
f={
next:function(){
if(!d&&c<a.length){
var h=c++;
return{
value:b(h,
a[h]),
done:!1}
}
d=!0;
return{
done:!0,
value:void 0}
}
}
;
f[Symbol.iterator]=function(){
return f}
;
return f}
v("Number.isNaN",
function(a){
return a?a:function(b){
return typeof b==="number"&&isNaN(b)}
}
);
v("Array.prototype.values",
function(a){
return a?a:function(){
return wa(this,
function(b,
c){
return c}
)}
}
);
/* 
 
 Copyright The Closure Library Authors. 
 SPDX-License-Identifier: Apache-2.0 
*/ 
var D=this||self;
function xa(a){
D.setTimeout(function(){
throw a;
}
,
0)}
;
var Ca,
E;
a:{
for(var Da=["CLOSURE_FLAGS"],
F=D,
Ea=0;
Ea<Da.length;
Ea++)if(F=F[Da[Ea]],
F==null){
E=null;
break a}
E=F}
var Fa=E&&E[748402147];
Ca=Fa!=null?Fa:!0;
var Ga=Array.prototype.forEach?function(a,
b){
Array.prototype.forEach.call(a,
b,
void 0)}
:function(a,
b){
for(var c=a.length,
d=typeof a==="string"?a.split(""):a,
f=0;
f<c;
f++)f in d&&b.call(void 0,
d[f],
f,
a)}
;
function Ha(a){
Ha[" "](a);
return a}
Ha[" "]=function(){
}
;
var Ia=void 0;
var H=typeof Symbol==="function"&&typeof Symbol()==="symbol";
function Ja(a,
b,
c){
return typeof Symbol==="function"&&typeof Symbol()==="symbol"?(c===void 0?0:c)&&Symbol.for&&a?Symbol.for(a):a!=null?Symbol(a):Symbol():b}
var Ka=Ja("jas",
void 0,
!0),
La=Ja(void 0,
"0actk"),
Ma=Ja("m_m",
"ma",
!0);
var Na={
R:{
value:0,
configurable:!0,
writable:!0,
enumerable:!1}
}
,
Oa=Object.defineProperties,
I=H?Ka:"R";
var Pa={
}
;
function Qa(a){
var b=Ra;
if(!Sa(a)){
var c,
d;
b=(d=(c=typeof b==="function"?b():b)==null?void 0:c.concat("\n"))!=null?d:"";
throw Error(b+String(a));
}
return a}
function J(a){
a.la=!0;
return a}
var Ra=void 0,
Sa=J(function(a){
return a!==null&&a!==void 0}
);
var Ta=J(function(a){
return typeof a==="number"}
),
Ua=J(function(a){
return typeof a==="string"}
),
Va=J(function(a){
return typeof a==="function"}
);
var Wa=typeof D.BigInt==="function"&&typeof D.BigInt(0)==="bigint";
var bb=J(function(a){
return Wa?a>=Xa&&a<=Ya:a[0]==="-"?Za(a,
$a):Za(a,
ab)}
),
$a=Number.MIN_SAFE_INTEGER.toString(),
Xa=Wa?BigInt(Number.MIN_SAFE_INTEGER):void 0,
ab=Number.MAX_SAFE_INTEGER.toString(),
Ya=Wa?BigInt(Number.MAX_SAFE_INTEGER):void 0;
function Za(a,
b){
if(a.length>b.length)return!1;
if(a.length<b.length||a===b)return!0;
for(var c=0;
c<a.length;
c++){
var d=a[c],
f=b[c];
if(d>f)return!1;
if(d<f)return!0}
}
;
var cb=Number.isFinite;
function db(a){
return a}
;
function eb(a,
b){
var c=fb,
d=f!==void 0;
var f=!!f;
var h=[],
e=a.length,
g=[REDACTED],
k=!1,
m=!!(b&64),
n=m?b&128?0:-1:void 0;
if(!(b&1)){
var q=e&&a[e-1];
q!=null&&typeof q==="object"&&q.constructor===Object?(e--,
g=e):q=void 0;
if(m&&!(b&128)&&!d){
k=!0;
var p;
g=((p=gb)!=null?p:db)(g-n,
n,
a,
q,
void 0)+n}
}
b=void 0;
for(d=0;
d<e;
d++)if(p=a[d],
p!=null&&(p=c(p,
f))!=null)if(m&&d>=g){
var r=d-n,
u=void 0;
((u=b)!=null?u:b={
}
)[r]=p}
else h[d]=p;
if(q)for(var y in q)a=q[y],
a!=null&&(a=c(a,
f))!=null&&(e=+y,
d=void 0,
m&&!Number.isNaN(e)&& 
(d=e+n)<g?h[d]=a:(e=void 0,
((e=b)!=null?e:b={
}
)[y]=a));
b&&(k?h.push(b):h[g]=b);
return h}
function fb(a){
switch(typeof a){
case "number":return Number.isFinite(a)?a:""+a;
case "bigint":return bb(a)?Number(a):""+a;
case "boolean":return a?1:0;
case "object":if(Array.isArray(a)){
var b=a[I]|0;
return a.length===0&&b&1?void 0:eb(a,
b)}
if(a!=null&&a[Ma]===Pa)return hb(a);
return}
return a}
var gb;
function hb(a){
a=a.g;
return eb(a,
a[I]|0)}
;
function ib(a,
b,
c,
d){
d=d===void 0?0:d;
if(a==null){
var f=32;
c?(a=[c],
f|=128):a=[];
b&&(f=f&-16760833|(b&1023)<<14)}
else{
if(!Array.isArray(a))throw Error("narr");
f=a[I]|0;
if(Ca&&1&f)throw Error("rfarr");
2048&f&&!(2&f)&&pb();
if(f&256)throw Error("farr");
if(f&64){
if((f|d)!==f){
var h=a;
d|=f;
H||I in h||Oa(h,
Na);
h[I]=d}
return a}
if(c&&(f|=128,
c!==a[0]))throw Error("mid");
a:{
c=a;
f|=64;
var e=c.length;
if(e){
var g=e-1,
k=c[g];
if(k!=null&&typeof k==="object"&&k.constructor===Object){
b=f&128?0:-1;
g-=b;
if(g>=1024)throw Error("pvtlmt");
 
for(h in k)e=+h,
e<g&&(c[e+b]=k[h],
delete k[h]);
f=f&-16760833|(g&1023)<<14;
break a}
}
if(b){
h=Math.max(b,
e-(f&128?0:-1));
if(h>1024)throw Error("spvt");
f=f&-16760833|(h&1023)<<14}
}
}
h=a;
d|=f|64;
H||I in h||Oa(h,
Na);
h[I]=d;
return a}
function pb(){
if(Ca)throw Error("carr");
if(La!=null){
var a;
var b=(a=Ia)!=null?a:Ia={
}
;
a=b[La]||0;
a>=5||(b[La]=a+1,
b=Error(),
b.id_115||(b.id_115={
}
),
b.id_115.severity="incident",
xa(b))}
}
;
function qb(a,
b){
a:{
var c=a.g;
if(b===-1)b=null;
else{
a=b+-1;
var d=c.length-1;
if(d<0)b=void 0;
else if(a>=d)if(c=c[d],
c!=null&&typeof c==="object"&&c.constructor===Object)b=c[b];
else if(a===d)b=c;
else{
b=void 0;
break a}
else b=c[a]}
}
if(b!==null)return b}
function K(a,
b){
var c=c===void 0?!1:c;
a=qb(a,
b);
a=a==null||typeof a==="boolean"?a:typeof a==="number"?!!a:void 0;
return a!=null?a:c}
function L(a,
b){
var c=c===void 0?"":c;
a=qb(a,
b);
a=a==null||typeof a==="string"?a:void 0;
return a!=null?a:c}
 
function M(a,
b){
var c=c===void 0?0:c;
a=qb(a,
b);
a=a==null?a:cb(a)?a|0:void 0;
return a!=null?a:c}
;
function N(a,
b,
c){
this.g=ib(a,
b,
c,
2048)}
N.prototype.toJSON=function(){
var a=hb(this);
return a}
;
N.prototype[Ma]=Pa;
N.prototype.toString=function(){
return this.g.toString()}
;
function rb(a,
b){
if(a)for(var c in a)Object.prototype.hasOwnProperty.call(a,
c)&&b(a[c],
c,
a)}
;
var O=[];
function sb(){
var a=O;
O=[];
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
function tb(a){
O.push(a);
O.length===1&&(window.Promise?Promise.resolve().then(sb):(a=window.setImmediate,
Va(a)?a(sb):setTimeout(sb,
0)))}
;
function ub(a,
b,
c){
typeof a.addEventListener==="function"&&a.addEventListener(b,
c,
!1)}
function vb(a){
return new Promise(function(b){
a.readyState==="complete"||a.readyState==="interactive"?tb(b):a.addEventListener("DOMContentLoaded",
b)}
)}
function wb(a){
return new Promise(function(b){
a.document.readyState==="complete"?tb(b):a.addEventListener("load",
b)}
)}
;
function xb(a){
D.google_image_requests||(D.google_image_requests=[]);
var b=D.document;
b=b===void 0?document:b;
b=b.createElement("img");
b.src=a;
D.google_image_requests.push(b)}
;
var yb=0;
function zb(a){
return(a=Ab(a))&&a.getAttribute("data-jc-version")||"unknown"}
function Ab(a){
var b=document.currentScript;
return(b=b===void 0?null:b)&&b.getAttribute("data-jc")===String(a)?b:document.querySelector('[data-jc="'+a+'"]')}
;
function Bb(a,
b){
var c=c===void 0?{
}
:c;
this.error=a;
this.meta=c;
this.context=b.context;
this.msg=b.message||"";
this.id=b.id||"jserror"}
;
function Cb(a){
var b=a.toString();
a.name&&b.indexOf(a.name)==-1&&(b+=": "+a.name);
a.message&&b.indexOf(a.message)==-1&&(b+=": "+a.message);
if(a.stack)a:{
a=a.stack;
var c=b;
try{
a.indexOf(c)==-1&&(a=c+"\n"+a);
for(var d;
a!=d;
)d=a,
a=a.replace(RegExp("((https?:/..*/)[^/:]*:\\d+(?:.|\n)*)\\2"),
"$1");
b=a.replace(RegExp("\n *",
"g"),
"\n");
break a}
catch(f){
b=c;
break a}
b=void 0}
return b}
;
var Db=RegExp("^https?://(\\w|-)+\\.cdn\\.ampproject\\.(net|org)(\\?|/|$)");
function Eb(a,
b){
this.g=a;
this.h=b}
function Fb(a,
b){
this.url=a;
this.g=!!b;
this.depth=null}
;
var P=null;
function Gb(){
var a=a===void 0?D:a;
return(a=a.performance)&&a.now&&a.timing?Math.floor(a.now()+a.timing.navigationStart):Date.now()}
function Hb(){
var a=a===void 0?D:a;
return(a=a.performance)&&a.now?a.now():null}
;
function Ib(a,
b){
var c=Hb()||Gb();
this.label=a;
this.type=b;
this.value=c;
this.duration=0;
this.taskId=this.slotId=void 0;
this.uniqueId=Math.random()}
;
var Q=D.performance,
Jb=!!(Q&&Q.mark&&Q.measure&&Q.clearMarks),
R=function(a){
var b=!1,
c;
return function(){
b||(c=a(),
b=!0);
return c}
}
(function(){
var a;
if(a=Jb){
var b=b===void 0?window:b;
if(P===null){
P="";
try{
a="";
try{
a=b.top.location.hash}
catch(d){
a=b.location.hash}
if(a){
var c=a.match(/\bdeid=([\d,
]+)/);
P=c?c[1]:""}
}
catch(d){
}
}
b=P;
a=!!b.indexOf&&b.indexOf("1337")>=0}
return a}
);
 
function Kb(){
var a=window;
this.h=[];
this.i=a||D;
var b=null;
a&&(a.google_js_reporting_queue=a.google_js_reporting_queue||[],
this.h=a.google_js_reporting_queue,
b=a.google_measure_js_timing);
this.g=R()||(b!=null?b:Math.random()<1)}
function Lb(a){
a&&Q&&R()&&(Q.clearMarks("goog_"+a.label+"_"+a.uniqueId+"_start"),
Q.clearMarks("goog_"+a.label+"_"+a.uniqueId+"_end"))}
Kb.prototype.start=function(a,
b){
if(!this.g)return null;
a=new Ib(a,
b);
b="goog_"+a.label+"_"+a.uniqueId+"_start";
Q&&R()&&Q.mark(b);
return a}
;
 
Kb.prototype.end=function(a){
if(this.g&&Ta(a.value)){
a.duration=(Hb()||Gb())-a.value;
var b="goog_"+a.label+"_"+a.uniqueId+"_end";
Q&&R()&&Q.mark(b);
!this.g||this.h.length>2048||this.h.push(a)}
}
;
function Mb(){
this.i="&";
this.h={
}
;
this.j=0;
this.g=[]}
function S(a,
b){
var c={
}
;
c[a]=b;
return[c]}
function Nb(a,
b,
c,
d,
f){
var h=[];
rb(a,
function(e,
g){
(e=Ob(e,
b,
c,
d,
f))&&h.push(g+"="+e)}
);
return h.join(b)}
 
function Ob(a,
b,
c,
d,
f){
if(a==null)return"";
b=b||"&";
c=c||",
$";
Ua(c)&&(c=c.split(""));
if(a instanceof Array){
if(d||(d=0),
d<c.length){
for(var h=[],
e=0;
e<a.length;
e++)h.push(Ob(a[e],
b,
c,
d+1,
f));
return h.join(c[d])}
}
else if(typeof a==="object")return f||(f=0),
f<2?encodeURIComponent(Nb(a,
b,
c,
d,
f+1)):"...";
return encodeURIComponent(String(a))}
 
function Pb(a,
b,
c){
b="https://"+b+c;
var d=Qb(a)-c.length;
if(d<0)return"";
a.g.sort(function(n,
q){
return n-q}
);
c=null;
for(var f="",
h=0;
h<a.g.length;
h++)for(var e=a.g[h],
g=a.h[e],
k=0;
k<g.length;
k++){
if(!d){
c=c==null?e:c;
break}
var m=Nb(g[k],
a.i,
",
$");
if(m){
m=f+m;
if(d>=m.length){
d-=m.length;
b+=m;
f=a.i;
break}
c=c==null?e:c}
}
a="";
c!=null&&(a=f+"trn="+c);
return b+a}
function Qb(a){
var b=1,
c;
for(c in a.h)c.length>b&&(b=c.length);
return 3997-b-a.i.length-1}
;
var Rb=RegExp("^(?:([^:/?#.]+):)?(?://(?:([^\\\\/?#]*)@)?([^\\\\/?#]*?)(?::([0-9]+))?(?=[\\\\/?#]|$))?([^?#]+)?(?:\\?([^#]*))?(?:#([\\s\\S]*))?$");
function Sb(){
var a=Tb;
this.j=T;
this.g=a===void 0?null:a;
this.h=null;
this.i=!1;
this.m=this.l}
function Ub(a,
b,
c){
try{
if(a.g&&a.g.g){
var d=a.g.start(b.toString(),
3);
var f=c();
a.g.end(d)}
else f=c()}
catch(g){
c=!0;
try{
Lb(d),
c=a.m(b,
new Bb(g,
{
message:Cb(g)}
),
void 0,
void 0)}
catch(k){
a.l(217,
k)}
if(c){
var h,
e;
(h=window.console)==null||(e=h.error)==null||e.call(h,
g)}
else throw g;
}
return f}
function Vb(a,
b,
c){
return function(){
var d=ua.apply(0,
arguments);
return Ub(a,
b,
function(){
return c.apply(void 0,
d)}
)}
}
 
Sb.prototype.l=function(a,
b,
c,
d,
f){
f=f||"jserror";
var h=void 0;
try{
var e=new Mb;
e.g.push(1);
e.h[1]=S("context",
a);
b.error&&b.meta&&b.id||(b=new Bb(b,
{
message:Cb(b)}
));
if(b.msg){
var g=b.msg.substring(0,
512);
e.g.push(2);
e.h[2]=S("msg",
g)}
var k=b.meta||{
}
;
if(this.h)try{
this.h(k)}
catch(G){
}
if(d)try{
d(k)}
catch(G){
}
d=[k];
e.g.push(3);
e.h[3]=d;
var m;
if(!(m=x)){
g=D;
d=[];
k=null;
do{
var n=g;
try{
var q;
if(q=!!n&&n.location.href!=null)b:{
try{
Ha(n.foo);
q=!0;
break b}
catch(G){
}
q=!1}
var p=q}
catch(G){
p=!1}
if(p){
var r= 
n.location.href;
k=n.document&&n.document.referrer||null}
else r=k,
k=null;
d.push(new Fb(r||""));
try{
g=n.parent}
catch(G){
g=null}
}
while(g&&n!==g);
r=0;
for(var u=d.length-1;
r<=u;
++r)d[r].depth=u-r;
n=D;
if(n.location&&n.location.ancestorOrigins&&n.location.ancestorOrigins.length===d.length-1)for(u=1;
u<d.length;
++u){
var y=d[u];
y.url||(y.url=n.location.ancestorOrigins[u-1]||"",
y.g=!0)}
m=d}
var x=m;
var ya=new Fb(D.location.href,
!1);
m=null;
var za=x.length-1;
for(n=za;
n>=0;
--n){
var C=x[n];
!m&&Db.test(C.url)&&(m= 
C);
if(C.url&&!C.g){
ya=C;
break}
}
C=null;
var lc=x.length&&x[za].url;
ya.depth!==0&&lc&&(C=x[za]);
h=new Eb(ya,
C);
if(h.h){
var mc=h.h.url||"";
e.g.push(4);
e.h[4]=S("top",
mc)}
var Aa={
url:h.g.url||""}
;
if(h.g.url){
var Ba=h.g.url.match(Rb),
jb=Ba[1],
kb=Ba[3],
lb=Ba[4];
x="";
jb&&(x+=jb+":");
kb&&(x+="//",
x+=kb,
lb&&(x+=":"+lb));
var mb=x}
else mb="";
Aa=[Aa,
{
url:mb}
];
e.g.push(5);
e.h[5]=Aa;
Wb(this.j,
f,
e,
this.i,
c)}
catch(G){
try{
var nb,
ob;
Wb(this.j,
f,
{
context:"ecmserr",
rctx:a,
msg:Cb(G),
url:(ob=(nb=h)==null?void 0:nb.g.url)!= 
null?ob:""}
,
this.i,
c)}
catch(Ac){
}
}
return!0}
;
function Xb(){
this.domain="pagead2.googlesyndication.com";
this.path="/pagead/gen_204?id=";
this.g=Math.random()}
function Yb(){
var a=T,
b=window.google_srt;
b>=0&&b<=1&&(a.g=b)}
function Wb(a,
b,
c,
d,
f){
if(((d===void 0?0:d)?a.g:Math.random())<(f||.01))try{
if(c instanceof Mb)var h=c;
else h=new Mb,
rb(c,
function(g,
k){
var m=h,
n=m.j++;
g=S(k,
g);
m.g.push(n);
m.h[n]=g}
);
var e=Pb(h,
a.domain,
a.path+b+"&");
e&&xb(e)}
catch(g){
}
}
;
var T,
U,
Tb=new Kb;
function Zb(){
if(!window.google_measure_js_timing){
var a=Tb;
a.g=!1;
a.h!==a.i.google_js_reporting_queue&&(R()&&Ga(a.h,
Lb),
a.h.length=0)}
}
(function(a){
T=a!=null?a:new Xb;
typeof window.google_srt!=="number"&&(window.google_srt=Math.random());
Yb();
U=new Sb;
U.h=function(b){
var c=yb;
c!==0&&(b.jc=String(c),
b.shv=zb(c))}
;
U.i=!0;
window.document.readyState==="complete"?Zb():Tb.g&&ub(window,
"load",
function(){
Zb()}
)}
)();
function $b(a){
this.g=ib(a,
void 0,
void 0,
2048)}
ja($b,
N);
var ac=function(a){
return function(b){
if(b==null||b=="")b=new a;
else{
b=JSON.parse(b);
if(!Array.isArray(b))throw Error("dnarr");
H||I in b||Oa(b,
Na);
b[I]|=32;
b=new a(b)}
return b}
}
($b);
function bc(a,
b){
function c(h){
try{
var e=JSON.parse(h.data)}
catch(g){
return}
!e||e.googMsgType!=="fullscreen"||d&&/[:|%3A]javascript\(/i.test(h.data)&&!d(e,
h)||b(e,
h)}
var d=d===void 0?null:d;
ub(a,
"message",
c);
var f=!1;
return function(){
var h=!1;
f||(f=!0,
typeof a.removeEventListener==="function"?(a.removeEventListener("message",
c,
!1),
h=!0):h=!1);
return h}
}
function V(a,
b){
b.googMsgType="fullscreen";
a.postMessage(JSON.stringify(b),
"*")}
;
function cc(a,
b,
c,
d){
a={
status:a}
;
a.dismissSource=b;
c!=null&&(a.payload=c);
return d!=null?{
eventType:"adClosed",
result:a,
closeAfterError:d}
:{
eventType:"adClosed",
result:a}
}
function dc(a,
b,
c,
d){
return bc(a,
Vb(d,
952,
function(f,
h){
if(h.source===b){
if(!("eventType"in f))throw Error("bad message "+JSON.stringify(f));
delete f.googMsgType;
c(f)}
}
))}
function ec(a,
b){
V(a,
b)}
;
var fc={
ja:0,
ka:4,
fa:1,
ia:2,
da:3,
Z:5,
W:6,
ha:7,
ga:8,
U:9,
ca:10,
V:11,
ea:12,
aa:13,
ba:14,
X:15,
Y:16,
S:17,
T:18}
;
function W(){
var a=this;
this.promise=new Promise(function(b,
c){
a.resolve=b;
a.reject=c}
)}
;
function hc(){
var a=new W;
return{
promise:a.promise,
resolve:a.resolve}
}
;
function ic(a){
var b=b===void 0?function(){
}
:b;
a.google_llp||(a.google_llp={
}
);
a=a.google_llp;
var c=a[10];
if(c)return c;
c=hc();
a[10]=c;
b();
return c}
;
function X(){
this.j=this.j;
this.g=this.g}
X.prototype.j=!1;
X.prototype.dispose=function(){
if(!this.j&&(this.j=!0,
this.g))for(;
this.g.length;
)this.g.shift()()}
;
X.prototype[Symbol.dispose]=function(){
this.dispose()}
;
function jc(a,
b){
a.j?b():(a.g||(a.g=[]),
a.g.push(b))}
;
function kc(a,
b,
c,
d){
X.call(this);
this.config=a;
this.i=b;
this.o=c;
this.K=d;
this.G=new W;
this.F=new W;
this.I=new W;
this.C=this.A=this.l=this.m=!1;
this.v=void 0;
this.D=[];
this.B=[];
this.state=1;
this.h=b.parent;
this.u=M(a,
1)===2}
ja(kc,
X);
l=kc.prototype;
l.init=function(){
if(this.u)nc(this);
else throw Error("Can't handle environment "+M(this.config,
1));
}
;
 
l.delayAdReadyEvent=function(a){
if(this.u)(K(this.config,
8)?this.state===2||this.state===3||this.state===4||this.state===5:this.C)&&Y(this,
7),
this.B.push(a);
else throw Error("not implemented");
}
;
l.waitForOnShow=function(){
var a=this;
return ta(function(b){
a.u&&!a.m&&Y(a,
2);
return b.return(a.G.promise)}
)}
;
l.enableCustomCloseButton=function(){
this.m=!0}
;
l.disableCustomCloseButton=function(){
this.m=!1}
;
 
l.closeAd=function(a){
(K(this.config,
8)?this.state===3||this.state===4:this.l)||Y(this,
3);
var b=1;
M(this.config,
3)===2&&(b=(K(this.config,
8)?this.state===4:this.A)?2:3);
K(this.config,
9)?V(this.h,
cc(b,
a,
this.v,
!0)):V(this.h,
cc(b,
a,
this.v));
Z(this,
[3,
4,
5],
5)}
;
l.grantReward=function(a){
M(this.config,
3)!==2&&Y(this,
4);
(K(this.config,
8)?this.state===3||this.state===4:this.l)||Y(this,
5);
(K(this.config,
8)?this.state===4:this.A)&&Y(this,
6);
this.A=!0;
Z(this,
[3],
4);
this.v=a;
this.F.resolve()}
;
 
l.waitForGrantReward=function(){
var a=this;
return ta(function(b){
return b.return(a.F.promise)}
)}
;
l.listenToBackButton=function(a){
this.D.push(a)}
;
l.notifyError=function(a){
oc(this,
"ntf_err",
{
error:a}
,
.25);
V(this.h,
{
eventType:"adError"}
)}
;
 
function nc(a){
var b=dc(a.i,
a.h,
function(c){
switch(c.eventType){
case "visible":pc(a);
break;
case "backButton":var d=w(a.D);
for(c=d.next();
!c.done;
c=d.next())Ub(a.o,
1003,
c.value);
break;
case "triggerType":c=(d=c.payload)==null?void 0:d.triggerType,
typeof c==="number"&&Object.values(fc).includes(c)&&a.I.resolve(c)}
}
,
a.o);
jc(a,
b);
qc(a);
rc(a)}
 
function rc(a){
var b,
c,
d;
ta(function(f){
switch(f.g){
case 1:c=sc(a);
d=M(a.config,
5);
switch(d){
case 0:throw Error("adReadyTrigger is not set");
case 1:b=Promise.resolve();
break;
case 2:b=vb(c?Qa(c.contentDocument):a.i.document);
break;
case 3:b=wb(c?Qa(c.contentWindow):a.i);
break;
default:throw Error("unexpected value "+d+"!");
}
f.F(2);
return f.v(b.then(function(){
return Promise.all(a.B)}
),
4);
case 4:f.D(3);
break;
case 2:return f.B(),
a.notifyError("rejected adReadyDelay"),
f.return();
case 3:ec(a.h,
{
eventType:"adReady",
slotType:M(a.config,
3),
qem:L(a.config,
7)}
),
a.C=!0,
Z(a,
[1],
2),
f.C()}
}
)}
l.getInterstitialTriggerType=function(){
return this.I.promise}
;
function pc(a){
a.l=!0;
Z(a,
[2],
3);
a.G.resolve()}
function Y(a,
b){
var c;
oc(a,
"usg_err",
{
error:b,
stack:(c=Error().stack)!=null?c:""}
,
.25);
throw Error("FullscreenApi usage error: '"+b+"'. See ApiError in fullscreen/proto/enums.proto for details");
}
 
function oc(a,
b,
c,
d){
d=d===void 0?.01:d;
c.type=b;
c.version=zb(105);
c.slot=M(a.config,
3);
c.freq=d;
c.qem=L(a.config,
7);
Wb(a.K,
"fullscreen_1",
c,
!1,
d)}
function Z(a,
b,
c){
b.includes(a.state)?a.state=c:(oc(a,
"st_err",
{
old_state:a.state,
new_state:c}
),
K(a.config,
8)&&(a.state=6,
V(a.h,
{
eventType:"adError"}
)))}
 
function qc(a){
var b=a.i;
if(b.IntersectionObserver){
var c=new b.IntersectionObserver(Vb(a.o,
954,
function(d,
f){
d=w(d);
for(var h=d.next();
!h.done;
h=d.next())h.value.intersectionRatio<=0||(pc(a),
f.disconnect())}
),
{
threshold:.1}
);
c.observe(b.document.documentElement);
jc(a,
function(){
c.disconnect()}
)}
}
function sc(a){
var b=L(a.config,
2);
return b===""?null:a.i.document.getElementById(b)}
 
function tc(a,
b,
c){
ic(a).resolve(b);
c=L(c,
2);
if(c!==""){
var d=a.document.getElementById(c);
if(d==null)throw Error("no creative iframe for id "+c);
a=function(){
ic(d.contentWindow).resolve(b)}
;
d.contentWindow==null?d.addEventListener("load",
a):a()}
}
;
var uc;
uc=Vb(U,
953,
function(a){
var b=window,
c=U,
d=T;
a=ac(a.config);
c=new kc(a,
b,
c,
d);
K(a,
4)||c.init();
tc(b,
K(a,
4)?null:c,
a)}
);
yb=105;
var vc=Ab(105);
if(vc==null)throw Error("JSC not found 105");
for(var wc={
}
,
xc=vc.attributes,
yc=xc.length-1;
yc>=0;
yc--){
var zc=xc[yc].name;
zc.indexOf("data-jcp-")===0&&(wc[zc.substring(9)]=xc[yc].value)}
uc(wc);
}
).call(this);

