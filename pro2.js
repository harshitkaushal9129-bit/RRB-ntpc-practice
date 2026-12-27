const TOPICS=[[/% kitna/,'Percentage','x ka p% = x × p / 100'],[/ausat/,'Average','Lagataar 5 sankhyaon ka ausat = beech wali sankhya'],[/byaaj/,'Simple Interest','SI = P × R × T / 100'],[/Laabh/,'Profit','Laabh% = (SP − CP) / CP × 100'],[/train/,'Speed','km/h × 5/18 = m/s; samay = lambai / speed'],[/LCM/,'LCM','LCM = a × b / HCF'],[/Agla pad/,'Series','Lagataar padon ka antar dekhein'],[/ka code/,'Coding','Har akshar ka sthaan antar ginein'],[/daayein/,'Direction','4 baar daayein = wahi disha'],[/Line mein/,'Ranking','Kul = aage se + peeche se − 1'],[/ :: /,'Analogy','Pehle jode ka rishta doosre par lagayein'],[/Alag/,'Odd one','Teen varg (square) hain, ek nahi']];
const info=q=>(q.section!=='General Awareness'&&TOPICS.find(t=>t[0].test(q.q)))||[0,'GK',''];
const get=(k,d)=>load(k+'_'+user,d),put=(k,v)=>save(k+'_'+user,v);
function record(q,ok){
 const t=get('topic',{}),n=info(q)[1];t[n]=t[n]||[0,0];t[n][0]+=ok?1:0;t[n][1]++;put('topic',t);
 const s=get('srs',{}),k=qkey(q),box=ok?(s[k]?.box??-1)+1:0;
 if(!ok||s[k])s[k]={box,due:Date.now()+[1,3,7,15][Math.min(box,3)]*864e5};put('srs',s);
}
function beep(f){if(prefs.mute)return;try{const a=beep.a||(beep.a=new AudioContext()),o=a.createOscillator(),g=a.createGain();g.gain.value=.05;o.frequency.value=f;o.connect(g).connect(a.destination);o.start();o.stop(a.currentTime+.12)}catch{}navigator.vibrate?.(40)}
function avatar(el){const p=get('pic','');if(!el||!String(p).startsWith('data:image/'))return;const im=new Image();im.src=p;im.alt='Profile photo';im.className='av';el.replaceWith(im)}
const login1=loginPage;
loginPage=function(){
 login1();
 const code=Array.from({length:5},()=>'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'[Math.random()*32|0]).join('');
 const reg=$('#reg'),make=reg.onclick;let pic='';
 $('.box h2').insertAdjacentHTML('beforebegin','<img class="logo" src="icon-192.png" alt="">');
 $('#e').insertAdjacentHTML('beforebegin','<fieldset><legend>Sirf naye registration ke liye</legend><label>Photo (optional)<input type="file" id="ph" accept="image/*"></label><canvas id="cv" width="170" height="46"></canvas> <button class="alt" id="rc">Naya code</button><input type="text" id="cap" placeholder="Captcha likhein" autocomplete="off"></fieldset>');
 const g=$('#cv').getContext('2d');g.fillStyle='#e6effa';g.fillRect(0,0,170,46);
 for(let i=0;i<8;i++){g.strokeStyle=`hsl(${i*45} 60% 55%)`;g.beginPath();g.moveTo(Math.random()*170,0);g.lineTo(Math.random()*170,46);g.stroke()}
 g.font='bold 26px monospace';g.fillStyle='#0b3d6e';[...code].forEach((c,i)=>{g.save();g.translate(20+i*30,32);g.rotate(Math.random()*.6-.3);g.fillText(c,0,0);g.restore()});
 $('#rc').onclick=loginPage;
 $('#ph').onchange=async e=>{try{const b=await createImageBitmap(e.target.files[0]),c=document.createElement('canvas'),m=Math.min(b.width,b.height);c.width=c.height=128;c.getContext('2d').drawImage(b,(b.width-m)/2,(b.height-m)/2,m,m,0,0,128,128);pic=c.toDataURL('image/jpeg',.8)}catch{$('#e').textContent='Photo nahi khul payi.'}};
 reg.onclick=async()=>{
  if($('#cap').value.trim().toUpperCase()!==code){$('#e').textContent='Captcha galat hai.';return}
  const u=$('#u').value.trim().toLowerCase();user=null;await make();if(user===u&&pic){put('pic',pic);home()}
 };
};
practice=function(list,sudden){
 const set=mix(list);let i=0,right=0;
 if(!set.length)return alertBox('Abhi koi sawaal nahi hai.');
 const end2=()=>{app.innerHTML=`<div class="box narrow"><h2>Khatam</h2><p>${right} sahi</p><button id="h">Home</button></div>`;$('#h').onclick=home};
 const show=()=>{
  if(i>=set.length)return end2();
  const q=set[i],marks=get('book',[]);
  app.innerHTML=`<div class="meter"><i style="width:${i/set.length*100}%"></i></div><div class="box"><h2>${i+1}/${set.length}: ${q.q}</h2>${q.options.map((o,j)=>`<button class="rev pick" data-j="${j}">${'ABCD'[j]}. ${o}</button>`).join('')}<p id="fb" role="status"></p><div class="chips"><button class="alt" id="half">50-50</button><button class="alt" id="say">Suniye</button><button class="alt" id="bm">${marks.includes(qkey(q))?'Bookmark hatayein':'Bookmark'}</button></div><div class="row"><button class="alt" id="h">Home</button><button id="nx">Next</button></div></div>`;
  all('[data-j]',b=>b.onclick=()=>{
   const ok=+b.dataset.j===q.answer;all('[data-j]',x=>x.disabled=true);b.classList.add(ok?'ok':'bad');$(`[data-j="${q.answer}"]`).classList.add('ok');
   if(ok)right++;beep(ok?880:220);record(q,ok);
   const w=new Set(get('wrong',[]));ok?w.delete(qkey(q)):w.add(qkey(q));put('wrong',[...w]);
   $('#fb').textContent=(ok?'Sahi! ':'Galat. ')+(info(q)[2]?'Trick: '+info(q)[2]:'');
   if(!ok&&sudden)$('#nx').onclick=end2;
  });
  $('#half').onclick=e=>{mix([0,1,2,3].filter(j=>j!==q.answer)).slice(0,2).forEach(j=>$(`[data-j="${j}"]`).hidden=true);e.target.disabled=true};
  $('#say').onclick=()=>{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(q.q+'. '+q.options.join(', '));u.lang='hi-IN';speechSynthesis.speak(u)};
  $('#bm').onclick=e=>{const s=new Set(get('book',[])),k=qkey(q);s.has(k)?s.delete(k):s.add(k);put('book',[...s]);e.target.textContent=s.has(k)?'Bookmark hatayein':'Bookmark'};
  $('#nx').onclick=()=>{i++;show()};$('#h').onclick=home;
 };
 show();
};
function alertBox(m){app.insertAdjacentHTML('afterbegin',`<p class="box" role="status">${m}</p>`);scrollTo(0,0)}
function drill(){
 let score=0,a;const stop=Date.now()+60000;
 app.innerHTML='<div class="box narrow"><h2>Speed maths: 60 second</h2><h2 id="dq"></h2><input type="text" inputmode="numeric" id="da"><p id="ds"></p><button id="h">Home</button></div>';
 const next=()=>{const x=2+Math.random()*24|0,y=2+Math.random()*11|0;a=x*y;$('#dq').textContent=`${x} × ${y} = ?`;$('#da').value=''};
 $('#da').oninput=e=>{if(Date.now()<stop&&+e.target.value===a){score++;beep(880);next()}};
 const box=$('#dq'),t=setInterval(()=>{if(!box.isConnected)return clearInterval(t);const s=Math.ceil((stop-Date.now())/1000);$('#ds').textContent=s>0?`${s}s, score ${score}`:`Samay khatam! Score ${score}`;if(s<=0){$('#da').disabled=true;clearInterval(t)}},250);
 $('#h').onclick=home;next();
}
const home2=home;
home=function(){
 home2();
 const t=get('topic',{}),st=get('stats',[]),srs=get('srs',{}),books=get('book',[]),due=POOL.filter(q=>srs[qkey(q)]?.due<=Date.now());
 const badges=[[st.length>=1,'Pehla test'],[st.length>=10,'10 test'],[st.some(s=>s.p>=75),'75% paar'],[st.some(s=>s.acc===100),'100% accuracy']];
 const days=Math.ceil((new Date(get('exam',''))-Date.now())/864e5);
 $('#out').insertAdjacentHTML('beforebegin',`<div class="box"><h2>Aur practice</h2><div class="sets"><button id="due">Aaj ka revision (${due.length})</button><button id="book">Bookmarks (${books.length})</button><button id="sd">Sudden death</button><button id="dr">Speed maths</button></div>
 <h2>Topic-wise</h2><div class="chips">${TOPICS.map(x=>x[1]).concat('GK').map(n=>`<button class="alt" data-t="${n}">${n}</button>`).join('')}</div></div>
 <div class="box"><h2>Topic accuracy (kamzor pehle)</h2>${Object.entries(t).sort((a,b)=>a[1][0]/a[1][1]-b[1][0]/b[1][1]).map(([n,[r,c]])=>`<p>${esc(n)}: ${Math.round(r/c*100)}%</p><div class="meter"><i style="width:${r/c*100}%"></i></div>`).join('')||'<p>Test dene ke baad yahan dikhega.</p>'}</div>
 <div class="box"><h2>Trophy</h2><div class="chips">${badges.map(([on,n])=>`<span class="badge${on?' on':''}">🏆 ${n}</span>`).join('')}</div>
 <label>Exam date <input type="date" id="ex"></label> <b>${days>0?days+' din baaki':''}</b></div>
 <div class="box"><h2>Sawaal khojein</h2><input type="text" id="find" placeholder="Jaise: LCM, nadi"><div id="found"></div></div>
 <div class="box chips"><button id="share">Score share</button><button id="bk">Backup</button><label>Restore <input type="file" id="rs" accept=".json"></label></div>`);
 $('.hero').insertAdjacentHTML('afterbegin','<span></span>');avatar($('.hero span'));
 $('#due').onclick=()=>practice(due);$('#book').onclick=()=>practice(POOL.filter(q=>books.includes(qkey(q))));
 $('#sd').onclick=()=>practice(POOL,true);$('#dr').onclick=drill;
 all('[data-t]',b=>b.onclick=()=>practice(POOL.filter(q=>info(q)[1]===b.dataset.t)));
 $('#ex').value=get('exam','');$('#ex').onchange=e=>{put('exam',e.target.value);home()};
 $('#find').oninput=e=>{const s=e.target.value.trim().toLowerCase();$('#found').innerHTML=s.length<2?'':POOL.filter(q=>q.q.toLowerCase().includes(s)).slice(0,10).map(q=>`<div class="rev">${q.q}<br><b>${q.options[q.answer]}</b></div>`).join('')};
 $('#share').onclick=()=>{const text=`Mera RRB NTPC practice best score: ${st.length?Math.max(...st.map(s=>s.p)):0}%`;if(navigator.share)navigator.share({text}).catch(()=>{});else open('https://wa.me/?text='+encodeURIComponent(text))};
 const KEYS=['hist','stats','wrong','topic','srs','book','exam','pic'];
 $('#bk').onclick=()=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(Object.fromEntries(KEYS.map(k=>[k,get(k,null)])))]));a.download='ntpc-backup.json';a.click()};
 $('#rs').onchange=async e=>{try{const d=JSON.parse(await e.target.files[0].text());if(d.stats)d.stats=d.stats.map(s=>({p:+s.p||0,acc:+s.acc||0}));KEYS.forEach(k=>{if(d[k]!=null)put(k,d[k])});home()}catch{alertBox('Backup file sahi nahi hai.')}};
};
const result2=result;
result=function(){
 Q.forEach((q,i)=>{if(ans[i]!==null)record(q,ans[i]===q.answer)});
 const lost=(Q.filter((q,i)=>ans[i]!==null&&ans[i]!==q.answer).length*NEG).toFixed(2);
 result2();
 app.firstElementChild.insertAdjacentHTML('beforeend',`<p>Negative marking se kate: <b>${lost}</b></p>`);
 if(!matchMedia('(prefers-reduced-motion:reduce)').matches)for(let i=0;i<40;i++){const c=document.createElement('i');c.className='confetti';c.style.cssText=`left:${Math.random()*100}vw;background:hsl(${i*37} 80% 55%);animation-delay:${Math.random()}s`;document.body.append(c);setTimeout(()=>c.remove(),3500)}
};
const draw2=draw;
draw=function(){
 draw2();avatar($('.who span'));
 let x=null;const qa=$('.qa');
 qa.ontouchstart=e=>x=e.touches[0].clientX;
 qa.ontouchend=e=>{const d=e.changedTouches[0].clientX-x;if(Math.abs(d)>80)go(cur+(d<0?1:-1))};
};
addEventListener('keydown',e=>{if(!app.querySelector('.qa'))return;const o=app.querySelectorAll('[name=o]')[+e.key-1];if(o)o.click();else if(e.key==='Enter'&&e.target.tagName!=='BUTTON')$('#next').click()});
tools.insertAdjacentHTML('beforeend','<button id="snd">Sound</button><button id="pom">Pomodoro</button><input type="color" id="acc" aria-label="Theme rang" value="#0b3d6e">');
document.getElementById('snd').onclick=e=>{prefs.mute=!prefs.mute;save('prefs',prefs);e.target.textContent=prefs.mute?'Sound off':'Sound'};
const paint=c=>{document.body.style.setProperty('--navy',c);document.querySelector('header').style.background=c};
document.getElementById('acc').oninput=e=>{prefs.color=e.target.value;save('prefs',prefs);paint(prefs.color)};
if(prefs.color){paint(prefs.color);document.getElementById('acc').value=prefs.color}
let pomo;document.getElementById('pom').onclick=e=>{const b=e.target;if(pomo){clearInterval(pomo);pomo=null;b.textContent='Pomodoro';return}const stop=Date.now()+15e5;pomo=setInterval(()=>{const s=Math.max(0,Math.round((stop-Date.now())/1000));b.textContent=s?`${s/60|0}:${String(s%60).padStart(2,'0')}`:'Break lijiye!';if(!s){clearInterval(pomo);pomo=null;beep(600)}},500)};
