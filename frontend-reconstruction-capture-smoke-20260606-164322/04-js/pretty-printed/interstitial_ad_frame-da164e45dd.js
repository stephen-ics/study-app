(function(){
var n,
aa=typeof Object.create=="function"?Object.create:function(a){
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
var w=ba(this);
function x(a,
b){
if(b)a:{
var c=w;
a=a.split(".");
for(var d=0;
d<a.length-1;
d++){
var g=a[d];
if(!(g in c))break a;
c=c[g]}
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
var ca;
 
if(typeof Object.setPrototypeOf=="function")ca=Object.setPrototypeOf;
else{
var da;
a:{
var ea={
a:!0}
,
fa={
}
;
try{
fa.__proto__=ea;
da=fa.a;
break a}
catch(a){
}
da=!1}
ca=da?function(a,
b){
a.__proto__=b;
if(a.__proto__!==b)throw new TypeError(a+" is not extensible");
return a}
:null}
var ha=ca;
 
function ia(a,
b){
a.prototype=aa(b.prototype);
a.prototype.constructor=a;
if(ha)ha(a,
b);
else for(var c in b)if(c!="prototype")if(Object.defineProperties){
var d=Object.getOwnPropertyDescriptor(b,
c);
d&&Object.defineProperty(a,
c,
d)}
else a[c]=b[c];
a.fa=b.prototype}
function ja(a){
var b=0;
return function(){
return b<a.length?{
done:!1,
value:a[b++]}
:{
done:!0}
}
}
 
function y(a){
var b=typeof Symbol!="undefined"&&Symbol.iterator&&a[Symbol.iterator];
if(b)return b.call(a);
if(typeof a.length=="number")return{
next:ja(a)}
;
throw Error(String(a)+" is not an iterable or ArrayLike");
}
function ka(a){
if(!(a instanceof Object))throw new TypeError("Iterator result "+a+" is not an object");
}
function z(){
this.u=!1;
this.l=null;
this.o=void 0;
this.g=1;
this.j=this.m=0;
this.D=this.i=null}
function la(a){
if(a.u)throw new TypeError("Generator is already running");
a.u=!0}
 
z.prototype.B=function(a){
this.o=a}
;
function ma(a,
b){
a.i={
W:b,
Z:!0}
;
a.g=a.m||a.j}
z.prototype.getNextAddressJsc=function(){
return this.g}
;
z.prototype.getYieldResultJsc=function(){
return this.o}
;
z.prototype.return=function(a){
this.i={
return:a}
;
this.g=this.j}
;
z.prototype["return"]=z.prototype.return;
z.prototype.M=function(a){
this.i={
J:a}
;
this.g=this.j}
;
z.prototype.jumpThroughFinallyBlocks=z.prototype.M;
z.prototype.A=function(a,
b){
this.g=b;
return{
value:a}
}
;
z.prototype.yield=z.prototype.A;
 
z.prototype.P=function(a,
b){
a=y(a);
var c=a.next();
ka(c);
if(c.done)this.o=c.value,
this.g=b;
else return this.l=a,
this.A(c.value,
b)}
;
z.prototype.yieldAll=z.prototype.P;
z.prototype.J=function(a){
this.g=a}
;
z.prototype.jumpTo=z.prototype.J;
z.prototype.v=function(){
this.g=0}
;
z.prototype.jumpToEnd=z.prototype.v;
z.prototype.G=function(a,
b){
this.m=a;
b!=void 0&&(this.j=b)}
;
z.prototype.setCatchFinallyBlocks=z.prototype.G;
z.prototype.O=function(a){
this.m=0;
this.j=a||0}
;
z.prototype.setFinallyBlock=z.prototype.O;
 
z.prototype.F=function(a,
b){
this.g=a;
this.m=b||0}
;
z.prototype.leaveTryBlock=z.prototype.F;
z.prototype.C=function(a){
this.m=a||0;
a=this.i.W;
this.i=null;
return a}
;
z.prototype.enterCatchBlock=z.prototype.C;
z.prototype.I=function(a,
b,
c){
c?this.D[c]=this.i:this.D=[this.i];
this.m=a||0;
this.j=b||0}
;
z.prototype.enterFinallyBlock=z.prototype.I;
 
z.prototype.N=function(a,
b){
b=this.D.splice(b||0)[0];
(b=this.i=this.i||b)?b.Z?this.g=this.m||this.j:b.J!=void 0&&this.j<b.J?(this.g=b.J,
this.i=null):this.g=this.j:this.g=a}
;
z.prototype.leaveFinallyBlock=z.prototype.N;
z.prototype.L=function(a){
return new A(a)}
;
z.prototype.forIn=z.prototype.L;
function A(a){
this.j=a;
this.g=[];
for(var b in a)this.g.push(b);
this.g.reverse()}
A.prototype.i=function(){
for(;
this.g.length>0;
){
var a=this.g.pop();
if(a in this.j)return a}
return null}
;
A.prototype.getNext=A.prototype.i;
 
function na(a){
this.g=new z;
this.i=a}
function oa(a,
b){
la(a.g);
var c=a.g.l;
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
var g=b.call(a.g.l,
c);
ka(g);
if(!g.done)return a.g.u=!1,
g;
var k=g.value}
catch(f){
return a.g.l=null,
ma(a.g,
f),
B(a)}
a.g.l=null;
d.call(a.g,
k);
return B(a)}
 
function B(a){
for(;
a.g.g;
)try{
var b=a.i(a.g);
if(b)return a.g.u=!1,
{
value:b.value,
done:!1}
}
catch(c){
a.g.o=void 0,
ma(a.g,
c)}
a.g.u=!1;
if(a.g.i){
b=a.g.i;
a.g.i=null;
if(b.Z)throw b.W;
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
la(a.g);
a.g.l?b=qa(a,
a.g.l.next,
b,
a.g.B):(a.g.B(b),
b=B(a));
return b}
;
this.throw=function(b){
la(a.g);
a.g.l?b=qa(a,
a.g.l["throw"],
b,
a.g.B):(ma(a.g,
b),
b=B(a));
return b}
;
this.return=function(b){
return oa(a,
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
g){
function k(f){
f.done?d(f.value):Promise.resolve(f.value).then(b,
c).then(k,
g)}
k(a.next())}
)}
 
function ta(a){
return sa(new ra(new na(a)))}
function ua(){
for(var a=Number(this),
b=[],
c=a;
c<arguments.length;
c++)b[c-a]=arguments[c];
return b}
x("Symbol",
function(a){
function b(k){
if(this instanceof b)throw new TypeError("Symbol is not a constructor");
return new c(d+(k||"")+"_"+g++,
k)}
function c(k,
f){
this.g=k;
t(this,
"description",
{
configurable:!0,
writable:!0,
value:f}
)}
if(a)return a;
c.prototype.toString=function(){
return this.g}
;
var d="jscomp_symbol_"+(Math.random()*1E9>>>0)+"_",
g=0;
return b}
);
 
x("Symbol.iterator",
function(a){
if(a)return a;
a=Symbol("Symbol.iterator");
t(Array.prototype,
a,
{
configurable:!0,
writable:!0,
value:function(){
return va(ja(this))}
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
 
x("Promise",
function(a){
function b(f){
this.i=0;
this.j=void 0;
this.g=[];
this.u=!1;
var e=this.l();
try{
f(e.resolve,
e.reject)}
catch(h){
e.reject(h)}
}
function c(){
this.g=null}
function d(f){
return f instanceof b?f:new b(function(e){
e(f)}
)}
if(a)return a;
c.prototype.i=function(f){
if(this.g==null){
this.g=[];
var e=this;
this.j(function(){
e.m()}
)}
this.g.push(f)}
;
var g=w.setTimeout;
c.prototype.j=function(f){
g(f,
0)}
;
c.prototype.m=function(){
for(;
this.g&&this.g.length;
){
var f=this.g;
this.g=[];
for(var e=0;
e<f.length;
++e){
var h= 
f[e];
f[e]=null;
try{
h()}
catch(l){
this.l(l)}
}
}
this.g=null}
;
c.prototype.l=function(f){
this.j(function(){
throw f;
}
)}
;
b.prototype.l=function(){
function f(l){
return function(m){
h||(h=!0,
l.call(e,
m))}
}
var e=this,
h=!1;
return{
resolve:f(this.D),
reject:f(this.m)}
}
;
b.prototype.D=function(f){
if(f===this)this.m(new TypeError("A Promise cannot resolve to itself"));
else if(f instanceof b)this.G(f);
else{
a:switch(typeof f){
case "object":var e=f!=null;
break a;
case "function":e=!0;
break a;
default:e=!1}
e?this.C(f):this.o(f)}
}
;
 
b.prototype.C=function(f){
var e=void 0;
try{
e=f.then}
catch(h){
this.m(h);
return}
typeof e=="function"?this.I(e,
f):this.o(f)}
;
b.prototype.m=function(f){
this.v(2,
f)}
;
b.prototype.o=function(f){
this.v(1,
f)}
;
b.prototype.v=function(f,
e){
if(this.i!=0)throw Error("Cannot settle("+f+",
"+e+"): Promise already settled in state"+this.i);
this.i=f;
this.j=e;
this.i===2&&this.F();
this.A()}
;
b.prototype.F=function(){
var f=this;
g(function(){
if(f.B()){
var e=w.console;
typeof e!=="undefined"&&e.error(f.j)}
}
,
1)}
;
b.prototype.B= 
function(){
if(this.u)return!1;
var f=w.CustomEvent,
e=w.Event,
h=w.dispatchEvent;
if(typeof h==="undefined")return!0;
typeof f==="function"?f=new f("unhandledrejection",
{
cancelable:!0}
):typeof e==="function"?f=new e("unhandledrejection",
{
cancelable:!0}
):(f=w.document.createEvent("CustomEvent"),
f.initCustomEvent("unhandledrejection",
!1,
!0,
f));
f.promise=this;
f.reason=this.j;
return h(f)}
;
b.prototype.A=function(){
if(this.g!=null){
for(var f=0;
f<this.g.length;
++f)k.i(this.g[f]);
this.g=null}
}
;
var k=new c;
b.prototype.G= 
function(f){
var e=this.l();
f.T(e.resolve,
e.reject)}
;
b.prototype.I=function(f,
e){
var h=this.l();
try{
f.call(e,
h.resolve,
h.reject)}
catch(l){
h.reject(l)}
}
;
b.prototype.then=function(f,
e){
function h(q,
u){
return typeof q=="function"?function(v){
try{
l(q(v))}
catch(p){
m(p)}
}
:u}
var l,
m,
r=new b(function(q,
u){
l=q;
m=u}
);
this.T(h(f,
l),
h(e,
m));
return r}
;
b.prototype.catch=function(f){
return this.then(void 0,
f)}
;
b.prototype.T=function(f,
e){
function h(){
switch(l.i){
case 1:f(l.j);
break;
case 2:e(l.j);
break;
default:throw Error("Unexpected state: "+ 
l.i);
}
}
var l=this;
this.g==null?k.i(h):this.g.push(h);
this.u=!0}
;
b.resolve=d;
b.reject=function(f){
return new b(function(e,
h){
h(f)}
)}
;
b.race=function(f){
return new b(function(e,
h){
for(var l=y(f),
m=l.next();
!m.done;
m=l.next())d(m.value).T(e,
h)}
)}
;
b.all=function(f){
var e=y(f),
h=e.next();
return h.done?d([]):new b(function(l,
m){
function r(v){
return function(p){
q[v]=p;
u--;
u==0&&l(q)}
}
var q=[],
u=0;
do q.push(void 0),
u++,
d(h.value).T(r(q.length-1),
m),
h=e.next();
while(!h.done)}
)}
;
return b}
);
 
function C(a,
b){
return Object.prototype.hasOwnProperty.call(a,
b)}
x("Symbol.dispose",
function(a){
return a?a:Symbol("Symbol.dispose")}
);
 
x("WeakMap",
function(a){
function b(h){
this.g=(e+=Math.random()+1).toString();
if(h){
h=y(h);
for(var l;
!(l=h.next()).done;
)l=l.value,
this.set(l[0],
l[1])}
}
function c(){
}
function d(h){
var l=typeof h;
return l==="object"&&h!==null||l==="function"}
function g(h){
if(!C(h,
f)){
var l=new c;
t(h,
f,
{
value:l}
)}
}
function k(h){
var l=Object[h];
l&&(Object[h]=function(m){
if(m instanceof c)return m;
Object.isExtensible(m)&&g(m);
return l(m)}
)}
if(function(){
if(!a||!Object.seal)return!1;
try{
var h=Object.seal({
}
),
l=Object.seal({
}
),
m=new a([[h,
2],
[l,
3]]);
if(m.get(h)!=2||m.get(l)!=3)return!1;
m.delete(h);
m.set(l,
4);
return!m.has(h)&&m.get(l)==4}
catch(r){
return!1}
}
())return a;
var f="$jscomp_hidden_"+Math.random();
k("freeze");
k("preventExtensions");
k("seal");
var e=0;
b.prototype.set=function(h,
l){
if(!d(h))throw Error("Invalid WeakMap key");
g(h);
if(!C(h,
f))throw Error("WeakMap key fail: "+h);
h[f][this.g]=l;
return this}
;
b.prototype.get=function(h){
return d(h)&&C(h,
f)?h[f][this.g]:void 0}
;
b.prototype.has=function(h){
return d(h)&&C(h,
f)&&C(h[f],
this.g)}
;
b.prototype.delete=function(h){
return d(h)&&C(h,
f)&&C(h[f],
this.g)?delete h[f][this.g]:!1}
;
return b}
);
 
x("Map",
function(a){
function b(){
var e={
}
;
return e.H=e.next=e.head=e}
function c(e,
h){
var l=e[1];
return va(function(){
if(l){
for(;
l.head!=e[1];
)l=l.H;
for(;
l.next!=l.head;
)return l=l.next,
{
done:!1,
value:h(l)}
;
l=null}
return{
done:!0,
value:void 0}
}
)}
function d(e,
h){
var l=h&&typeof h;
l=="object"||l=="function"?k.has(h)?l=k.get(h):(l=""+ ++f,
k.set(h,
l)):l="p_"+h;
var m=e[0][l];
if(m&&C(e[0],
l))for(e=0;
e<m.length;
e++){
var r=m[e];
if(h!==h&&r.key!==r.key||h===r.key)return{
id:l,
list:m,
index:e,
entry:r}
}
return{
id:l,
list:m,
index:-1,
entry:void 0}
}
function g(e){
this[0]={
}
;
this[1]=b();
this.size=0;
if(e){
e=y(e);
for(var h;
!(h=e.next()).done;
)h=h.value,
this.set(h[0],
h[1])}
}
if(function(){
if(!a||typeof a!="function"||!a.prototype.entries||typeof Object.seal!="function")return!1;
try{
var e=Object.seal({
x:4}
),
h=new a(y([[e,
"s"]]));
if(h.get(e)!="s"||h.size!=1||h.get({
x:4}
)||h.set({
x:4}
,
"t")!=h||h.size!=2)return!1;
var l=h.entries(),
m=l.next();
if(m.done||m.value[0]!=e||m.value[1]!="s")return!1;
m=l.next();
return m.done||m.value[0].x!= 
4||m.value[1]!="t"||!l.next().done?!1:!0}
catch(r){
return!1}
}
())return a;
var k=new WeakMap;
g.prototype.set=function(e,
h){
e=e===0?0:e;
var l=d(this,
e);
l.list||(l.list=this[0][l.id]=[]);
l.entry?l.entry.value=h:(l.entry={
next:this[1],
H:this[1].H,
head:this[1],
key:e,
value:h}
,
l.list.push(l.entry),
this[1].H.next=l.entry,
this[1].H=l.entry,
this.size++);
return this}
;
g.prototype.delete=function(e){
e=d(this,
e);
return e.entry&&e.list?(e.list.splice(e.index,
1),
e.list.length||delete this[0][e.id],
e.entry.H.next=e.entry.next,
e.entry.next.H=e.entry.H,
e.entry.head=null,
this.size--,
!0):!1}
;
g.prototype.clear=function(){
this[0]={
}
;
this[1]=this[1].H=b();
this.size=0}
;
g.prototype.has=function(e){
return!!d(this,
e).entry}
;
g.prototype.get=function(e){
return(e=d(this,
e).entry)&&e.value}
;
g.prototype.entries=function(){
return c(this,
function(e){
return[e.key,
e.value]}
)}
;
g.prototype.keys=function(){
return c(this,
function(e){
return e.key}
)}
;
g.prototype.values=function(){
return c(this,
function(e){
return e.value}
)}
;
g.prototype.forEach= 
function(e,
h){
for(var l=this.entries(),
m;
!(m=l.next()).done;
)m=m.value,
e.call(h,
m[1],
m[0],
this)}
;
g.prototype[Symbol.iterator]=g.prototype.entries;
var f=0;
return g}
);
 
x("Set",
function(a){
function b(c){
this.g=new Map;
if(c){
c=y(c);
for(var d;
!(d=c.next()).done;
)this.add(d.value)}
this.size=this.g.size}
if(function(){
if(!a||typeof a!="function"||!a.prototype.entries||typeof Object.seal!="function")return!1;
try{
var c=Object.seal({
x:4}
),
d=new a(y([c]));
if(!d.has(c)||d.size!=1||d.add(c)!=d||d.size!=1||d.add({
x:4}
)!=d||d.size!=2)return!1;
var g=d.entries(),
k=g.next();
if(k.done||k.value[0]!=c||k.value[1]!=c)return!1;
k=g.next();
return k.done||k.value[0]==c||k.value[0].x!=4|| 
k.value[1]!=k.value[0]?!1:g.next().done}
catch(f){
return!1}
}
())return a;
b.prototype.add=function(c){
c=c===0?0:c;
this.g.set(c,
c);
this.size=this.g.size;
return this}
;
b.prototype.delete=function(c){
c=this.g.delete(c);
this.size=this.g.size;
return c}
;
b.prototype.clear=function(){
this.g.clear();
this.size=0}
;
b.prototype.has=function(c){
return this.g.has(c)}
;
b.prototype.entries=function(){
return this.g.entries()}
;
b.prototype.values=function(){
return this.g.values()}
;
b.prototype.keys=b.prototype.values;
b.prototype[Symbol.iterator]= 
b.prototype.values;
b.prototype.forEach=function(c,
d){
var g=this;
this.g.forEach(function(k){
return c.call(d,
k,
k,
g)}
)}
;
return b}
);
x("Object.values",
function(a){
return a?a:function(b){
var c=[],
d;
for(d in b)C(b,
d)&&c.push(b[d]);
return c}
}
);
x("Object.is",
function(a){
return a?a:function(b,
c){
return b===c?b!==0||1/b===1/c:b!==b&&c!==c}
}
);
x("Number.isFinite",
function(a){
return a?a:function(b){
return typeof b!=="number"?!1:!isNaN(b)&&b!==Infinity&&b!==-Infinity}
}
);
x("Number.MAX_SAFE_INTEGER",
function(){
return [REDACTED]}
);
 
x("Number.MIN_SAFE_INTEGER",
function(){
return-[REDACTED]}
);
x("Number.isInteger",
function(a){
return a?a:function(b){
return Number.isFinite(b)?b===Math.floor(b):!1}
}
);
x("Number.isSafeInteger",
function(a){
return a?a:function(b){
return Number.isInteger(b)&&Math.abs(b)<=Number.MAX_SAFE_INTEGER}
}
);
 
function wa(a,
b){
a instanceof String&&(a+="");
var c=0,
d=!1,
g={
next:function(){
if(!d&&c<a.length){
var k=c++;
return{
value:b(k,
a[k]),
done:!1}
}
d=!0;
return{
done:!0,
value:void 0}
}
}
;
g[Symbol.iterator]=function(){
return g}
;
return g}
x("Math.trunc",
function(a){
return a?a:function(b){
b=Number(b);
if(isNaN(b)||b===Infinity||b===-Infinity||b===0)return b;
var c=Math.floor(Math.abs(b));
return b<0?-c:c}
}
);
x("Number.isNaN",
function(a){
return a?a:function(b){
return typeof b==="number"&&isNaN(b)}
}
);
 
x("Array.prototype.values",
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
function xa(a,
b,
c){
return a.call.apply(a.bind,
arguments)}
function ya(a,
b,
c){
if(!a)throw Error();
if(arguments.length>2){
var d=Array.prototype.slice.call(arguments,
2);
return function(){
var g=Array.prototype.slice.call(arguments);
Array.prototype.unshift.apply(g,
d);
return a.apply(b,
g)}
}
return function(){
return a.apply(b,
arguments)}
}
function za(a,
b,
c){
za=Function.prototype.bind&&Function.prototype.bind.toString().indexOf("native code")!=-1?xa:ya;
return za.apply(null,
arguments)}
;
var Aa=Array.prototype.indexOf?function(a,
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
Ba=Array.prototype.forEach?function(a,
b){
Array.prototype.forEach.call(a,
b,
void 0)}
:function(a,
b){
for(var c=a.length,
d=typeof a==="string"?a.split(""):a,
g=0;
g<c;
g++)g in d&&b.call(void 0,
d[g],
g,
a)}
;
function Ca(a){
D.setTimeout(function(){
throw a;
}
,
0)}
;
var Da,
Ea;
a:{
for(var Fa=["CLOSURE_FLAGS"],
Ga=D,
Ha=0;
Ha<Fa.length;
Ha++)if(Ga=Ga[Fa[Ha]],
Ga==null){
Ea=null;
break a}
Ea=Ga}
var Ia=Ea&&Ea[748402147];
Da=Ia!=null?Ia:!0;
function Ja(a){
Ja[" "](a);
return a}
Ja[" "]=function(){
}
;
var Ka=void 0;
function La(){
return typeof BigInt==="function"}
;
var Ma=typeof Symbol==="function"&&typeof Symbol()==="symbol";
function Na(a,
b,
c){
return typeof Symbol==="function"&&typeof Symbol()==="symbol"?(c===void 0?0:c)&&Symbol.for&&a?Symbol.for(a):a!=null?Symbol(a):Symbol():b}
var Oa=Na("jas",
void 0,
!0),
Pa=Na(void 0,
"0actk"),
Qa=Na("m_m",
"ea",
!0);
var Ra={
ca:{
value:0,
configurable:!0,
writable:!0,
enumerable:!1}
}
,
Ua=Object.defineProperties,
E=Ma?Oa:"ca";
var Va={
}
;
function F(a){
a.da=!0;
return a}
;
var Wa=F(function(a){
return typeof a==="number"}
),
Xa=F(function(a){
return typeof a==="string"}
),
Ya=F(function(a){
return typeof a==="boolean"}
),
Za=F(function(a){
return typeof a==="function"}
);
var $a=typeof D.BigInt==="function"&&typeof D.BigInt(0)==="bigint";
function G(a){
var b=a;
if(Xa(b)){
if(!/^\s*(?:-?[1-9]\d*|0)?\s*$/.test(b))throw Error(String(b));
}
else if(Wa(b)&&!Number.isSafeInteger(b))throw Error(String(b));
return $a?BigInt(a):a=Ya(a)?a?"1":"0":Xa(a)?a.trim()||"0":String(a)}
var fb=F(function(a){
return $a?a>=ab&&a<=bb:a[0]==="-"?cb(a,
db):cb(a,
eb)}
),
db=Number.MIN_SAFE_INTEGER.toString(),
ab=$a?BigInt(Number.MIN_SAFE_INTEGER):void 0,
eb=Number.MAX_SAFE_INTEGER.toString(),
bb=$a?BigInt(Number.MAX_SAFE_INTEGER):void 0;
 
function cb(a,
b){
if(a.length>b.length)return!1;
if(a.length<b.length||a===b)return!0;
for(var c=0;
c<a.length;
c++){
var d=a[c],
g=b[c];
if(d>g)return!1;
if(d<g)return!0}
}
;
var I=0,
J=0;
function gb(a){
var b=a>>>0;
I=b;
J=(a-b)/[REDACTED]>>>0}
function hb(a){
if(a<0){
gb(-a);
var b=y(ib(I,
J));
a=b.next().value;
b=b.next().value;
I=a>>>0;
J=b>>>0}
else gb(a)}
function jb(a,
b){
b>>>=0;
a>>>=0;
if(b<=2097151)var c=""+([REDACTED]*b+a);
else La()?c=""+(BigInt(b)<<BigInt(32)|BigInt(a)):(c=(a>>>24|b<<8)&16777215,
b=b>>16&65535,
a=(a&16777215)+c*6777216+b*6710656,
c+=b*8147497,
b*=2,
a>=1E7&&(c+=a/1E7>>>0,
a%=1E7),
c>=1E7&&(b+=c/1E7>>>0,
c%=1E7),
c=b+kb(c)+kb(a));
return c}
 
function kb(a){
a=String(a);
return"0000000".slice(a.length)+a}
function lb(){
var a=I,
b=J;
b&[REDACTED]?La()?a=""+(BigInt(b|0)<<BigInt(32)|BigInt(a>>>0)):(b=y(ib(a,
b)),
a=b.next().value,
b=b.next().value,
a="-"+jb(a,
b)):a=jb(a,
b);
return a}
function ib(a,
b){
b=~b;
a?a=~a+1:b+=1;
return[a,
b]}
;
var mb=typeof BigInt==="function"?BigInt.asIntN:void 0,
nb=Number.isSafeInteger,
ob=Number.isFinite,
pb=Math.trunc;
function qb(a){
if(a==null||typeof a==="number")return a;
if(a==="NaN"||a==="Infinity"||a==="-Infinity")return Number(a)}
var rb=/^-?([1-9][0-9]*|0)(\.[0-9]+)?$/;
function sb(a){
switch(typeof a){
case "bigint":return!0;
case "number":return ob(a);
case "string":return rb.test(a);
default:return!1}
}
 
function tb(a){
if(a==null)return a;
if(typeof a==="string"&&a)a=+a;
else if(typeof a!=="number")return;
return ob(a)?a|0:void 0}
 
function ub(a){
var b=typeof a;
if(a==null)return a;
if(b==="bigint")return G(mb(64,
a));
if(sb(a)){
if(b==="string")if(b=pb(Number(a)),
nb(b))a=G(b);
else if(b=a.indexOf("."),
b!==-1&&(a=a.substring(0,
b)),
La())a=G(mb(64,
BigInt(a)));
else{
b=a.length;
if(!(a[0]==="-"?b<20||b===20&&a<="-[REDACTED]":b<19||b===19&&a<="[REDACTED]")){
if(a.length<16)hb(Number(a));
else if(La())a=BigInt(a),
I=Number(a&BigInt[REDACTED]))>>>0,
J=Number(a>>BigInt(32)&BigInt[REDACTED]));
else{
b=+(a[0]==="-");
J=I=0;
for(var c= 
a.length,
d=b,
g=(c-b)%6+b;
g<=c;
d=g,
g+=6)d=Number(a.slice(d,
g)),
J*=1E6,
I=I*1E6+d,
I>=[REDACTED]&&(J+=Math.trunc(I/[REDACTED]),
J>>>=0,
I>>>=0);
b&&(b=y(ib(I,
J)),
a=b.next().value,
b=b.next().value,
I=a,
J=b)}
a=lb()}
a=G(a)}
else if(nb(a)){
a=pb(a);
if(!nb(a)){
hb(a);
b=I;
c=J;
if(a=c&[REDACTED])b=~b+1>>>0,
c=~c>>>0,
b==0&&(c=c+1>>>0);
g=c*[REDACTED]+(b>>>0);
b=Number.isSafeInteger(g)?g:jb(b,
c);
a=typeof b==="number"?a?-b:b:a?"-"+b:b}
a=G(a)}
else a=pb(a),
nb(a)?a=String(a):(hb(a),
a=lb()),
a=G(a);
return a}
}
;
function vb(a){
return a}
;
function wb(a,
b){
var c=xb,
d=g!==void 0;
var g=!!g;
var k=[],
f=a.length,
e=[REDACTED],
h=!1,
l=!!(b&64),
m=l?b&128?0:-1:void 0;
if(!(b&1)){
var r=f&&a[f-1];
r!=null&&typeof r==="object"&&r.constructor===Object?(f--,
e=f):r=void 0;
if(l&&!(b&128)&&!d){
h=!0;
var q;
e=((q=yb)!=null?q:vb)(e-m,
m,
a,
r,
void 0)+m}
}
b=void 0;
for(d=0;
d<f;
d++)if(q=a[d],
q!=null&&(q=c(q,
g))!=null)if(l&&d>=e){
var u=d-m,
v=void 0;
((v=b)!=null?v:b={
}
)[u]=q}
else k[d]=q;
if(r)for(var p in r)a=r[p],
a!=null&&(a=c(a,
g))!=null&&(f=+p,
d=void 0,
l&&!Number.isNaN(f)&& 
(d=f+m)<e?k[d]=a:(f=void 0,
((f=b)!=null?f:b={
}
)[p]=a));
b&&(h?k.push(b):k[e]=b);
return k}
function xb(a){
switch(typeof a){
case "number":return Number.isFinite(a)?a:""+a;
case "bigint":return fb(a)?Number(a):""+a;
case "boolean":return a?1:0;
case "object":if(Array.isArray(a)){
var b=a[E]|0;
return a.length===0&&b&1?void 0:wb(a,
b)}
if(a!=null&&a[Qa]===Va)return zb(a);
return}
return a}
var yb;
function zb(a){
a=a.g;
return wb(a,
a[E]|0)}
;
function Ab(a,
b,
c,
d){
d=d===void 0?0:d;
if(a==null){
var g=32;
c?(a=[c],
g|=128):a=[];
b&&(g=g&-16760833|(b&1023)<<14)}
else{
if(!Array.isArray(a))throw Error("narr");
g=a[E]|0;
if(Da&&1&g)throw Error("rfarr");
2048&g&&!(2&g)&&Bb();
if(g&256)throw Error("farr");
if(g&64){
if((g|d)!==g){
var k=a;
d|=g;
Ma||E in k||Ua(k,
Ra);
k[E]=d}
return a}
if(c&&(g|=128,
c!==a[0]))throw Error("mid");
a:{
c=a;
g|=64;
var f=c.length;
if(f){
var e=f-1,
h=c[e];
if(h!=null&&typeof h==="object"&&h.constructor===Object){
b=g&128?0:-1;
e-=b;
if(e>=1024)throw Error("pvtlmt");
 
for(k in h)f=+k,
f<e&&(c[f+b]=h[k],
delete h[k]);
g=g&-16760833|(e&1023)<<14;
break a}
}
if(b){
k=Math.max(b,
f-(g&128?0:-1));
if(k>1024)throw Error("spvt");
g=g&-16760833|(k&1023)<<14}
}
}
k=a;
d|=g|64;
Ma||E in k||Ua(k,
Ra);
k[E]=d;
return a}
function Bb(){
if(Da)throw Error("carr");
if(Pa!=null){
var a;
var b=(a=Ka)!=null?a:Ka={
}
;
a=b[Pa]||0;
a>=5||(b[Pa]=a+1,
b=Error(),
b.id_115||(b.id_115={
}
),
b.id_115.severity="incident",
Ca(b))}
}
;
var Cb=G(0);
function K(a,
b,
c,
d){
a:if(a=a.g,
b===-1)b=null;
else{
var g=b+(c?0:-1),
k=a.length-1;
if(k<1+(c?0:-1))b=void 0;
else{
if(g>=k){
var f=a[k];
if(f!=null&&typeof f==="object"&&f.constructor===Object){
c=f[b];
var e=!0}
else if(g===k)c=f;
else{
b=void 0;
break a}
}
else c=a[g];
if(d&&c!=null){
d=d(c);
if(d==null){
b=d;
break a}
if(!Object.is(d,
c)){
e?f[b]=d:a[g]=d;
b=d;
break a}
}
b=c}
}
if(b!==null)return b}
 
function L(a,
b){
var c=c===void 0?!1:c;
a=K(a,
b);
a=a==null||typeof a==="boolean"?a:typeof a==="number"?!!a:void 0;
return a!=null?a:c}
function N(a){
var b=b===void 0?0:b;
a=tb(K(a,
12));
return a!=null?a:b}
function Db(a,
b){
var c=c===void 0?Cb:c;
a=K(a,
b,
void 0,
ub);
return a!=null?a:c}
function Eb(a){
var b=b===void 0?0:b;
a=K(a,
13,
void 0,
qb);
return a!=null?a:b}
function O(a,
b){
var c=c===void 0?"":c;
a=K(a,
b);
a=a==null||typeof a==="string"?a:void 0;
return a!=null?a:c}
;
function Lb(a,
b,
c){
this.g=Ab(a,
b,
c,
2048)}
Lb.prototype.toJSON=function(){
var a=zb(this);
return a}
;
Lb.prototype[Qa]=Va;
Lb.prototype.toString=function(){
return this.g.toString()}
;
function Mb(a){
this.g=Ab(a,
void 0,
void 0,
2048)}
ia(Mb,
Lb);
var Nb=function(a){
return function(b){
if(b==null||b=="")b=new a;
else{
b=JSON.parse(b);
if(!Array.isArray(b))throw Error("dnarr");
Ma||E in b||Ua(b,
Ra);
b[E]|=32;
b=new a(b)}
return b}
}
(Mb);
function Ob(a){
return a=a===void 0?window:a}
;
function Pb(a,
b){
if(a)for(var c in a)Object.prototype.hasOwnProperty.call(a,
c)&&b(a[c],
c,
a)}
;
function Qb(a){
a=a===void 0?document:a;
return a.createElement("img")}
;
var Rb=[];
function Sb(){
var a=Rb;
Rb=[];
a=y(a);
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
function Tb(a){
var b=a.nodeType==9?a:a.ownerDocument||a.document;
return b.defaultView&&b.defaultView.getComputedStyle&&(a=b.defaultView.getComputedStyle(a,
null))?a["float"]||a.getPropertyValue("float")||"":""}
;
function P(a,
b,
c){
typeof a.addEventListener==="function"&&a.addEventListener(b,
c,
!1)}
function Q(a,
b,
c){
typeof a.removeEventListener==="function"&&a.removeEventListener(b,
c,
!1)}
function Ub(a,
b){
a.readyState==="complete"||a.readyState==="interactive"?(Rb.push(b),
Rb.length===1&&(window.Promise?Promise.resolve().then(Sb):(a=window.setImmediate,
Za(a)?a(Sb):setTimeout(Sb,
0)))):a.addEventListener("DOMContentLoaded",
b)}
;
function Vb(a,
b,
c){
var d=!1;
d=d===void 0?!1:d;
a.google_image_requests||(a.google_image_requests=[]);
var g=Qb(a.document);
if(c){
var k=function(){
if(c){
var f=a.google_image_requests,
e=Aa(f,
g);
e>=0&&Array.prototype.splice.call(f,
e,
1)}
Q(g,
"load",
k);
Q(g,
"error",
k)}
;
P(g,
"load",
k);
P(g,
"error",
k)}
d&&(g.attributionSrc="");
g.src=b;
a.google_image_requests.push(g)}
;
var Wb=0;
function Xb(a){
return(a=Yb(a))&&a.getAttribute("data-jc-version")||"unknown"}
function Yb(a){
var b=document.currentScript;
return(b=b===void 0?null:b)&&b.getAttribute("data-jc")===String(a)?b:document.querySelector('[data-jc="'+a+'"]')}
;
function Zb(a,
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
function $b(a){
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
catch(g){
b=c;
break a}
b=void 0}
return b}
;
var ac=RegExp("^https?://(\\w|-)+\\.cdn\\.ampproject\\.(net|org)(\\?|/|$)");
function bc(a,
b){
this.g=a;
this.i=b}
function cc(a,
b){
this.url=a;
this.g=!!b;
this.depth=null}
;
var dc=null;
function ec(){
var a=a===void 0?D:a;
return(a=a.performance)&&a.now&&a.timing?Math.floor(a.now()+a.timing.navigationStart):Date.now()}
function fc(){
var a=a===void 0?D:a;
return(a=a.performance)&&a.now?a.now():null}
;
function hc(a,
b){
var c=fc()||ec();
this.label=a;
this.type=b;
this.value=c;
this.duration=0;
this.taskId=this.slotId=void 0;
this.uniqueId=Math.random()}
;
var S=D.performance,
ic=!!(S&&S.mark&&S.measure&&S.clearMarks),
T=function(a){
var b=!1,
c;
return function(){
b||(c=a(),
b=!0);
return c}
}
(function(){
var a;
if(a=ic){
var b=b===void 0?window:b;
if(dc===null){
dc="";
try{
a="";
try{
a=b.top.location.hash}
catch(d){
a=b.location.hash}
if(a){
var c=a.match(/\bdeid=([\d,
]+)/);
dc=c?c[1]:""}
}
catch(d){
}
}
b=dc;
a=!!b.indexOf&&b.indexOf("1337")>=0}
return a}
);
 
function jc(){
var a=window;
this.events=[];
this.i=a||D;
var b=null;
a&&(a.google_js_reporting_queue=a.google_js_reporting_queue||[],
this.events=a.google_js_reporting_queue,
b=a.google_measure_js_timing);
this.g=T()||(b!=null?b:Math.random()<1)}
function kc(a){
a&&S&&T()&&(S.clearMarks("goog_"+a.label+"_"+a.uniqueId+"_start"),
S.clearMarks("goog_"+a.label+"_"+a.uniqueId+"_end"))}
 
jc.prototype.start=function(a,
b){
if(!this.g)return null;
a=new hc(a,
b);
b="goog_"+a.label+"_"+a.uniqueId+"_start";
S&&T()&&S.mark(b);
return a}
;
jc.prototype.end=function(a){
if(this.g&&Wa(a.value)){
a.duration=(fc()||ec())-a.value;
var b="goog_"+a.label+"_"+a.uniqueId+"_end";
S&&T()&&S.mark(b);
!this.g||this.events.length>2048||this.events.push(a)}
}
;
function lc(){
this.j="&";
this.i={
}
;
this.l=0;
this.g=[]}
function mc(a,
b){
var c={
}
;
c[a]=b;
return[c]}
function nc(a,
b,
c,
d,
g){
var k=[];
Pb(a,
function(f,
e){
(f=oc(f,
b,
c,
d,
g))&&k.push(e+"="+f)}
);
return k.join(b)}
 
function oc(a,
b,
c,
d,
g){
if(a==null)return"";
b=b||"&";
c=c||",
$";
Xa(c)&&(c=c.split(""));
if(a instanceof Array){
if(d||(d=0),
d<c.length){
for(var k=[],
f=0;
f<a.length;
f++)k.push(oc(a[f],
b,
c,
d+1,
g));
return k.join(c[d])}
}
else if(typeof a==="object")return g||(g=0),
g<2?encodeURIComponent(nc(a,
b,
c,
d,
g+1)):"...";
return encodeURIComponent(String(a))}
 
function pc(a,
b,
c){
b="https://"+b+c;
var d=qc(a)-c.length;
if(d<0)return"";
a.g.sort(function(m,
r){
return m-r}
);
c=null;
for(var g="",
k=0;
k<a.g.length;
k++)for(var f=a.g[k],
e=a.i[f],
h=0;
h<e.length;
h++){
if(!d){
c=c==null?f:c;
break}
var l=nc(e[h],
a.j,
",
$");
if(l){
l=g+l;
if(d>=l.length){
d-=l.length;
b+=l;
g=a.j;
break}
c=c==null?f:c}
}
a="";
c!=null&&(a=g+"trn="+c);
return b+a}
function qc(a){
var b=1,
c;
for(c in a.i)c.length>b&&(b=c.length);
return 3997-b-a.j.length-1}
;
var rc=RegExp("^(?:([^:/?#.]+):)?(?://(?:([^\\\\/?#]*)@)?([^\\\\/?#]*?)(?::([0-9]+))?(?=[\\\\/?#]|$))?([^?#]+)?(?:\\?([^#]*))?(?:#([\\s\\S]*))?$");
function sc(){
var a=tc;
this.pinger=uc;
this.g=a===void 0?null:a;
this.R=null;
this.i=!1;
this.j=this.U}
function vc(a,
b){
var c=U;
try{
if(c.g&&c.g.g){
var d=c.g.start(a.toString(),
3);
var g=b();
c.g.end(d)}
else g=b()}
catch(e){
b=!0;
try{
kc(d),
b=c.j(a,
new Zb(e,
{
message:$b(e)}
),
void 0,
void 0)}
catch(h){
c.U(217,
h)}
if(b){
var k,
f;
(k=window.console)==null||(f=k.error)==null||f.call(k,
e)}
else throw e;
}
return g}
 
function wc(a,
b){
return function(){
var c=ua.apply(0,
arguments);
return vc(a,
function(){
return b.apply(void 0,
c)}
)}
}
 
sc.prototype.U=function(a,
b,
c,
d,
g){
g=g||"jserror";
var k=void 0;
try{
var f=new lc;
f.g.push(1);
f.i[1]=mc("context",
a);
b.error&&b.meta&&b.id||(b=new Zb(b,
{
message:$b(b)}
));
if(b.msg){
var e=b.msg.substring(0,
512);
f.g.push(2);
f.i[2]=mc("msg",
e)}
var h=b.meta||{
}
;
if(this.R)try{
this.R(h)}
catch(R){
}
if(d)try{
d(h)}
catch(R){
}
d=[h];
f.g.push(3);
f.i[3]=d;
var l;
if(!(l=p)){
e=D;
d=[];
h=null;
do{
var m=e;
a:{
b=void 0;
try{
if(b=!!m&&m.location.href!=null)b:{
try{
Ja(m.foo);
b=!0;
break b}
catch(R){
}
b=!1}
var r=b;
break a}
catch(R){
r= 
!1;
break a}
r=void 0}
if(r){
var q=m.location.href;
h=m.document&&m.document.referrer||null}
else q=h,
h=null;
d.push(new cc(q||""));
try{
e=m.parent}
catch(R){
e=null}
}
while(e&&m!==e);
q=0;
for(var u=d.length-1;
q<=u;
++q)d[q].depth=u-q;
m=D;
if(m.location&&m.location.ancestorOrigins&&m.location.ancestorOrigins.length===d.length-1)for(u=1;
u<d.length;
++u){
var v=d[u];
v.url||(v.url=m.location.ancestorOrigins[u-1]||"",
v.g=!0)}
l=d}
var p=l;
var M=new cc(D.location.href,
!1);
l=null;
var pa=p.length-1;
for(m=pa;
m>=0;
--m){
var H= 
p[m];
!l&&ac.test(H.url)&&(l=H);
if(H.url&&!H.g){
M=H;
break}
}
H=null;
var Vc=p.length&&p[pa].url;
M.depth!==0&&Vc&&(H=p[pa]);
k=new bc(M,
H);
if(k.i){
var Wc=k.i.url||"";
f.g.push(4);
f.i[4]=mc("top",
Wc)}
var Sa={
url:k.g.url||""}
;
if(k.g.url){
var Ta=k.g.url.match(rc),
Fb=Ta[1],
Gb=Ta[3],
Hb=Ta[4];
p="";
Fb&&(p+=Fb+":");
Gb&&(p+="//",
p+=Gb,
Hb&&(p+=":"+Hb));
var Ib=p}
else Ib="";
Sa=[Sa,
{
url:Ib}
];
f.g.push(5);
f.i[5]=Sa;
xc(this.pinger,
g,
f,
this.i,
c)}
catch(R){
try{
var Jb,
Kb;
xc(this.pinger,
g,
{
context:"ecmserr",
rctx:a,
msg:$b(R),
url:(Kb=(Jb=k)==null?void 0:Jb.g.url)!=null?Kb:""}
,
this.i,
c)}
catch(md){
}
}
return!0}
;
function yc(a){
a.catch(function(b){
b=b?b:"unknown rejection";
U.U(967,
b instanceof Error?b:Error(b),
void 0,
U.R||void 0)}
)}
;
function zc(){
}
;
function Ac(){
this.domain="pagead2.googlesyndication.com";
this.path="/pagead/gen_204?id=";
this.g=Math.random()}
function Bc(){
var a=uc,
b=window.google_srt;
b>=0&&b<=1&&(a.g=b)}
function xc(a,
b,
c,
d,
g){
if(((d===void 0?0:d)?a.g:Math.random())<(g||.01))try{
if(c instanceof lc)var k=c;
else k=new lc,
Pb(c,
function(e,
h){
var l=k,
m=l.l++;
e=mc(h,
e);
l.g.push(m);
l.i[m]=e}
);
var f=pc(k,
a.domain,
a.path+b+"&");
f&&Vb(D,
f,
!1)}
catch(e){
}
}
;
var uc,
U,
tc=new jc;
function Cc(){
if(!window.google_measure_js_timing){
var a=tc;
a.g=!1;
a.events!==a.i.google_js_reporting_queue&&(T()&&Ba(a.events,
kc),
a.events.length=0)}
}
(function(a){
uc=a!=null?a:new Ac;
typeof window.google_srt!=="number"&&(window.google_srt=Math.random());
Bc();
U=new sc;
U.R=function(b){
var c=Wb;
c!==0&&(b.jc=String(c),
b.shv=Xb(c))}
;
U.i=!0;
window.document.readyState==="complete"?Cc():tc.g&&P(window,
"load",
function(){
Cc()}
)}
)();
function V(a,
b){
return wc(a,
b)}
 
function Dc(a,
b,
c){
var d="Y";
zc.Y&&zc.hasOwnProperty(d)||(d=new zc,
zc.Y=d);
d=[];
!b.eid&&d.length&&(b.eid=d.toString());
xc(uc,
a,
b,
!0,
c)}
;
function Ec(){
var a=this;
this.promise=new Promise(function(b,
c){
a.resolve=b;
a.reject=c}
)}
;
function Fc(){
var a=new Ec;
return{
promise:a.promise,
resolve:a.resolve}
}
;
function Gc(a,
b){
var c=c===void 0?function(){
}
:c;
b.google_llp||(b.google_llp={
}
);
b=b.google_llp;
var d=b[a];
if(d)return d;
d=Fc();
b[a]=d;
c();
return d}
;
function Hc(){
var a=a===void 0?D:a;
return ta(function(b){
return b.return(Gc(10,
a).promise)}
)}
;
function Ic(a){
return fb(a)?Number(a):String(a)}
;
function Jc(a,
b){
var c=c===void 0?null:c;
P(a,
"message",
function(d){
try{
var g=JSON.parse(d.data)}
catch(k){
return}
!g||g.googMsgType!=="aevi"||c&&/[:|%3A]javascript\(/i.test(d.data)&&!c(g,
d)||b(g,
d)}
)}
;
function W(){
this.i=this.i;
this.g=this.g}
W.prototype.i=!1;
W.prototype.dispose=function(){
if(!this.i&&(this.i=!0,
this.g))for(;
this.g.length;
)this.g.shift()()}
;
W.prototype[Symbol.dispose]=function(){
this.dispose()}
;
function Kc(a,
b){
a.i?b():(a.g||(a.g=[]),
a.g.push(b))}
;
function Lc(a){
W.call(this);
var b=this;
this.j=a;
Kc(this,
function(){
b.j.close()}
)}
ia(Lc,
W);
function X(a,
b,
c,
d){
this.g=a;
this.j=b;
this.u=!1;
this.A=null;
this.m=0;
this.config=c;
this.ba=ec();
if(L(c,
29)){
b=a.parent;
c=new MessageChannel;
var g={
}
;
b.postMessage(JSON.stringify((g.googMsgType="sth",
g.msg_type="i-hai-aux",
g)),
"*",
[c.port2]);
b=new Lc(c.port1)}
else b=null;
this.N=b;
this.C=L(this.config,
11)||N(this.config)===10||N(this.config)===11;
this.i=d;
d==null||d.enableCustomCloseButton();
L(this.config,
36)&&Mc(a)}
n=X.prototype;
n.X=function(){
}
;
 
n.init=function(){
if(this.u=Nc(this)){
if(this.listen(),
O(this.config,
1)){
var a=this.g,
b=O(this.config,
1);
a.parent.postMessage(b,
"*")}
}
else(a=this.i)==null||a.notifyError("freq_cap")}
;
 
n.K=function(){
if(!this.m){
this.A&&Q(this.g,
"storage",
this.A);
var a=this.m=Date.now();
if(!L(this.config,
2)&&!this.C)try{
this.g.localStorage.setItem("LAST_INTERSTITIAL_TIME",
""+a)}
catch(b){
}
this.aa();
this.j&&(a=this.g.document.createEvent("Event"),
a.initEvent("i-creative-view",
!0,
!1),
this.j.dispatchEvent(a),
a=this.g.document.createEvent("Event"),
a.initEvent("onshow",
!0,
!1),
this.g.dispatchEvent(a))}
}
;
 
function Y(a,
b,
c){
O(a.config,
3)&&(b.qid=O(a.config,
3));
O(a.config,
10)&&(b.eid=O(a.config,
10));
b.rtype=N(a.config);
b.req=a.g.location.href;
Dc(a.X(),
b,
c)}
function Nc(a){
if(a.C||L(a.config,
2))return!0;
var b=!0,
c=Oc(a);
c&&(b=c>=36E5);
if(b)try{
a.g.localStorage.removeItem("LAST_INTERSTITIAL_TIME")}
catch(d){
}
return b}
function Oc(a){
try{
var b=+a.g.localStorage.getItem("LAST_INTERSTITIAL_TIME"),
c=Date.now();
if(b&&b<c)return c-b}
catch(d){
}
return null}
 
function Pc(a){
function b(){
for(var d=y(a.j.document.getElementsByClassName("GoogleActiveViewElement")),
g=d.next();
!g.done;
g=d.next())g.value.removeAttribute("data-google-av-dm")}
var c=Ic(Db(a.config,
26));
c>0?setTimeout(function(){
return b()}
,
c):b();
Y(a,
{
isfsapi:!!a.i,
avp:ec()-a.ba}
,
.01)}
n.V=function(){
}
;
 
n.listen=function(){
var a=this,
b=!1;
if(this.i){
var c=this.i.waitForOnShow().then(function(){
a.K();
Pc(a)}
);
yc(c);
this.i.listenToBackButton(function(){
a.V()}
)}
else this.g.IntersectionObserver&&Eb(this.config)>.01&&(b=!0,
(new this.g.IntersectionObserver(function(d,
g){
d.forEach(function(k){
k.intersectionRatio<=0||(a.K(),
Pc(a),
g.disconnect())}
)}
,
{
threshold:Eb(this.config)}
)).observe(this.g.document.documentElement));
P(this.g,
"message",
V(262,
function(d){
a:{
var g=b;
if(d&&(a.g.parent==d.source||a.g.parent.parent== 
d.source)){
var k={
}
;
try{
k=a.g.JSON.parse(d.data)}
catch(e){
d=void 0;
break a}
var f;
switch((f=k)==null?void 0:f.msg_type){
case "i-view":a.u&&!g&&a.K();
Y(a,
{
type:"viewmsg",
has_iobs:!!a.g.IntersectionObserver}
);
break;
case "r-back-button":a.i==null&&a.V()}
}
d=void 0}
return d}
));
this.C||(this.A=V(263,
function(){
a.u=Nc(a);
if(!a.u){
var d={
}
;
d=(d.i_tslv=Oc(a),
d);
Z(a.g,
"i-no",
d)}
}
),
P(this.g,
"storage",
this.A));
this.i||Z(this.g,
"i-adframe-load")}
;
 
n.aa=function(a){
var b=this,
c,
d,
g,
k,
f;
return ta(function(e){
switch(e.g){
case 1:e.G(2);
d=Ob(b.j);
if(!b.i||!d.itt){
e.J(4);
break}
e.G(5);
return e.A(Promise.race([b.i.getInterstitialTriggerType(),
new Promise(function(h){
setTimeout(function(){
return h(4)}
,
50)}
)]),
7);
case 7:g=e.o;
d.itt(g);
e.F(4,
2);
break;
case 5:e.C(2);
case 4:d.vv?d.vv():c=!0;
e.F(3);
break;
case 2:return k=e.C(),
U.U(533,
k,
void 0,
void 0),
e.return();
case 3:f=a||1;
if(!c)return f>1&&Y(b,
{
vs:f}
),
e.return();
Y(b,
{
vf:f}
);
if(f>=3)return e.return();
b.g.setTimeout(za(X.prototype.aa,
b,
f+1),
3E3);
e.v()}
}
)}
;
function Mc(a){
Jc(a,
function(b){
try{
var c=a.parent;
b.googMsgType="aevi";
c.postMessage(JSON.stringify(b),
"*")}
catch(d){
}
}
)}
function Z(a,
b,
c){
c=c===void 0?{
}
:c;
c.msg_type=b;
c.googMsgType="sth";
b=JSON.stringify(c);
a.parent.postMessage(b,
"*")}
;
var Qc=window;
function Rc(a){
var b=b===void 0?null:b;
a={
type:"rewarded",
message:a}
;
b&&(a.payload=b);
window.parent.postMessage(JSON.stringify(a),
"*")}
;
function Sc(a){
return a.innerHeight>=a.innerWidth?1:2}
;
function Tc(a){
a=a.document;
var b={
}
;
a&&(b=a.compatMode=="CSS1Compat"?a.documentElement:a.body);
return b||{
}
}
;
function Uc(a,
b,
c,
d,
g,
k){
X.call(this,
a,
b,
g,
k);
var f=this;
this.l=c;
this.F=d;
this.L=0;
this.P=V(260,
function(e){
f.dismiss(1);
e&&e.stopPropagation()}
);
this.O=function(e){
return Xc(f,
e)}
;
this.G=[];
this.B=[];
this.o=!1;
this.M=function(){
}
;
this.D=this.I=!1;
this.v=null;
L(g,
31)&&this.addDismissListener(function(e){
e===1||e===6||e===7?(f.j.postMessage(JSON.stringify({
type:"rewarded",
message:"closed"}
),
"*"),
e=!0):e=!1;
return e?Ic(Db(g,
32)):0}
)}
ia(Uc,
X);
 
function Yc(a,
b,
c){
a={
context:"iaf::itf",
req:Qc.location.href,
db:a?1:0,
ls:b?1:0,
eid:O(c,
10),
qid:O(c,
3),
rtype:N(c)}
;
Dc("jserror",
a)}
n=Uc.prototype;
n.init=function(){
var a=this;
X.prototype.init.call(this);
if(this.v=this.g.ReportingObserver?new this.g.ReportingObserver(function(b,
c){
Zc(a,
b)&&c.disconnect()}
,
{
buffered:!0}
):null)this.N&&this.v.observe(),
P(this.g,
"pagehide",
function(){
Zc(a,
a.v.takeRecords());
a.v.disconnect()}
)}
;
n.X=function(){
return"ia_evt"}
;
n.V=function(){
this.o?this.M():this.dismiss(9)}
;
 
function Zc(a,
b){
if(b.some(function(d){
var g;
return d.type==="intervention"&&((g=d.body)==null?void 0:g.id)==="HeavyAdIntervention"}
)){
Y(a,
{
hai:"1"}
,
1);
var c;
(c=a.N)!=null&&c.j.postMessage([]);
a.m?a.dismiss(8):a.i?a.i.notifyError("heavy_ads"):Z(a.g,
"i_iif")}
}
function $c(a){
var b=V(259,
za(function(){
Z(this.g,
"i-blur");
Q(this.g,
"blur",
b)}
,
a));
P(a.g,
"blur",
b)}
n.addViewListener=function(a){
a=wc(483,
a);
this.m?a():this.G.push(a)}
;
n.addDismissListener=function(a){
this.B.push(wc(484,
a))}
;
 
n.disableDismissListeners=function(a){
this.o=!0;
this.M=a;
Q(this.l,
"click",
this.P);
Q(this.g.document,
"click",
this.O)}
;
n.enableDismissListeners=function(){
this.o=!1;
P(this.l,
"click",
this.P);
P(this.g.document,
"click",
this.O);
ad(this)}
;
function bd(a,
b,
c){
L(a.config,
15)?(Rc("canceled"),
Rc("closed")):a.i?a.i.closeAd(c):Z(a.g,
b)}
 
n.dismiss=function(a){
var b=this;
document.body.setAttribute("aria-hidden",
"true");
Y(this,
{
ttd:Date.now()-this.m,
req:Qc.location.href,
pda:this.L,
ds:a,
idrw:L(this.config,
15)?1:0}
);
this.L++||$c(this);
for(var c=0,
d=0;
d<this.B.length;
d++)c=Math.max(c,
this.B[d](a));
c=Math.min(c,
1E3);
var g="i-dismiss";
a===6?g="r-dismiss-before-reward":a===7&&(g="r-dismiss-after-reward");
c===0?bd(this,
g,
a):D.setTimeout(function(){
bd(b,
g,
a)}
,
c)}
;
 
function cd(a,
b){
var c=a.g.document.getElementById("creative");
if(a.g.goog_vignette_survey){
var d=1;
L(a.config,
33)&&(d=L(a.config,
34),
d=Tb(a.F)==="right"?d?1:2:d?2:1);
a.g.goog_vignette_survey.display(c,
function(){
a.dismiss(3)}
,
function(){
}
,
d);
b&&b.stopPropagation()}
}
n.listen=function(){
X.prototype.listen.call(this);
dd(this)}
;
 
n.K=function(){
X.prototype.K.call(this);
this.I=Sc(this.g)===2;
this.D=this.g.innerWidth===0&&this.g.innerHeight===0;
ed(this);
ad(this);
var a=this.l.getBoundingClientRect(),
b=a.bottom,
c=a.right;
var d=Tc(this.g).clientHeight;
var g;
var k=(g=Tc(this.g).clientWidth)!=null?g:void 0;
g=Math.floor(b-d);
var f=Math.floor(c-k);
if(g>=0||f>5)b-=a.top,
a=c-a.left,
c=this.g,
Y(this,
{
dhb:g>=b?1:0,
dhr:f>=a?1:0,
h:d,
w:k,
bh:b,
bw:a,
opb:g,
opr:f,
pt:c.innerHeight>=c.innerWidth?1:0,
req:this.g.location.href}
);
this.j.postMessage(JSON.stringify({
type:"rewarded",
message:"visible"}
),
"*");
for(d=0;
d<this.G.length;
d++)this.G[d]();
fd(this);
var e=e===void 0?.01:e;
if(!(Math.random()>e)){
d=Yb(24);
e="https://"+(d&&d.getAttribute("data-jc-rcd")==="true"?"pagead2.googlesyndication-cn.com":"pagead2.googlesyndication.com")+"/pagead/gen_204?id=jca&jc=24&version="+Xb(24)+"&sample="+e;
d=window;
var h=h===void 0?!1:h;
if(k=d.navigator)k=d.navigator.userAgent,
k=/Chrome/.test(k)&&!/Edge/.test(k)?!0:!1;
k&&typeof d.navigator.sendBeacon==="function"?d.navigator.sendBeacon(e):Vb(d,
e,
h===void 0?!1:h)}
h=this.g.navigator?this.g.navigator.standalone===!0:!1;
e=window.matchMedia("(display-mode: standalone)").matches;
Y(this,
{
wapp:h||e}
)}
;
n.notifyRewardGranted=function(){
this.j.postMessage(JSON.stringify({
type:"rewarded",
message:"granted"}
),
"*")}
;
n.notifyRewardedEvent=function(a){
this.j.postMessage(JSON.stringify({
type:"rewarded",
message:a}
),
"*")}
;
 
function fd(a){
a.g.addEventListener("message",
function(b){
if(b.source===a.j)try{
var c=JSON.parse(b.data);
c.type==="rewarded"&&c.message==="closed"&&a.dismiss(N(a.config)===11?6:1)}
catch(d){
}
}
)}
function ed(a){
P(a.g,
"resize",
function(){
var b=Sc(a.g);
a.D?(a.D=!1,
a.I=b===2):(a.I?b===1:b===2)&&a.dismiss(4)}
)}
function ad(a){
a.o||a.m===0||(a.l.setAttribute("aria-label",
O(a.config,
7)),
a.l.setAttribute("role",
"button"),
a.l.setAttribute("tabindex",
"0"),
a.l.focus())}
 
function dd(a){
a.o===!1&&a.enableDismissListeners();
a.F&&P(a.F,
"click",
V(261,
function(c){
return cd(a,
c)}
));
var b=a.g.document.getElementById("card");
b&&b.addEventListener("click",
V(909,
function(c){
c==null||c.stopPropagation()}
))}
function Xc(a,
b){
gd(a,
b)&&(L(a.config,
35)?D.setTimeout(function(){
a.dismiss(2)}
,
750):(a.l.style.background="rgba(192,
192,
192,
.3)",
D.setTimeout(function(){
a.l.style.background="transparent";
a.dismiss(2)}
,
750)))}
 
function gd(a,
b){
if(!b)return!0;
if((Za(b.preventDefault)?b.defaultPrevented:b.returnValue===!1)||b.target&&b.target.ownerDocument==a.j.document)return!1;
a=b.target;
for(b=new Set("creative dismiss-button-protector card-outer-container top-glasspane bottom-glasspane left-glasspane right-glasspane".split(" "));
a;
){
if(b.has(a.id))return!1;
a=a.parentElement}
return!0}
;
Wb=24;
var hd=Yb(24);
if(hd==null)throw Error("JSC not found 24");
for(var id={
}
,
jd=hd.attributes,
kd=jd.length-1;
kd>=0;
kd--){
var ld=jd[kd].name;
ld.indexOf("data-jcp-")===0&&(id[ld.substring(9)]=jd[kd].value)}
 
(function(a){
var b=window,
c,
d,
g;
ta(function(k){
c=Nb(a.config);
d=V(258,
function(){
var f,
e;
return ta(function(h){
if(h.g==1)return f=null,
L(c,
25)?h.A(Hc(),
3):h.J(2);
h.g!=2&&(f=h.o);
var l=b.document.getElementById("ad_4").contentWindow;
var m=c,
r=f,
q=b.document,
u=l.document;
var v=v===void 0?0:v;
var p=K(m,
5);
p=p==null?p:ob(p)?p|0:void 0;
p=p!=null?p:v;
v=p===0||p===2?u.getElementById(O(m,
6)):q.getElementById(O(m,
6));
q=p===0?u.getElementById(O(m,
8)):q.getElementById(O(m,
8));
try{
var M=!!b.localStorage}
catch(pa){
}
v? 
(M||Yc(v,
M,
m),
l=new Uc(b,
l,
v,
q,
m,
r),
l.init()):(Yc(v,
M,
m),
r?r.notifyError("no_dismiss_button"):Z(b,
"i_iif"),
l=null);
e=l;
b.interstitialAdFrame=e;
Gc(9,
b).resolve(e);
h.v()}
)}
);
g=b.document.getElementById("ad_4");
g.contentDocument!=null&&Ub(g.contentDocument,
function(){
return void d()}
);
k.v()}
)}
)(id);
}
).call(this);

