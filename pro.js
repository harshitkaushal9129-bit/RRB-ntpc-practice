const qkey=q=>q.q+'|'+q.options.join('|');
const baseDraw=draw,baseResult=result;
draw=function(){save('run_'+user,{Q,ans,seen,marked,cur,end});baseDraw()};
result=function(){
 save('run_'+user,null);
 const wrong=new Set(load('wrong_'+user,[]));
 let r=0,w=0;
 Q.forEach((q,i)=>{if(ans[i]===q.answer){r++;wrong.delete(qkey(q))}else{wrong.add(qkey(q));if(ans[i]!==null)w++}});
 save('wrong_'+user,[...wrong]);
 save('stats_'+user,[...load('stats_'+user,[]),{p:Math.max(0,Math.round((r-w*NEG)/Q.length*100)),acc:r+w?Math.round(r/(r+w)*100):0}].slice(-10));
 baseResult();
 const cards=[...app.querySelectorAll(':scope>.box')].slice(1);
 const kind=i=>ans[i]===null?'skip':ans[i]===Q[i].answer?'right':'wrong';
 app.firstElementChild.insertAdjacentHTML('afterend',`<div class="chips">${['all','right','wrong','skip'].map(f=>`<button class="alt" data-f="${f}">${{all:'Sabhi',right:'Sahi',wrong:'Galat',skip:'Chhode'}[f]}</button>`).join('')}</div>`);
 all('[data-f]',b=>b.onclick=()=>cards.forEach((c,i)=>c.hidden=b.dataset.f!=='all'&&kind(i)!==b.dataset.f));
};
home=function(){
 clearInterval(tick);
 const st=load('stats_'+user,[]),wrong=load('wrong_'+user,[]),run=load('run_'+user,null);
 const best=st.length?Math.max(...st.map(s=>s.p)):0,acc=st.length?Math.round(st.reduce((a,s)=>a+s.acc,0)/st.length):0;
 app.innerHTML=`<div class="hero"><h2>Namaste, ${esc(user)}</h2><p>Aaj ek test aur, selection ke ek kadam aur paas.</p>
 <div class="stats"><div><b>${st.length}</b>Haal ke test</div><div><b>${best}%</b>Best score</div><div><b>${acc}%</b>Accuracy</div><div><b>${wrong.length}</b>Revision baaki</div></div></div>
 ${run?'<div class="box row"><b>Ek test adhoora hai</b><button id="resume">Resume test</button></div>':''}
 <div class="box"><h2>Full mock test</h2><div class="sets">${Object.keys(SPLIT).map(n=>`<button data-n="${n}">${n} Questions<small>${Math.round(n*.9)} minute</small></button>`).join('')}</div></div>
 <div class="box"><h2>Practice mode (turant jawab)</h2><div class="sets">${SECS.map(s=>`<button class="alt" data-p="${s}">${s}</button>`).join('')}<button class="alt" id="rev" ${wrong.length?'':'disabled'}>Meri galtiyan (${wrong.length})</button></div></div>
 ${st.length?`<div class="box"><h2>Score trend (%)</h2><div class="chart">${st.map(s=>`<div style="height:${s.p}%"><span>${s.p}</span></div>`).join('')}</div></div>`:''}
 <button class="alt" id="out">Logout</button>`;
 all('[data-n]',b=>b.onclick=()=>{if(run)save('run_'+user,null);instructions(+b.dataset.n)});
 all('[data-p]',b=>b.onclick=()=>practice(POOL.filter(q=>q.section===b.dataset.p)));
 $('#rev').onclick=()=>practice(POOL.filter(q=>wrong.includes(qkey(q))));
 if(run)$('#resume').onclick=()=>{({Q,ans,seen,marked,cur,end}=run);clearInterval(tick);tick=setInterval(clock,1000);go(cur)};
 $('#out').onclick=loginPage;
};
function practice(list){
 const set=mix(list);let i=0,right=0;
 const show=()=>{
  if(i>=set.length){app.innerHTML=`<div class="box narrow"><h2>Practice poori hui</h2><p>${right} / ${set.length} sahi</p><button id="h">Home</button></div>`;$('#h').onclick=home;return}
  const q=set[i];
  app.innerHTML=`<div class="meter"><i style="width:${i/set.length*100}%"></i></div><div class="box"><h2>${i+1}/${set.length}: ${q.q}</h2>${q.options.map((o,j)=>`<button class="rev pick" data-j="${j}">${'ABCD'[j]}. ${o}</button>`).join('')}<p id="fb" role="status"></p><div class="row"><button class="alt" id="h">Home</button><button id="nx">Next</button></div></div>`;
  all('[data-j]',b=>b.onclick=()=>{
   const ok=+b.dataset.j===q.answer;
   all('[data-j]',x=>x.disabled=true);b.classList.add(ok?'ok':'bad');app.querySelector(`[data-j="${q.answer}"]`).classList.add('ok');
   $('#fb').textContent=ok?'Sahi jawab!':'Galat. Sahi jawab hare rang mein hai.';
   const w=new Set(load('wrong_'+user,[]));
   if(ok){right++;w.delete(qkey(q))}else w.add(qkey(q));
   save('wrong_'+user,[...w]);
  });
  $('#nx').onclick=()=>{i++;show()};$('#h').onclick=home;
 };
 show();
}
const tools=document.createElement('nav');
tools.innerHTML='<button id="dk">Dark mode</button><button id="fs">Text size</button><button id="ins" hidden>Install app</button>';
document.querySelector('header').append(tools);
const prefs=load('prefs',{});
const applyPrefs=()=>{document.body.classList.toggle('dark',!!prefs.dark);document.documentElement.style.fontSize=prefs.big?'18px':'16px';save('prefs',prefs)};
document.getElementById('dk').onclick=()=>{prefs.dark=!prefs.dark;applyPrefs()};
document.getElementById('fs').onclick=()=>{prefs.big=!prefs.big;applyPrefs()};
applyPrefs();
addEventListener('beforeinstallprompt',e=>{e.preventDefault();const b=document.getElementById('ins');b.hidden=false;b.onclick=()=>{e.prompt();b.hidden=true}});
