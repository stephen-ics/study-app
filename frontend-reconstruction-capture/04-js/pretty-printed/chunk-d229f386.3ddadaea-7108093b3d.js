(window["webpackJsonp"]=window["webpackJsonp"]||[]).push([["chunk-d229f386"],
{
"60a10":function(a,
t,
e){
}
,
d025:function(a,
t,
e){
"use strict";
e.r(t);
var o=function(){
var a=this,
t=a._self._c;
return t("transition",
{
attrs:{
name:"fade"}
}
,
[t("div",
{
staticClass:"goalWidget",
on:{
click:a.openJournal}
}
,
[""==a.goal||void 0==a.goal?t("b-button",
{
staticClass:"addBtn"}
,
[a._v(" + Add Goal ")]):a._e(),
""!=a.goal&&void 0!=a.goal?t("div",
{
staticClass:"title"}
,
[a._v(" Goal ")]):a._e(),
""!=a.goal&&void 0!=a.goal?t("div",
{
staticClass:"goalWidgetDivider"}
,
[a._v(" ◤──•~❉᯽❉~•──◥ ")]):a._e(),
""!=a.goal&&void 0!=a.goal?t("div",
{
staticClass:"content"}
,
[a._v(" "+a._s(a.goal)+" ")]):a._e()],
1)])}
,
i=[],
n=e("4327"),
s=e("6a6a"),
d=e("9159"),
l={
name:"GoalWidget",
data(){
return{
goal:""}
}
,
mounted(){
this.hubListener(),
this.initWidget()}
,
methods:{
initWidget(){
if(Object(d["g"])()){
let a=Object(s["g"])();
this.goal=a.g}
}
,
hubListener(){
n["a"].listen("moodJournal",
async a=>{
"addGoal"==a.payload.event&&(this.goal=a.payload.data)}
),
n["a"].listen("fetchData",
async a=>{
"dataReady"==a.payload.event&&this.initWidget()}
)}
,
openJournal(){
Object(d["g"])()?n["a"].dispatch("moodJournal",
{
event:"openJournalMenu"}
):(n["a"].dispatch("userUpdate",
{
event:"openSignUpPg",
data:{
}
,
message:""}
),
this.$message.error("Create an account to access our Journal feature"))}
}
}
,
c=l,
g=(e("df7d"),
e("2877")),
r=Object(g["a"])(c,
o,
i,
!1,
null,
"1fc02fb1",
null);
t["default"]=r.exports}
,
df7d:function(a,
t,
e){
"use strict";
e("60a10")}
}
]);
