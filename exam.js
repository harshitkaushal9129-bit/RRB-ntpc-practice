TOPICS.push([/figure mein/,'Figure counting','Pehle chhote hisse ginein, phir jodkar bane bade']);
let drawer=false,zoom=1;
const draw8=draw;
const modal=(title,html)=>{document.getElementById('modal')?.remove();document.body.insertAdjacentHTML('beforeend',`<div id="modal" role="dialog" aria-modal="true" aria-label="${title}"><div class="box"><div class="row"><h2>${title}</h2><button id="mx">Band karein</button></div>${html}</div></div>`);document.getElementById('mx').onclick=()=>document.getElementById('modal').remove()};
function rough(){
 modal('Rough sheet','<canvas id="rough" width="600" height="700"></canvas><button class="alt" id="wipe">Saaf karein</button>');
 const c=document.getElementById('rough'),g=c.getContext('2d');g.lineWidth=3;g.lineCap='round';g.strokeStyle='#1e3a8a';
 if(rough.img)g.putImageData(rough.img,0,0);
 let on=false;const at=e=>{const r=c.getBoundingClientRect();return[(e.clientX-r.left)*c.width/r.width,(e.clientY-r.top)*c.height/r.height]};
 c.onpointerdown=e=>{on=true;c.setPointerCapture(e.pointerId);g.beginPath();g.moveTo(...at(e))};
 c.onpointermove=e=>{if(on){g.lineTo(...at(e));g.stroke()}};
 c.onpointerup=c.onpointercancel=()=>{on=false;rough.img=g.getImageData(0,0,c.width,c.height)};
 document.getElementById('wipe').onclick=()=>{g.clearRect(0,0,c.width,c.height);rough.img=null};
}
draw=function(){
 draw8();
 const tabs=$('.tabs'),side=$('.side'),who=$('.who'),q=Q[cur];
 tabs.insertAdjacentHTML('beforebegin',`<div class="top"><b>RRB NTPC CBT (Practice)</b><span id="slot"></span></div><div class="tools"><button id="tp">Question Paper</button><button id="ti">Instructions</button><button id="tr">Rough Sheet</button><button id="zm">A−</button><button id="zp">A+</button><button id="tf">Full Screen</button><button id="tg" class="only-m">Palette</button></div>`);
 $('#slot').append($('#time'));
 side.prepend(who);if(who.querySelector('span'))who.querySelector('span').textContent='👤';
 $('.qa h2').insertAdjacentHTML('beforeend','<small>Sahi +1, galat −0.33</small>');
 $('.body').style.fontSize=zoom+'rem';
 side.classList.toggle('open',drawer);
 side.insertAdjacentHTML('afterbegin','<button class="alt only-m" id="tc">Palette band karein</button>');
 const flip=()=>{drawer=!drawer;side.classList.toggle('open',drawer)};
 $('#tg').onclick=$('#tc').onclick=flip;
 all('.pal [data-i]',b=>b.onclick=()=>{drawer=false;go(+b.dataset.i)});
 $('#zm').onclick=()=>{zoom=Math.max(.85,zoom-.15);$('.body').style.fontSize=zoom+'rem'};
 $('#zp').onclick=()=>{zoom=Math.min(1.6,zoom+.15);$('.body').style.fontSize=zoom+'rem'};
 $('#tf').onclick=()=>{const p=document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?.();p?.catch(()=>{})};
 $('#tr').onclick=rough;
 $('#ti').onclick=()=>modal('Instructions','<p>Sahi +1, galat −1/3. Jawab Save &amp; Next ya Mark for Review &amp; Next se hi save hota hai.</p><p>Hara: answered. Laal: not answered. Grey: not visited. Baingani: marked. Hare ghere wala baingani: answered aur marked, yeh bhi jancha jata hai.</p>');
 $('#tp').onclick=()=>{modal('Question Paper',Q.map((x,i)=>`<button class="rev" data-q="${i}"><span>Q${i+1}. ${x.q}</span></button>`).join(''));document.querySelectorAll('[data-q]').forEach(b=>b.onclick=()=>{document.getElementById('modal').remove();go(+b.dataset.q)})};
};
new MutationObserver(()=>{const on=!!app.querySelector('.qa');document.body.classList.toggle('inexam',on);if(!app.querySelector('#time')){document.getElementById('modal')?.remove();drawer=false;rough.img=null}}).observe(app,{childList:true});
