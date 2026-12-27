firebase.initializeApp({apiKey:"AIzaSyAsSV2NvqEyXEk92xHNfi9MCPbQxPDvm8g",authDomain:"competitive-exams-by-kaushalji.firebaseapp.com",databaseURL:"https://competitive-exams-by-kaushalji-default-rtdb.firebaseio.com",projectId:"competitive-exams-by-kaushalji",storageBucket:"competitive-exams-by-kaushalji.firebasestorage.app",messagingSenderId:"951680951005",appId:"1:951680951005:web:30249188aed477c6e37134"});
const auth=firebase.auth(),db=firebase.database(),SYNC=['hist','stats','wrong','topic','srs','book','exam','pic'];
SPLIT[200]=[80,60,60];
TOPICS.push(...[['anupaat','Ratio','Total ko (a+b) se bhaag dein'],['chhoot','Discount','Mulya × (100 − chhoot) / 100'],['saath mein','Time & Work','ab / (a + b)'],['aayat','Area','Lambai × chaudai'],['chakravriddhi','Compound Interest','10% 2 saal = 21% badhat'],['Saral','Simplification','Pehle guna, phir jod'],['ulta','Word','Aakhri akshar se padhein'],['din baad','Calendar','Din ko 7 se bhaag, shesh jodein'],['ghadi','Clock','Har ghante ke beech 30°'],['akshar-mala','Alphabet','E5 J10 O15 T20 Y25'],['Agla ank','GP Series','Har pad ka anupaat dekhein'],['umar','Age','Pehle aaj ki umar nikaalein']].map(([r,n,t])=>[new RegExp(r),n,t]));
const push=()=>{const u=auth.currentUser;if(!u)return;db.ref('users/'+u.uid).set(JSON.stringify(Object.fromEntries(SYNC.map(k=>[k,get(k,null)])))).catch(()=>{});
 const st=get('stats',[]);if(st.length)db.ref('leaderboard/'+u.uid).set({name:(u.displayName||'Student').slice(0,30),score:Math.max(...st.map(s=>s.p))}).catch(()=>{})};
