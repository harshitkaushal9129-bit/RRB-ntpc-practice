const app=document.getElementById('app'),NEG=1/3;
const SECS=['General Awareness','Mathematics','Reasoning'],SPLIT={25:[10,8,7],50:[20,15,15],75:[30,23,22],100:[40,30,30]};
let POOL=[],Q,user,ans,seen,marked,cur,pick,end,tick;
const $=s=>app.querySelector(s),all=(s,f)=>app.querySelectorAll(s).forEach(f);
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const load=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}};
const save=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch{}};
const hash=async s=>[...new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(s)))].map(b=>b.toString(16).padStart(2,'0')).join('');
const mix=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
function loginPage(){
 clearInterval(tick);
 app.innerHTML=`<div class="box narrow"><h2>Candidate Login</h2><label>User ID<input type="text" id="u"></label><label>Password<input type="password" id="p"></label><p class="err" id="e"></p><button id="in">Sign In</button> <button class="alt" id="reg">New Registration</button></div>`;
 const go=async isNew=>{
  const u=$('#u').value.trim().toLowerCase(),p=$('#p').value,e=$('#e');
  if(u.length<3||p.length<4)return e.textContent='User ID 3+ aur password 4+ akshar ka rakhein.';
  const users=load('users',{}),h=await hash(u+':'+p),ex=Object.hasOwn(users,u);
  if(isNew){if(ex)return e.textContent='User ID pehle se hai.';users[u]=h;save('users',users)}
  else if(!ex||users[u]!==h)return e.textContent='Galat ID/password, ya pehle registration karein.';
  user=u;home();
 };
 $('#in').onclick=()=>go(false);$('#reg').onclick=()=>go(true);
}
function home(){
 const hist=load('hist_'+user,[]);
 app.innerHTML=`<div class="box"><h2>Swagat hai, ${esc(user)}</h2><p>Mock test chunein:</p><div class="sets">${Object.keys(SPLIT).map(n=>`<button data-n="${n}">${n} Questions<small>${Math.round(n*.9)} minute</small></button>`).join('')}</div></div>
 ${hist.length?`<div class="box"><h2>Pichhle result</h2>${hist.map(h=>`<p>${esc(h)}</p>`).join('')}</div>`:''}<button class="alt" id="out">Logout</button>`;
 all('[data-n]',b=>b.onclick=()=>instructions(+b.dataset.n));$('#out').onclick=loginPage;
}
function instructions(n){
 app.innerHTML=`<div class="box"><h2>General Instructions</h2><ol><li>Kul prashn ${n}, samay ${Math.round(n*.9)} minute. Samay khatm hote hi test apne aap submit hoga.</li><li>Sahi +1, galat −1/3.</li><li>Jawab tabhi save hota hai jab <b>Save & Next</b> ya <b>Mark for Review & Next</b> dabayein.</li><li>Answered & Marked wale prashn bhi jaanche jaate hain.</li></ol>
 <label><input type="checkbox" id="ok"> Maine instructions padh liye hain.</label><p><button id="start" disabled>I am ready to begin</button> <button class="alt" id="back">Back</button></p></div>`;
 $('#ok').onchange=e=>$('#start').disabled=!e.target.checked;$('#back').onclick=home;
 $('#start').onclick=()=>{
  Q=SECS.flatMap((s,i)=>mix(POOL.filter(q=>q.section===s)).slice(0,SPLIT[n][i]));
  ans=Q.map(()=>null);seen=Q.map(()=>false);marked=Q.map(()=>false);
  end=Date.now()+Math.round(n*.9)*60000;go(0);tick=setInterval(clock,1000);
 };
}
function clock(){
 const s=Math.max(0,Math.round((end-Date.now())/1000)),t=$('#time');
 if(t)t.textContent=`Time Left: ${String(s/60|0).padStart(2,'0')}:${String(s%60).padStart(2,'0')}`;
 if(!s)result();
}
const state=i=>marked[i]?(ans[i]!==null?'am':'mk'):ans[i]!==null?'an':seen[i]?'nv':'no';
const LABEL={an:'Answered',nv:'Not Answered',no:'Not Visited',mk:'Marked',am:'Answered & Marked'};
const counts=()=>Object.keys(LABEL).map(k=>`<div><i class="n ${k}">${Q.filter((_,i)=>state(i)===k).length}</i>${LABEL[k]}</div>`).join('');
function go(i){cur=(i+Q.length)%Q.length;seen[cur]=true;pick=ans[cur];draw()}
function draw(){
 const q=Q[cur],top=app.querySelector('.side')?.scrollTop||0;
 app.innerHTML=`<div class="tabs">${SECS.map(s=>`<button data-s="${s}" class="${s===q.section?'on':''}">${s}</button>`).join('')}<b id="time"></b></div>
 <div class="exam"><section class="qa"><h2>Question No. ${cur+1}</h2><div class="body"><p>${q.q}</p>${q.options.map((o,i)=>`<label class="opt"><input type="radio" name="o" value="${i}" ${pick===i?'checked':''}>${o}</label>`).join('')}</div>
 <div class="bar"><button class="alt" id="mark">Mark for Review &amp; Next</button><button class="alt" id="clr">Clear Response</button><button class="alt" id="prev">Previous</button><button id="next">Save &amp; Next</button></div></section>
 <aside class="side"><div class="who"><span>👤</span><b>${esc(user)}</b></div><div class="legend">${counts()}</div><h3>${q.section}</h3>
 <div class="pal">${Q.map((x,i)=>x.section===q.section?`<button data-i="${i}" class="n ${state(i)}${i===cur?' cur':''}">${i+1}</button>`:'').join('')}</div><button id="sub">Submit</button></aside></div>`;
 app.querySelector('.side').scrollTop=top;
 all('[name=o]',r=>r.onchange=()=>pick=+r.value);
 all('[data-i]',b=>b.onclick=()=>go(+b.dataset.i));
 all('[data-s]',b=>b.onclick=()=>go(Q.findIndex(x=>x.section===b.dataset.s)));
 $('#next').onclick=()=>{ans[cur]=pick;marked[cur]=false;go(cur+1)};
 $('#mark').onclick=()=>{ans[cur]=pick;marked[cur]=true;go(cur+1)};
 $('#clr').onclick=()=>{pick=ans[cur]=null;draw()};
 $('#prev').onclick=()=>go(cur-1);$('#sub').onclick=summary;clock();
}
function summary(){
 app.innerHTML=`<div class="box narrow"><h2>Exam Summary</h2><b id="time"></b><div class="legend">${counts()}</div><p>Kya aap test submit karna chahte hain?</p><button id="yes">Yes, Submit</button> <button class="alt" id="no">No</button></div>`;
 $('#yes').onclick=result;$('#no').onclick=draw;clock();
}
function result(){
 clearInterval(tick);
 const tally=ix=>{const r=ix.filter(i=>ans[i]===Q[i].answer).length,s=ix.filter(i=>ans[i]===null).length,w=ix.length-r-s;return{r,w,s,score:(r-w*NEG).toFixed(2),n:ix.length}};
 const ids=Q.map((_,i)=>i),t=tally(ids);
 save('hist_'+user,[`${new Date().toLocaleDateString('en-IN')}: ${t.score} / ${t.n}`,...load('hist_'+user,[])].slice(0,5));
 app.innerHTML=`<div class="box scroll"><h2>Score Card: ${esc(user)}</h2><table><tr><th>Section</th><th>Sahi</th><th>Galat</th><th>Chhode</th><th>Score</th></tr>${[...SECS,'Total'].map(s=>{const x=s==='Total'?t:tally(ids.filter(i=>Q[i].section===s));return`<tr><td>${s}</td><td>${x.r}</td><td>${x.w}</td><td>${x.s}</td><td>${x.score}/${x.n}</td></tr>`}).join('')}</table></div>
 ${Q.map((q,i)=>`<div class="box"><h2>Q${i+1}. ${q.q}</h2>${ans[i]===null?'<p>Attempt nahi kiya</p>':''}${q.options.map((o,j)=>`<div class="rev ${j===q.answer?'ok':j===ans[i]?'bad':''}">${'ABCD'[j]}. ${o}${j===q.answer?' ✔ Sahi uttar':''}${j===ans[i]?' (aapka chunav)':''}</div>`).join('')}</div>`).join('')}<button id="home">Home</button>`;
 $('#home').onclick=home;scrollTo(0,0);
}
addEventListener('beforeunload',e=>{if(app.querySelector('#time'))e.preventDefault()});
fetch('questions.json').then(r=>r.json()).then(d=>{POOL=d;loginPage()}).catch(()=>app.textContent='questions.json load nahi hua. GitHub Pages ya local server par chalayein.');
if('serviceWorker' in navigator)navigator.serviceWorker.register('sw.js');
