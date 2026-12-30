/* ============================================================
   ЗВЕЗДОЧЁТ — ЕДИНЫЙ КАБИНЕТ РОДИТЕЛЯ (152-ФЗ), ПРОФИЛИ ДЕТЕЙ
   И ОБЛАЧНАЯ СИНХРОНИЗАЦИЯ ВСЕХ ПРЕДМЕТОВ (Yandex Cloud РФ)
   ------------------------------------------------------------
   • Работает в паре с learning/server (YDB serverless, ru-central1).
   • Разделяет прогресс ВСЕХ предметов между детьми на одном устройстве:
     - Математика: ol5progress_<childId> + ol5account (класс 3 / 5 / 6)
     - Китайский:  hanzi-hero-v1 <-> zv-slot-<childId>-zh
     - Английский: zv-english-v1 <-> zv-slot-<childId>-en
     - Хаб/Карта:  zv-hub-v1     <-> zv-slot-<childId>-hub
   • Восстановление китайского из hanzi-hero-v1-backup + экспорт/импорт.
   ============================================================ */
(function(global){
'use strict';

const KEY='zv_auth_v1';
const DOC_VER='2026-11-17';
const MAX_CHILDREN=5;
const AVATARS=['🦊','🦁','🚀','🐼','🦉','⭐','🐱','🤖','🦄','🐬'];
const EMAIL_RE=/^[^\s@]{1,64}@[^\s@]{1,190}\.[^\s@]{2,}$/;
const PROD_API='https://d5d0d97jep1e65l7t891.c9rejyzt.apigw.yandexcloud.net/api';
const ERR_MSG={
  email_invalid:'Введите корректный email.',
  password_weak:'Пароль должен быть не короче 8 символов.',
  adult_required:'По закону 152-ФЗ регистрировать кабинет может только родитель (18+).',
  consent_required:'Нужно согласие на обработку персональных данных.',
  offer_required:'Нужно принять условия оферты.',
  email_taken:'Этот email уже зарегистрирован. Переключитесь на вкладку «Вход».',
  wrong_credentials:'Неверный email или пароль.',
  too_many_attempts:'Слишком много неверных попыток. Подождите 15 минут.',
  too_many_children:'Можно добавить не больше 5 профилей детей.',
  no_session:'Сессия истекла — пожалуйста, войдите снова.',
  code_invalid:'Неверный или истёкший код. Создайте новый код в том браузере, где вы уже вошли.'
};

function apiBase(){
  if(global.ZV_API_URL)return String(global.ZV_API_URL).replace(/\/+$/,'');
  try{if(global.location&&global.location.origin==='https://aleksarulezzz.ru')return PROD_API}catch(e){}
  return '';
}
function lsGet(k,d){try{const v=localStorage.getItem(k);return v?JSON.parse(v):d}catch(e){return d}}
function lsSet(k,v){try{if(v==null)localStorage.removeItem(k);else localStorage.setItem(k,JSON.stringify(v))}catch(e){}}
function load(){return lsGet(KEY,null)||{users:{},session:null}}
function save(db){lsSet(KEY,db)}
function rid(n=8){let s='';for(let i=0;i<n;i++)s+=Math.floor(Math.random()*36).toString(36);return s+Date.now().toString(36).slice(-4)}

async function hashPw(pw,salt){
  const raw=`${salt}:${pw}`;
  try{
    if(global.crypto&&global.crypto.subtle){
      const buf=await global.crypto.subtle.digest('SHA-256',new TextEncoder().encode(raw));
      return Array.from(new Uint8Array(buf)).map(b=>b.toString(16).padStart(2,'0')).join('');
    }
  }catch(e){}
  let h=2166136261;for(let i=0;i<raw.length;i++){h^=raw.charCodeAt(i);h=Math.imul(h,16777619)}
  return (h>>>0).toString(16).padStart(8,'0');
}

async function apiCall(method,path,body,token){
  const base=apiBase();if(!base)return null;
  const headers={'Content-Type':'application/json'};
  if(token)headers['Authorization']='Bearer '+token;
  const res=await fetch(base+path,{method,headers,body:body?JSON.stringify(body):undefined});
  const data=await res.json().catch(()=>({}));
  if(!res.ok)throw new Error(ERR_MSG[data.error]||data.error||'Ошибка связи с сервером.');
  return data;
}

function getSession(){
  const db=load();
  if(!db.session)return null;
  const u=db.users[db.session.email];
  if(!u)return null;
  return {user:u,token:db.session.token||null,activeChildId:db.session.activeChildId||null};
}

function activeChild(){
  const s=getSession();if(!s)return null;
  const list=s.user.children||[];
  return list.find(c=>c.childId===s.activeChildId)||list[0]||null;
}

/* ---------- слоты предметов для каждого ребёнка ---------- */
const slotKey=(cid,subj)=>`zv-slot-${cid}-${subj}`;

function readActiveAll(cid){
  return {
    math:lsGet('ol5progress_'+cid,null),
    zh:lsGet('hanzi-hero-v1',null),
    en:lsGet('zv-english-v1',null),
    hub:lsGet('zv-hub-v1',null)
  };
}

function resolveHeroId(raw){
  return (global.ZV_HEROES&&global.ZV_HEROES.resolveId)?global.ZV_HEROES.resolveId(raw):String(raw||'dragon');
}

function writeChildToActive(child){
  if(!child)return;
  const cid=child.childId;
  const heroId=resolveHeroId(child.avatar);
  const heroObj=(global.ZV_HEROES&&global.ZV_HEROES.get)?global.ZV_HEROES.get(heroId):{id:heroId,name:child.nick,emoji:'⭐'};

  // 1. Математика: аккаунт, единый герой и класс
  lsSet('ol5account',{id:cid,name:child.nick,avatar:heroObj.emoji||'⭐',heroId,grade:child.grade});
  const mKey='ol5progress_'+cid;
  const mp=lsGet(mKey,{})||{};
  mp.v30=mp.v30&&typeof mp.v30==='object'?mp.v30:{};
  mp.v30.grade=child.grade;
  if(!mp.v30.track){
    mp.v30.track=child.grade===3?'grade3':child.grade===6?'grade6':'school';
  }else if(child.grade===3)mp.v30.track='grade3';
  else if(child.grade===6)mp.v30.track='grade6';
  else if(child.grade===5&&(mp.v30.track==='grade3'||mp.v30.track==='grade6'))mp.v30.track='school';
  lsSet(mKey,mp);

  // 2. Китайский: подхватывает того же 3D-героя и имя ребёнка (без повторного выбора!)
  const zh=lsGet(slotKey(cid,'zh'),null);
  if(zh){
    zh.child=child.nick;
    zh.heroId=heroId;
    if(!zh.heroName)zh.heroName=heroObj.name||child.nick;
    lsSet('hanzi-hero-v1',zh);
    lsSet('hanzi-hero-v1-backup',zh);
  }else{
    const freshZh={child:child.nick,heroId,heroName:heroObj.name||child.nick,xp:0,coins:0,energy:100,streak:0,bestStreak:0,freezes:1,words:{},days:{},bosses:{},stories:{},events:{},owned:[],eq:{},ach:[],settings:{rate:0.7,newPerSession:4,allOpen:false,speak:true,step:0}};
    lsSet('hanzi-hero-v1',freshZh);
    lsSet('hanzi-hero-v1-backup',null);
  }

  // 3. Английский
  const en=lsGet(slotKey(cid,'en'),null);
  const enDefGrade=child.grade===6?6:child.grade===5?5:child.grade===3?3:2;
  if(en){
    if(!en.grade||en.grade<enDefGrade)en.grade=enDefGrade;
    en.placed=true;
    lsSet('zv-english-v1',en);
  }else{
    lsSet('zv-english-v1',{units:{},xp:0,days:{},grade:enDefGrade,placed:true});
  }

  // 4. Хаб / Звёздная карта
  const hb=lsGet(slotKey(cid,'hub'),null);
  lsSet('zv-hub-v1',hb?{...hb,avatar:heroId}:{avatar:heroId,game:{best:null,plays:{}},seen:[]});
}

async function saveCurrentChild(syncCloud=true){
  const s=getSession(),ch=activeChild();
  if(!s||!ch)return;
  const cid=ch.childId;
  const cur=readActiveAll(cid);
  if(cur.zh)lsSet(slotKey(cid,'zh'),cur.zh);
  if(cur.en)lsSet(slotKey(cid,'en'),cur.en);
  if(cur.hub)lsSet(slotKey(cid,'hub'),cur.hub);
  if(syncCloud&&s.token&&apiBase()){
    for(const subj of ['math','zh','en','hub']){
      if(cur[subj]){
        try{await apiCall('PUT',`/progress/${cid}/${subj}`,{data:cur[subj]},s.token)}catch(e){}
      }
    }
  }
}

async function pullChildFromCloud(cid,token){
  if(!cid||!token||!apiBase())return;
  try{
    const r=await apiCall('GET',`/progress/${cid}`,null,token);
    const pr=(r&&r.progress)||{};
    if(pr.math&&pr.math.data)lsSet('ol5progress_'+cid,pr.math.data);
    if(pr.zh&&pr.zh.data)lsSet(slotKey(cid,'zh'),pr.zh.data);
    if(pr.en&&pr.en.data)lsSet(slotKey(cid,'en'),pr.en.data);
    if(pr.hub&&pr.hub.data)lsSet(slotKey(cid,'hub'),pr.hub.data);
  }catch(e){}
}

/* ---------- авторизация 152-ФЗ ---------- */
async function register({email,password,adult,consentPd,acceptOffer,marketing}){
  email=String(email||'').trim().toLowerCase();
  if(!EMAIL_RE.test(email))throw new Error(ERR_MSG.email_invalid);
  if(typeof password!=='string'||password.length<8)throw new Error(ERR_MSG.password_weak);
  if(adult!==true)throw new Error(ERR_MSG.adult_required);
  if(consentPd!==true)throw new Error(ERR_MSG.consent_required);
  if(acceptOffer!==true)throw new Error(ERR_MSG.offer_required);

  let token=null,cloudUser=null;
  if(apiBase()){
    const r=await apiCall('POST','/register',{email,password,adult:true,consentPd:true,acceptOffer:true,marketing:!!marketing});
    token=r.token;cloudUser=r.user;
  }
  const db=load();
  if(!apiBase()&&db.users[email])throw new Error(ERR_MSG.email_taken);
  const salt=rid(8),pwHash=await hashPw(password,salt),t=Date.now();
  const consents=[
    {kind:'adult_18',version:DOC_VER,ts:t},
    {kind:'pd_consent',version:DOC_VER,ts:t},
    {kind:'offer',version:DOC_VER,ts:t}
  ];
  if(marketing)consents.push({kind:'marketing',version:DOC_VER,ts:t});
  db.users[email]={uid:(cloudUser&&cloudUser.id)||rid(10),email,salt,pwHash,createdAt:(cloudUser&&cloudUser.createdAt)||t,marketing:!!marketing,consents,children:[]};
  db.session={email,token,activeChildId:null};
  save(db);
  return getSession();
}

async function login({email,password}){
  email=String(email||'').trim().toLowerCase();
  if(!EMAIL_RE.test(email))throw new Error(ERR_MSG.email_invalid);
  if(apiBase()){
    const r=await apiCall('POST','/login',{email,password});
    const token=r.token;
    const me=await apiCall('GET','/me',null,token);
    const db=load();
    db.users[email]={uid:me.user.id,email,createdAt:me.user.createdAt,marketing:!!me.user.marketing,consents:[],children:me.children||[]};
    const first=(me.children||[])[0]||null;
    db.session={email,token,activeChildId:first?first.childId:null};
    save(db);
    for(const c of (me.children||[]))await pullChildFromCloud(c.childId,token);
    if(first)writeChildToActive(first);
    return getSession();
  }
  const db=load(),u=db.users[email];
  if(!u)throw new Error(ERR_MSG.wrong_credentials);
  if(await hashPw(String(password||''),u.salt)!==u.pwHash)throw new Error(ERR_MSG.wrong_credentials);
  const first=(u.children||[])[0]||null;
  db.session={email,token:null,activeChildId:first?first.childId:null};
  save(db);
  if(first)writeChildToActive(first);
  return getSession();
}

async function logout(){
  await saveCurrentChild(true);
  const s=getSession();
  if(s&&s.token&&apiBase()){try{await apiCall('POST','/logout',{},s.token)}catch(e){}}
  const db=load();db.session=null;save(db);
  lsSet('ol5account',null);
}

/* ---------- профили детей ---------- */
async function addChild({nick,grade,avatar,importCurrent}){
  const s=getSession();if(!s)throw new Error('Сначала войдите в кабинет родителя.');
  // Сначала сохраняем текущего ребёнка, если уже был активен
  if(activeChild())await saveCurrentChild(true);
  nick=String(nick||'').trim().slice(0,24);
  if(!nick)throw new Error('Придумайте никнейм ребёнка (например, Лев или Космос).');
  grade=Number(grade);
  if(!Number.isInteger(grade)||grade<1||grade>11)throw new Error('Выберите класс.');
  avatar=String(avatar||'🦊').slice(0,8);
  const db=load(),u=db.users[s.user.email];
  if((u.children||[]).length>=MAX_CHILDREN)throw new Error(ERR_MSG.too_many_children);

  let child={childId:'ch_'+rid(8),nick,grade,avatar,createdAt:Date.now()};
  if(s.token&&apiBase()){
    const r=await apiCall('POST','/children',{nick,grade,avatar},s.token);
    if(r&&r.child)child=r.child;
  }

  // Если переносим текущий прогресс браузера (обычно для 1-го ребёнка)
  if(importCurrent){
    const zh=lsGet('hanzi-hero-v1',null)||lsGet('hanzi-hero-v1-backup',null);
    const en=lsGet('zv-english-v1',null);
    const hb=lsGet('zv-hub-v1',null);
    const guestMath=lsGet('ol5progress_guest',null);
    if(zh)lsSet(slotKey(child.childId,'zh'),zh);
    if(en)lsSet(slotKey(child.childId,'en'),en);
    if(hb)lsSet(slotKey(child.childId,'hub'),{...hb,avatar:child.avatar});
    if(guestMath)lsSet('ol5progress_'+child.childId,guestMath);
  }

  u.children=u.children||[];
  u.children.push(child);
  db.session.activeChildId=child.childId;
  save(db);
  writeChildToActive(child);
  await saveCurrentChild(true);
  return child;
}

async function selectChild(childId){
  const s=getSession();if(!s)return null;
  if(s.activeChildId===childId)return activeChild();
  // 1. Сохраняем прогресс уходящего ребёнка в его слоты и в облако!
  await saveCurrentChild(true);
  const db=load(),u=db.users[s.user.email];
  const ch=(u.children||[]).find(c=>c.childId===childId);
  if(!ch)return null;
  db.session.activeChildId=childId;save(db);
  // 2. Если есть облако — подтягиваем свежие данные выбранного ребёнка
  if(s.token&&apiBase())await pullChildFromCloud(childId,s.token);
  // 3. Активируем его слоты (математика + китайский + английский + карта)
  writeChildToActive(ch);
  return ch;
}

async function updateChild(childId,{nick,grade,avatar}){
  const s=getSession();if(!s)throw new Error('Сначала войдите в кабинет родителя.');
  const db=load(),u=db.users[s.user.email];
  const ch=(u.children||[]).find(c=>c.childId===childId);
  if(!ch)throw new Error('Профиль не найден.');
  if(nick!=null){
    nick=String(nick).trim().slice(0,24);
    if(!nick)throw new Error('Напишите имя или никнейм ребёнка.');
    ch.nick=nick;
  }
  if(grade!=null){
    grade=Number(grade);
    if(!Number.isInteger(grade)||grade<1||grade>11)throw new Error('Выберите класс.');
    ch.grade=grade;
  }
  if(avatar!=null){
    ch.avatar=String(avatar||'🦊').slice(0,8);
  }
  if(s.token&&apiBase()){
    try{await apiCall('PUT','/children/'+childId,{nick:ch.nick,grade:ch.grade,avatar:ch.avatar},s.token)}catch(e){}
  }
  save(db);
  if(db.session.activeChildId===childId){
    const heroId=resolveHeroId(ch.avatar);
    const heroObj=(global.ZV_HEROES&&global.ZV_HEROES.get)?global.ZV_HEROES.get(heroId):{id:heroId,name:ch.nick,emoji:'⭐'};
    lsSet('ol5account',{id:ch.childId,name:ch.nick,avatar:heroObj.emoji||'⭐',heroId,grade:ch.grade});
    const mKey='ol5progress_'+ch.childId;
    const mp=lsGet(mKey,{})||{};
    mp.v30=mp.v30&&typeof mp.v30==='object'?mp.v30:{};
    mp.v30.grade=ch.grade;
    if(ch.grade===3)mp.v30.track='grade3';
    else if(ch.grade===6)mp.v30.track='grade6';
    else if(ch.grade===5&&(mp.v30.track==='grade3'||mp.v30.track==='grade6'||!mp.v30.track))mp.v30.track='school';
    lsSet(mKey,mp);
    const en=lsGet('zv-english-v1',null);
    const enDefGrade=ch.grade===6?6:ch.grade===5?5:ch.grade===3?3:2;
    if(en){en.grade=enDefGrade;lsSet('zv-english-v1',en);lsSet(slotKey(ch.childId,'en'),en)}
    const zh=lsGet('hanzi-hero-v1',null);
    if(zh){zh.child=ch.nick;zh.heroId=heroId;lsSet('hanzi-hero-v1',zh);lsSet(slotKey(ch.childId,'zh'),zh)}
    const hb=lsGet('zv-hub-v1',null)||{game:{best:null,plays:{}},seen:[]};
    hb.avatar=heroId;
    lsSet('zv-hub-v1',hb);
    lsSet(slotKey(ch.childId,'hub'),hb);
    await saveCurrentChild(true);
  }
  return ch;
}

async function changePassword(newPassword){
  const s=getSession();if(!s)throw new Error(ERR_MSG.no_session);
  if(typeof newPassword!=='string'||newPassword.length<8)throw new Error(ERR_MSG.password_weak);
  if(s.token&&apiBase()){
    await apiCall('POST','/password/change',{newPassword},s.token);
  }
  const db=load(),u=db.users[s.user.email];
  if(u){u.salt=u.salt||rid(8);u.pwHash=await hashPw(newPassword,u.salt);save(db)}
  return true;
}

async function createLoginCode(){
  const s=getSession();if(!s)throw new Error(ERR_MSG.no_session);
  if(!s.token||!apiBase())throw new Error('Код быстрого входа работает только при подключённом облаке.');
  return await apiCall('POST','/login-code',{},s.token);
}

async function loginByCode({code,newPassword}){
  code=String(code||'').replace(/\D/g,'');
  if(code.length!==6)throw new Error('Введите 6 цифр кода.');
  if(newPassword&&newPassword.length<8)throw new Error(ERR_MSG.password_weak);
  if(!apiBase())throw new Error('Вход по коду работает только на сайте с подключённым облаком.');
  const r=await apiCall('POST','/login-by-code',{code,newPassword:newPassword||undefined});
  const token=r.token;
  const me=await apiCall('GET','/me',null,token);
  const email=me.user.email;
  const db=load();
  db.users[email]={uid:me.user.id,email,createdAt:me.user.createdAt,marketing:!!me.user.marketing,consents:[],children:me.children||[]};
  const first=(me.children||[])[0]||null;
  db.session={email,token,activeChildId:first?first.childId:null};
  save(db);
  for(const c of (me.children||[]))await pullChildFromCloud(c.childId,token);
  if(first)writeChildToActive(first);
  return getSession();
}

async function deleteChild(childId){
  const s=getSession();if(!s)return;
  if(s.token&&apiBase()){try{await apiCall('DELETE','/children/'+childId,null,s.token)}catch(e){}}
  const db=load(),u=db.users[s.user.email];
  u.children=(u.children||[]).filter(c=>c.childId!==childId);
  for(const sub of ['zh','en','hub'])lsSet(slotKey(childId,sub),null);
  lsSet('ol5progress_'+childId,null);
  if(db.session.activeChildId===childId){
    const next=u.children[0]||null;
    db.session.activeChildId=next?next.childId:null;
    if(next)writeChildToActive(next);else lsSet('ol5account',null);
  }
  save(db);
}

function exportMyData(){
  const s=getSession();if(!s)return null;
  const {pwHash,salt,...pubUser}=s.user;
  const progress={};
  for(const c of (s.user.children||[])){
    progress[c.childId]={
      math:lsGet('ol5progress_'+c.childId,null),
      zh:lsGet(slotKey(c.childId,'zh'),null),
      en:lsGet(slotKey(c.childId,'en'),null),
      hub:lsGet(slotKey(c.childId,'hub'),null)
    };
  }
  return {exportedAt:new Date().toISOString(),user:pubUser,progress};
}

async function revokeAndDelete(){
  const s=getSession();if(!s)return;
  if(s.token&&apiBase()){try{await apiCall('POST','/consent/revoke',{},s.token)}catch(e){}}
  const db=load(),u=db.users[s.user.email];
  if(u){
    for(const c of (u.children||[])){
      for(const sub of ['zh','en','hub'])lsSet(slotKey(c.childId,sub),null);
      lsSet('ol5progress_'+c.childId,null);
    }
    delete db.users[s.user.email];
  }
  db.session=null;save(db);
  lsSet('ol5account',null);
}

/* ---------- восстановление / перенос китайского ---------- */
function zhWordsCount(o){return Object.values((o&&o.words)||{}).filter(w=>w&&(w.box||0)>=1).length}
function checkZhBackup(){
  const cur=lsGet('hanzi-hero-v1',null),bak=lsGet('hanzi-hero-v1-backup',null);
  return {
    hasBackup:!!bak,
    curWords:zhWordsCount(cur),curXp:(cur&&cur.xp)||0,
    bakWords:zhWordsCount(bak),bakXp:(bak&&bak.xp)||0
  };
}
async function restoreZhFromBackup(){
  const bak=lsGet('hanzi-hero-v1-backup',null);
  if(!bak)throw new Error('Резервная копия hanzi-hero-v1-backup в этом браузере не найдена.');
  lsSet('hanzi-hero-v1',bak);
  await saveCurrentChild(true);
  return bak;
}
async function importZhJson(raw){
  let parsed;
  try{parsed=JSON.parse(String(raw||'').trim())}catch(e){throw new Error('Неверный формат JSON. Скопируйте данные полностью.')}
  if(!parsed||typeof parsed!=='object')throw new Error('Пустые данные.');
  lsSet('hanzi-hero-v1',parsed);
  lsSet('hanzi-hero-v1-backup',parsed);
  await saveCurrentChild(true);
  return parsed;
}
function exportZhJson(){
  const cur=lsGet('hanzi-hero-v1',null)||lsGet('hanzi-hero-v1-backup',null);
  return cur?JSON.stringify(cur):'';
}

global.ZV_PROFILES={
  AVATARS,DOC_VER,MAX_CHILDREN,
  getSession,activeChild,
  register,login,logout,
  changePassword,createLoginCode,loginByCode,
  addChild,updateChild,selectChild,deleteChild,
  saveCurrentChild,writeChildToActive,
  exportMyData,revokeAndDelete,
  checkZhBackup,restoreZhFromBackup,importZhJson,exportZhJson,
  isCloud:()=>!!apiBase()
};

})(typeof window!=='undefined'?window:globalThis);
