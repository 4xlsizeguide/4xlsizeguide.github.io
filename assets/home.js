(function(){
"use strict";
var BRANDS={men:[{name:"Carhartt",label:"4XL",chest:[58,60],waist:[52,54],hip:[58,60]},{name:"Target Goodfellow",label:"4XL",chest:[58,60],waist:[55,58],hip:[54,56]},{name:"Manyavar kurta",label:"4XL / 48",chest:[48,48],waist:[46.5,46.5],hip:[48,48]}],
women:[{name:"Nike Studio Fleece",label:"4X",chest:[55.5,59.5],waist:[50,54.5],hip:[59.5,63]},{name:"Target Universal Thread",label:"4X / 28W",chest:[56.5,58.5],waist:[52,54.5],hip:[60.5,62.5]},{name:"PlusSize.pk",label:"4XL",chest:[50,54],waist:[44,48],hip:[52,56]}]};
function $(s,r){return (r||document).querySelector(s)}
function val(name){var e=document.querySelector('input[name$="-'+name+'"]:checked');return e?e.value:""}
// segmented pill visual toggle
document.querySelectorAll('input[type="radio"].sr-only').forEach(function(r){
 r.addEventListener("change",function(){
  document.querySelectorAll('input[name="'+r.name+'"]').forEach(function(x){
   var l=x.closest("label");if(!l)return;
   l.classList.toggle("bg-card",x.checked);l.classList.toggle("text-primary",x.checked);
   l.classList.toggle("shadow-soft",x.checked);l.classList.toggle("text-muted-foreground",!x.checked);
  });
 });
});
var form=$("#calculator form");
function calc(){
 if(!form)return;
 var g=val("gender")||"men",u=val("unit")||"in";
 var ids={chest:"chest",waist:"waist",hip:"hip"},vals={},names={chest:g==="men"?"Chest":"Bust",waist:"Waist",hip:"Hip"};
 for(var k in ids){var e=document.querySelector('input[id$="-'+ids[k]+'"]');var raw=e?parseFloat(e.value):NaN;
  if(!(raw>0)){alert("Please add your "+names[k]+" measurement.");return}
  vals[k]=u==="cm"?raw/2.54:raw;}
 var scored=BRANDS[g].map(function(b){var score=0,rows=[];
  for(var k2 in names){var v=vals[k2],r=b[k2],st;
   if(v<r[0]){st="Roomy, "+(Math.round((r[0]-v)*10)/10)+" in spare";score+=1}
   else if(v>r[1]){st="Tight, "+(Math.round((v-r[1])*10)/10)+" in over"}
   else{st="Fits inside the range";score+=2}
   rows.push("<li>"+names[k2]+" "+(Math.round(v*10)/10)+" in, "+b.name+" range "+r[0]+" to "+r[1]+" in: <b>"+st+"</b></li>");}
  return{b:b,score:score,rows:rows}}).sort(function(a,b){return b.score-a.score});
 var best=scored[0];
 var verdict=best.score>=6?"Good fit":best.score>=3?"Closest fit, check tight parts":"Try the next size up";
 var out=form.parentElement.querySelector('[aria-live="polite"]');
 if(!out)return;
 out.innerHTML='<section aria-label="Your size result" class="overflow-hidden rounded-3xl border-2 border-primary bg-card shadow-soft">'
 +'<div class="flex flex-col gap-3 bg-primary p-5 text-primary-foreground sm:p-7">'
 +'<p class="text-xs font-semibold uppercase tracking-widest">Your result</p>'
 +'<p class="font-serif text-5xl font-semibold leading-none sm:text-6xl">Your size: '+best.b.label+'</p>'
 +'<p class="text-base font-medium">Best match: '+best.b.name+" "+best.b.label+" &middot; "+verdict+"</p></div>"
 +'<div class="flex flex-col gap-4 p-5 sm:p-7"><h4 class="text-base font-bold">Why this size?</h4><ul class="flex flex-col gap-1.5 text-base leading-relaxed">'
 +best.rows.join("")+"</ul>"
 +"<p>Other brands: "+scored.slice(1).map(function(s){return s.b.name+" "+s.b.label+" (score "+s.score+" of 6)"}).join(", ")+"</p>"
 +"<p><b>Next step:</b> check the brand chart on the product page, length and sleeves, and exchange rules before you buy.</p></div></section>";
 out.scrollIntoView({behavior:"smooth",block:"nearest"});
}
if(form){form.addEventListener("submit",function(e){e.preventDefault();calc()});
 form.querySelectorAll('button[type="button"]').forEach(function(b){
  b.addEventListener("click",function(){
   if(/Clear/.test(b.textContent)){form.querySelectorAll('input[id]').forEach(function(i){i.value=""})}
   else{var set=function(k,v){var e=document.querySelector('input[id$="-'+k+'"]');if(e)e.value=v};
    set("chest",59);set("waist",53);set("hip",58);calc();}
  });});}
// inches <-> cm converter
var inch=document.querySelector('input[id$="-in"]'),cm=document.querySelector('input[id$="-cm"]');
if(inch&&cm){inch.addEventListener("input",function(){var v=parseFloat(inch.value);cm.value=v>=0?Math.round(v*2.54*100)/100:""});
 cm.addEventListener("input",function(){var v=parseFloat(cm.value);inch.value=v>=0?Math.round(v/2.54*100)/100:""});}
// garment checker: body + garment inputs, result near button
var body=document.querySelector('input[id$="-body"]'),gar=document.querySelector('input[id$="-garment"]');
document.querySelectorAll("button").forEach(function(b){
 if(/Check this garment/.test(b.textContent))b.addEventListener("click",function(){
  if(!body||!gar)return;var a=parseFloat(body.value),g2=parseFloat(gar.value);
  var mode=val("mode")||"flat",full=mode==="flat"?g2*2:g2,d=Math.round((full-a)*10)/10;
  var msg=!(a>0&&g2>0)?"Enter both numbers to see the extra room.":
   d<0?"Too small: garment chest "+full+" in is "+(-d)+" in less than your chest. Pick a bigger size.":
   "Extra room: "+d+" in (garment chest "+full+" in). 2 to 4 in is a regular fit for most tops.";
  var p=b.parentElement.querySelector("[data-fit-result]");
  if(!p){p=document.createElement("p");p.setAttribute("data-fit-result","");p.className="text-base font-medium";b.parentElement.appendChild(p)}
  p.textContent=msg;});
 if(/Print or save/.test(b.textContent))b.addEventListener("click",function(){window.print()});
 if(/Copy my report/.test(b.textContent))b.addEventListener("click",function(){
  var t="4XL size guide: https://4xlsizeguide.github.io/";
  if(navigator.clipboard)navigator.clipboard.writeText(t);b.textContent="Copied";});
});
// header dropdowns + mobile menu
document.querySelectorAll('button[aria-controls^="menu-"],button[aria-controls="mobile-nav"]').forEach(function(b){
 b.addEventListener("click",function(e){e.stopPropagation();var p=document.getElementById(b.getAttribute("aria-controls"));if(!p)return;
  var open=p.hidden;
  document.querySelectorAll('[id^="menu-"],#mobile-nav').forEach(function(x){x.hidden=true});
  document.querySelectorAll('button[aria-expanded]').forEach(function(x){x.setAttribute("aria-expanded","false")});
  p.hidden=!open;b.setAttribute("aria-expanded",open?"true":"false");});
});
document.addEventListener("click",function(e){if(!e.target.closest("header")){document.querySelectorAll('[id^="menu-"]').forEach(function(x){x.hidden=true})}});
document.addEventListener("keydown",function(e){if(e.key==="Escape")document.querySelectorAll('[id^="menu-"],#mobile-nav').forEach(function(x){x.hidden=true})});
document.querySelectorAll('#mobile-nav a').forEach(function(a){a.addEventListener("click",function(){document.getElementById("mobile-nav").hidden=true})});
// men/women tabs
var tabs=[document.getElementById("tab-men"),document.getElementById("tab-women")];
tabs.forEach(function(t){if(!t)return;t.addEventListener("click",function(){
 tabs.forEach(function(x){var on=x===t;x.setAttribute("aria-selected",on?"true":"false");x.tabIndex=on?0:-1;
  x.classList.toggle("bg-card",on);x.classList.toggle("text-primary",on);x.classList.toggle("shadow-soft",on);
  var p=document.getElementById(x.getAttribute("aria-controls"));if(p){p.hidden=!on;p.style.display=on?"":"none"}});});});
// brand comparison
var DATA={carhartt:["Carhartt 4XL",58,60,52,54,58,60],"target-men":["Target men 4XL",58,60,55,58,54,56],manyavar:["Manyavar kurta 4XL",48,48,46.5,46.5,48,48],nike:["Nike 4X",55.5,59.5,50,54.5,59.5,63],"target-women":["Target women 4X",56.5,58.5,52,54.5,60.5,62.5],"plussize-pk":["PlusSize.pk 4XL",50,54,44,48,52,56]};
var sa=document.querySelector('select[id$="-a"]'),sb=document.querySelector('select[id$="-b"]');
function compare(){if(!sa||!sb)return;var A=DATA[sa.value],B=DATA[sb.value];if(!A||!B)return;
 var sec=sa.closest("section")||document;var live=sec.querySelector('[aria-live="polite"]');if(!live)return;
 var d=Math.round(Math.abs(A[1]-B[1])*10)/10;
 live.innerHTML='<section aria-label="Brand comparison result" class="overflow-hidden rounded-3xl border-2 border-primary bg-card"><div class="flex flex-col gap-3 bg-primary p-5 text-primary-foreground sm:p-7"><p class="text-xs font-semibold uppercase tracking-widest">Brand comparison, body sizes in inches</p><p class="font-serif text-5xl font-semibold leading-none">'+d+' in apart</p><p>'+A[0]+' chest starts at '+A[1]+' in, '+B[0]+' at '+B[1]+' in. Same label, different body.</p></div><div class="p-5 sm:p-7"><ul class="flex flex-col gap-1.5 text-base"><li><b>'+A[0]+':</b> chest '+A[1]+' to '+A[2]+', waist '+A[3]+' to '+A[4]+', hip '+A[5]+' to '+A[6]+' in</li><li><b>'+B[0]+':</b> chest '+B[1]+' to '+B[2]+', waist '+B[3]+' to '+B[4]+', hip '+B[5]+' to '+B[6]+' in</li></ul><p><b>Next step:</b> buy by your inches, not by the label.</p></div></section>';}
if(sa&&sb){sa.addEventListener("change",compare);sb.addEventListener("change",compare)}
// converter unit buttons + garment/report form submit guard
document.querySelectorAll("button").forEach(function(b){
 if(b.textContent.trim()==="Inches"&&inch)b.addEventListener("click",function(){inch.focus();inch.select()});
 if(b.textContent.trim()==="cm"&&cm)b.addEventListener("click",function(){cm.focus();cm.select()});});
document.querySelectorAll("form").forEach(function(f){f.addEventListener("submit",function(e){e.preventDefault()})});
})();
