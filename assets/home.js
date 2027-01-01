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
})();
