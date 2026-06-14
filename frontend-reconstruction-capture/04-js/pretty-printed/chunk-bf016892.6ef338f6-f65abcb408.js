(window["webpackJsonp"]=window["webpackJsonp"]||[]).push([["chunk-bf016892"],
{
1983:function(t,
s,
a){
}
,
"252f":function(t,
s,
a){
"use strict";
a.r(s);
var e=function(){
var t=this,
s=t._self._c;
return s("transition",
{
attrs:{
name:"fade"}
}
,
[s("b-container",
{
staticClass:"todayStatsWrapper",
on:{
click:t.launchStatsMenu}
}
,
[s("b-row",
[t.isLoggedIn?s("p",
{
staticClass:"title"}
,
[t._v(" "+t._s(t.todaysFocus)+" ")]):t._e(),
t.isLoggedIn?t._e():s("p",
{
staticClass:"title"}
,
[t._v(" Login To Track ")])]),
s("b-row",
[s("p",
{
staticClass:"subtitle"}
,
[t._v(" Today's Focus ")])])],
1)],
1)}
,
n=[],
o=a("4327"),
c=a("6816"),
i=a("aedc"),
u={
name:"StatsWidget",
components:{
}
,
props:{
isLoggedIn:Boolean}
,
data(){
return{
isDbReady:!1,
focusMins:0,
focusInterval:null}
}
,
computed:{
todaysFocus(){
return Object(i["f"])(this.focusMins)}
}
,
watch:{
isDbReady(t,
s){
t&&this.fetchTodaysFocusData()}
}
,
mounted(){
this.hubListener(),
this.isDbReady=Object(c["p"])(),
this.fetchTodaysFocusData()}
,
methods:{
hubListener(){
o["a"].listen("focusStatsUpdate",
async t=>{
"addFocusSession"!=t.payload.event&&"addBreakSession"!=t.payload.event||await this.fetchTodaysFocusData()}
),
o["a"].listen("fetchData",
async t=>{
"focusStatsInitialized"==t.payload.event&&(this.isDbReady=!0)}
),
o["a"].listen("focusUpdate",
async t=>{
"startFocus"==t.payload.event&&null==this.focusInterval&&(this.focusInterval=setInterval(this.incrementFocusTime,
6e4)),
"stopFocus"==t.payload.event&&clearInterval(this.focusInterval)}
)}
,
async fetchTodaysFocusData(){
if(this.isDbReady){
let t=Object(c["m"])();
this.focusMins=t.dur}
}
,
incrementFocusTime(){
this.focusMins+=1}
,
launchStatsMenu(){
o["a"].dispatch("openStats",
{
event:"openFocusStats",
data:{
}
,
message:""}
)}
}
}
,
d=u,
l=(a("f85a"),
a("2877")),
r=Object(l["a"])(d,
e,
n,
!1,
null,
"65e8b12a",
null);
s["default"]=r.exports}
,
f85a:function(t,
s,
a){
"use strict";
a("1983")}
}
]);