async function enter(u){
 user=u.email;
 try{const v=(await db.ref('users/'+u.uid).get()).val();if(v)for(const[k,x]of Object.entries(JSON.parse(v)))if(x!=null&&SYNC.includes(k))put(k,x)}catch{}
 home();
}
const off=auth.onAuthStateChanged(u=>{off();if(u&&POOL.length)enter(u)});
loginPage=function(){
 clearInterval(tick);if(auth.currentUser)return enter(auth.currentUser);
 const code=Math.random().toString(36).slice(2,7).toUpperCase().replace(/[O0]/g,'K');let pic='';
 app.innerHTML=`<div class="box narrow"><img class="logo" src="icon-192.png" alt=""><h2>Candidate Login</h2><input type="email" id="u" placeholder="Email" autocomplete="username"><input type="password" id="p" placeholder="Password (6+)" autocomplete="current-password"><p class="err" id="e" role="status"></p><button id="in">Login</button> <button class="alt" id="fp">Password bhool gaye?</button>
 <details><summary>Naya registration</summary><input type="text" id="nm" placeholder="Aapka naam" maxlength="30"><label>Photo (optional)<input type="file" id="ph" accept="image/*"></label><canvas id="cv" width="170" height="46"></canvas><input type="text" id="cap" placeholder="Captcha likhein"><button id="reg">Account banayein</button></details></div>`;
 const g=$('#cv').getContext('2d');g.fillStyle='#e8efff';g.fillRect(0,0,170,46);g.font='bold 26px monospace';g.fillStyle='#1e3a8a';[...code].forEach((c,i)=>{g.save();g.translate(18+i*30,32);g.rotate(Math.random()*.6-.3);g.fillText(c,0,0);g.restore()});
 for(let i=0;i<6;i++){g.strokeStyle='#f59e0b';g.beginPath();g.moveTo(0,Math.random()*46);g.lineTo(170,Math.random()*46);g.stroke()}
 $('#ph').onchange=async e=>{try{const b=await createImageBitmap(e.target.files[0]),c=document.createElement('canvas'),m=Math.min(b.width,b.height);c.width=c.height=128;c.getContext('2d').drawImage(b,(b.width-m)/2,(b.height-m)/2,m,m,0,0,128,128);pic=c.toDataURL('image/jpeg',.8)}catch{}};
 const fail=x=>$('#e')&&($('#e').textContent='Nahi ho paya: '+(x.code||x.message));
 const mail=()=>$('#u').value.trim().toLowerCase();
 $('#in').onclick=()=>auth.signInWithEmailAndPassword(mail(),$('#p').value).then(r=>enter(r.user)).catch(fail);
 $('#reg').onclick=async()=>{
  if($('#cap').value.trim().toUpperCase()!==code)return $('#e').textContent='Captcha galat hai.';
  const name=$('#nm').value.trim()||'Student';
  try{const r=await auth.createUserWithEmailAndPassword(mail(),$('#p').value);await r.user.updateProfile({displayName:name});user=r.user.email;if(pic)put('pic',pic);home()}catch(x){fail(x)}
 };
 $('#fp').onclick=()=>auth.sendPasswordResetEmail(mail()).then(()=>$('#e').textContent='Reset link email par bhej diya.').catch(fail);
};
let tab='Test';
const home3=home;
home=function(){
 home3();push();
 const u=auth.currentUser;$('.hero h2').textContent='Namaste, '+(u?.displayName||'Student');
 $('#out').onclick=()=>auth.signOut().then(loginPage);
 app.insertAdjacentHTML('beforeend','<div class="box"><h2>Leaderboard</h2><div id="lb">Load ho raha hai…</div></div><nav class="dock">'+['Test','Practice','Analysis','More'].map(t=>`<button data-tab="${t}">${t}</button>`).join('')+'</nav>');
 const group=el=>{const h=el.querySelector('h2')?.textContent||el.textContent;return el.matches('.hero,.dock')?'':/mock|adhoora/.test(h)?'Test':/practice|khojein/i.test(h)?'Practice':/trend|accuracy|Trophy|Pichhle|Leader/.test(h)?'Analysis':'More'};
 const show=()=>{[...app.children].forEach(el=>{const x=group(el);el.hidden=x&&x!==tab});all('[data-tab]',b=>b.classList.toggle('on',b.dataset.tab===tab))};
 all('[data-tab]',b=>b.onclick=()=>{tab=b.dataset.tab;show();scrollTo(0,0)});show();
 db.ref('leaderboard').orderByChild('score').limitToLast(20).get().then(s=>{const rows=[];s.forEach(c=>{rows.unshift(c.val())});if($('#lb'))$('#lb').innerHTML=rows.map((r,i)=>`<p>${i+1}. ${esc(r.name)} <b>${+r.score}%</b></p>`).join('')||'Abhi koi score nahi.'}).catch(()=>{if($('#lb'))$('#lb').textContent='Leaderboard load nahi hua.'});
};
const result3=result;
result=function(){result3();push()};
const ERR={'auth/password-does-not-meet-requirements':'Password mein neeche likhi sabhi shartein poori karein.','auth/email-already-in-use':'Is email se account pehle se hai. Login karein.','auth/invalid-credential':'Email ya password galat hai.','auth/invalid-email':'Email sahi nahi hai.','auth/missing-email':'Pehle email likhein.','auth/too-many-requests':'Bahut koshish ho gayi. Thodi der baad try karein.','auth/network-request-failed':'Internet check karein.','auth/operation-not-allowed':'Yeh login tareeka Firebase console mein ON nahi hai.','auth/unauthorized-domain':'Is website ka domain Firebase mein jodein.'};
const RULES=[[/.{8,}/,'8+ akshar'],[/[A-Z]/,'Bada akshar (A-Z)'],[/[a-z]/,'Chhota akshar (a-z)'],[/\d/,'Number (0-9)'],[/[^A-Za-z0-9]/,'Chinh (@#!$)']];
let mode='in';
loginPage=function(){
 clearInterval(tick);if(auth.currentUser)return enter(auth.currentUser);
 const reg=mode==='reg';let pic='',code='';
 app.innerHTML=`<div class="box narrow"><img class="logo" src="icon-192.png" alt=""><h2>${reg?'Naya account banayein':'Candidate Login'}</h2>
 <div class="switch"><button data-m="in" class="${reg?'alt':''}">Login</button><button data-m="reg" class="${reg?'':'alt'}">Registration</button></div>
 ${reg?'<input type="text" id="nm" placeholder="Poora naam" maxlength="30" autocomplete="name">':''}
 <input type="email" id="u" placeholder="Email" autocomplete="email">
 <input type="password" id="p" placeholder="Password" autocomplete="${reg?'new':'current'}-password">
 ${reg?`<div class="rules">${RULES.map(r=>`<span>${r[1]}</span>`).join('')}</div><input type="password" id="p2" placeholder="Password dobara likhein" autocomplete="new-password">`:''}
 <label class="show"><input type="checkbox" id="sh"> Password dikhayein</label>
 ${reg?'<label class="show">Photo (optional)<input type="file" id="ph" accept="image/*"></label><div id="pv"></div><canvas id="cv" width="170" height="46" aria-label="Captcha"></canvas> <button class="alt" id="rc">Naya code</button><input type="text" id="cap" placeholder="Captcha likhein" autocomplete="off">':''}
 <p class="err" id="e" role="status"></p><button class="wide" id="ok">${reg?'Account banayein':'Login'}</button>
 <button class="alt wide" id="gg">Google se login</button>${reg?'':'<button class="link" id="fp">Password bhool gaye?</button>'}</div>`;
 const say=m=>$('#e')&&($('#e').textContent=m),fail=x=>say(ERR[x.code]||'Nahi ho paya: '+(x.code||x.message));
 const mail=()=>$('#u').value.trim().toLowerCase();
 all('[data-m]',b=>b.onclick=()=>{mode=b.dataset.m;loginPage()});
 $('#sh').onchange=e=>all('#p,#p2',i=>i.type=e.target.checked?'text':'password');
 $('#gg').onclick=()=>auth.signInWithPopup(new firebase.auth.GoogleAuthProvider()).then(r=>enter(r.user)).catch(fail);
 app.querySelector('.narrow').onkeydown=e=>{if(e.key==='Enter'&&e.target.tagName==='INPUT')$('#ok').click()};
 if(!reg){
  $('#ok').onclick=()=>auth.signInWithEmailAndPassword(mail(),$('#p').value).then(r=>enter(r.user)).catch(fail);
  $('#fp').onclick=()=>auth.sendPasswordResetEmail(mail()).then(()=>say('Reset link email par bhej diya.')).catch(fail);
  return;
 }
 const draw1=()=>{code=Array.from({length:5},()=>'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'[Math.random()*32|0]).join('');const g=$('#cv').getContext('2d');g.fillStyle='#e8efff';g.fillRect(0,0,170,46);g.font='bold 26px monospace';g.fillStyle='#1e3a8a';[...code].forEach((c,i)=>g.fillText(c,14+i*31,30+Math.random()*8));g.strokeStyle='#f59e0b';for(let i=0;i<6;i++){g.beginPath();g.moveTo(0,Math.random()*46);g.lineTo(170,Math.random()*46);g.stroke()}};
 draw1();$('#rc').onclick=draw1;
 $('#p').oninput=e=>app.querySelectorAll('.rules span').forEach((s,i)=>s.classList.toggle('ok',RULES[i][0].test(e.target.value)));
 $('#ph').onchange=async e=>{try{const b=await createImageBitmap(e.target.files[0]),c=document.createElement('canvas'),m=Math.min(b.width,b.height);c.width=c.height=128;c.getContext('2d').drawImage(b,(b.width-m)/2,(b.height-m)/2,m,m,0,0,128,128);pic=c.toDataURL('image/jpeg',.8);$('#pv').innerHTML=`<img class="av" alt="Photo preview" src="${pic}">`}catch{say('Photo nahi khul payi.')}};
 $('#ok').onclick=async()=>{
  const name=$('#nm').value.trim(),p=$('#p').value;
  if(name.length<2)return say('Apna naam likhein.');
  if(!RULES.every(r=>r[0].test(p)))return say(ERR['auth/password-does-not-meet-requirements']);
  if(p!==$('#p2').value)return say('Dono password alag hain.');
  if($('#cap').value.trim().toUpperCase()!==code)return say('Captcha galat hai.');
  $('#ok').disabled=true;
  try{const r=await auth.createUserWithEmailAndPassword(mail(),p);await r.user.updateProfile({displayName:name});user=r.user.email;if(pic)put('pic',pic);mode='in';home()}catch(x){fail(x);if($('#ok'))$('#ok').disabled=false}
 };
};
ERR['auth/wrong-password']='Password galat hai.';ERR['auth/popup-closed-by-user']='Google window band ho gayi.';
const login5=loginPage;
loginPage=function(){
 login5();if(auth.currentUser||mode!=='in')return;
 $('#u').value=load('lastmail','');
 $('#fp').insertAdjacentHTML('afterend','<button class="link" id="fu">Email / user name bhool gaye?</button>');
 $('#fu').onclick=()=>$('#e').textContent='Aapka user name hi aapka email hai. Gmail mein "competitive-exams-by-kaushalji" search karein, ya "Google se login" try karein.';
};
const home5=home;
home=function(){
 home5();const u=auth.currentUser;if(!u)return;
 save('lastmail',u.email);
 const hero=$('.hero .av');if(!hero&&u.photoURL){const im=new Image();im.src=u.photoURL;im.className='av';im.alt='Profile photo';$('.hero').prepend(im)}
 const google=!u.providerData.some(p=>p.providerId==='password');
 $('.dock').insertAdjacentHTML('beforebegin',`<div class="box" id="prof"><h2>Meri profile</h2><p>${esc(u.email)}</p><span id="pimg"></span>
 <label class="show">Naam<input type="text" id="pn" maxlength="30" value="${esc(u.displayName||'')}"></label><button id="ps">Naam save karein</button>
 <label class="show">Photo badlein<input type="file" id="pf" accept="image/*"></label><button class="alt" id="pr">Photo hatayein</button>
 ${google?'':'<button class="alt" id="pw">Password reset link bhejein</button>'}
 <details><summary>Account delete karein</summary><p>Aapka account, score aur cloud data hamesha ke liye mit jayega.</p>${google?'':'<input type="password" id="dp" placeholder="Password likhein">'}<input type="text" id="dc" placeholder="DELETE likhein"><button class="danger" id="del">Account delete karein</button></details><p class="err" id="pm" role="status"></p></div>`);
 $('#prof').hidden=tab!=='More';
 $('#pimg').innerHTML='<span></span>';avatar($('#pimg span'));
 const say=m=>$('#pm')&&($('#pm').textContent=m),fail=x=>say(ERR[x.code]||'Nahi ho paya: '+(x.code||x.message));
 $('#ps').onclick=()=>{const n=$('#pn').value.trim();if(n.length<2)return say('Naam likhein.');u.updateProfile({displayName:n}).then(home).catch(fail)};
 $('#pf').onchange=async e=>{try{const b=await createImageBitmap(e.target.files[0]),c=document.createElement('canvas'),m=Math.min(b.width,b.height);c.width=c.height=128;c.getContext('2d').drawImage(b,(b.width-m)/2,(b.height-m)/2,m,m,0,0,128,128);put('pic',c.toDataURL('image/jpeg',.8));home()}catch{say('Photo nahi khul payi.')}};
 $('#pr').onclick=()=>{put('pic','');home()};
 if(!google)$('#pw').onclick=()=>auth.sendPasswordResetEmail(u.email).then(()=>say('Link bhej diya. Spam folder bhi dekhein.')).catch(fail);
 $('#del').onclick=async()=>{
  if($('#dc').value.trim()!=='DELETE')return say('Pakka karne ke liye DELETE likhein.');
  $('#del').disabled=true;
  try{
   if(google)await u.reauthenticateWithPopup(new firebase.auth.GoogleAuthProvider());
   else await u.reauthenticateWithCredential(firebase.auth.EmailAuthProvider.credential(u.email,$('#dp').value));
   await db.ref('users/'+u.uid).remove();await db.ref('leaderboard/'+u.uid).remove();await u.delete();
   try{[...SYNC,'run'].forEach(k=>localStorage.removeItem(k+'_'+user));localStorage.removeItem('lastmail')}catch{}
   mode='reg';loginPage();$('#e').textContent='Account delete ho gaya.';
  }catch(x){fail(x);if($('#del'))$('#del').disabled=false}
 };
};
