
(function(){
var menu=document.getElementById('menu'),nav=document.getElementById('nav');
if(menu){menu.onclick=function(){nav.classList.toggle('open');};}
var y=document.getElementById('year');if(y)y.textContent=new Date().getFullYear();
// Real brand body ranges (inches), checked 2027-01-01
var BRANDS={
 men:[
  {name:'Carhartt (US)',label:'4XL',chest:[58,60],waist:[52,54],hips:[58,60]},
  {name:'Target Goodfellow (US)',label:'4XL',chest:[58,60],waist:[55,58],hips:[54,56]},
  {name:'Manyavar kurta (India)',label:'4XL / 48',chest:[48,48],waist:[46.5,46.5],hips:[48,48]}],
 women:[
  {name:'Nike Studio Fleece (US)',label:'4X',chest:[55.5,59.5],waist:[50,54.5],hips:[59.5,63]},
  {name:'Target Universal Thread (US)',label:'4X / 28W',chest:[56.5,58.5],waist:[52,54.5],hips:[60.5,62.5]},
  {name:'PlusSize.pk (Pakistan)',label:'4XL',chest:[50,54],waist:[44,48],hips:[52,56]}]};
function status(v,r){if(v<r[0])return['loose','Roomy: '+(Math.round((r[0]-v)*10)/10)+' in spare'];
 if(v>r[1])return['tight','Tight: '+(Math.round((v-r[1])*10)/10)+' in over'];return['ok','Fits: inside the range'];}
var form=document.getElementById('calc');
if(form){form.onsubmit=function(e){e.preventDefault();
 var g=form.elements.g.value,u=form.elements.u.value,fit=form.elements.fit.value;
 var vals={},names={chest:(g==='men'?'Chest':'Bust'),waist:'Waist',hips:'Hips'};
 for(var k in names){var raw=parseFloat(document.getElementById(k).value);
  if(!(raw>0)){alert('Please add your '+names[k]+' measurement.');return;}
  vals[k]=(u==='cm')?raw/2.54:raw;}
 var scored=BRANDS[g].map(function(b){var score=0,rows=[];
  for(var k2 in names){var s=status(vals[k2],b[k2]);if(s[0]==='ok')score+=2;else if(s[0]==='loose')score+=1;
   rows.push('<li>'+names[k2]+' '+Math.round(vals[k2]*10)/10+' in, brand range '+b[k2][0]+' to '+b[k2][1]+' in: <span class="pill '+s[0]+'">'+s[1]+'</span></li>');}
  return{b:b,score:score,rows:rows};}).sort(function(a,b){return b.score-a.score;});
 var best=scored[0],out=document.getElementById('result');
 var verdict=best.score>=6?'This size should fit you well.':(best.score>=3?'This is your closest size. Check the tight parts before you buy.':'No brand here is a clean fit. Try the next size up or a tailor.');
 var fitNote=fit==='snug'?'You like a snug fit, so a little room is fine.':(fit==='relaxed'?'You like a relaxed fit, so pick the roomier brand or one size up.':'You like a regular fit, so aim for inside the range.');
 out.innerHTML='<p class="verdict">Your best match is</p><div class="big">'+best.b.label+'</div>'+
  '<p class="verdict">'+best.b.name+'</p><p>'+verdict+' '+fitNote+'</p>'+
  '<h3>Why this size? Your numbers, one by one</h3><ul>'+best.rows.join('')+'</ul>'+
  '<h3>Other brands, same label, different fit</h3><ul>'+scored.slice(1).map(function(s){
   return '<li><b>'+s.b.name+' '+s.b.label+'</b>: match score '+s.score+' of 6</li>';}).join('')+'</ul>'+
  '<p><b>Next step:</b> open the chart on the product page, check length and sleeves, and read the exchange rules. '+
  'This is guidance from real brand charts checked 2027-01-01, not a promise of fit.</p>';
 out.classList.add('show');out.scrollIntoView({behavior:'smooth',block:'nearest'});};}
function conv(a,b,f){var x=document.getElementById(a),z=document.getElementById(b);
 if(x&&z)x.oninput=function(){var v=parseFloat(x.value);z.value=(v>=0)?Math.round(v*f*100)/100:'';};}
conv('inch','cm',2.54);conv('cm','inch',1/2.54);
var body=document.getElementById('body'),flat=document.getElementById('flat'),fitOut=document.getElementById('fitout');
function fitCheck(){if(!body||!flat||!fitOut)return;var a=parseFloat(body.value),b=parseFloat(flat.value);
 if(!(a>0&&b>0)){fitOut.textContent='Enter both numbers to see the extra room.';return;}
 var d=Math.round((b*2-a)*10)/10;
 fitOut.innerHTML=d<0?'<b>Too small:</b> the garment chest is '+(-d)+' less than your chest. It needs stretch fabric, or pick a bigger size.'
 :'<b>Extra room: '+d+'</b> (garment chest '+(Math.round(b*20)/10)+'). 2 to 4 is a regular fit for most tops. Compare with a top you already like.';}
if(body){body.oninput=fitCheck;flat.oninput=fitCheck;}
})();
