/* ============================================================
   ЗВЕЗДОЧЁТ — ОБЩИЙ ТАЙМЕР ЗАНЯТИЙ (3 ПРЕДМЕТА) + ЧЕСТНЫЙ ФОКУС
   ------------------------------------------------------------
   • Один общий таймер на Математику, Английский и Китайский
     (пресет по умолчанию: 1 ч 30 мин = 3 × 30 мин).
   • Таймер обратного отсчёта идёт ТОЛЬКО когда открыт Звездочёт
     и ребёнок реально активен (клики/клавиши/касания в окне или iframe).
   • При переключении на другую вкладку/программу или бездействии >90 сек
     таймер автоматически встаёт на паузу, а уход фиксируется в
     «Честном отчёте дня» для родителя.
   • Данные хранятся в zv-hub-v1.study → изолируются по детям и
     синхронизируются в облако Yandex Cloud вместе с профилем!
   ============================================================ */
(function(global){
'use strict';

const HUB_KEY='zv-hub-v1';
const IDLE_LIMIT_MS=90*1000; // 90 сек без действий = пауза по бездействию
const MIN_EVENT_SEC=5;       // фиксируем уходы от 5 секунд
const DEFAULT_GOAL_MIN=90;   // 1 ч 30 мин (по 30 мин на 3 предмета)
const PER_SUBJ_MIN=30;

let currentSubject='hub'; // 'math' | 'en' | 'zh' | 'hub'
let lastActivityAt=Date.now();
let windowFocused=typeof document!=='undefined'?!document.hidden:true;
let awayStart=null;       // {ts, kind:'tab'|'idle'}
let liveState='active';   // 'active' | 'away' | 'idle' | 'paused'
let modalEl=null;
let idleBannerEl=null;
let saveTick=0;

function todayKey(){
  const d=new Date();
  return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
}
function hmNow(ts){
  const d=new Date(ts||Date.now());
  return String(d.getHours()).padStart(2,'0')+':'+String(d.getMinutes()).padStart(2,'0');
}
function fmtClock(sec){
  sec=Math.max(0,Math.floor(sec||0));
  const h=Math.floor(sec/3600),m=Math.floor((sec%3600)/60),s=sec%60;
  if(h>0)return h+':'+String(m).padStart(2,'0')+':'+String(s).padStart(2,'0');
  return String(m).padStart(2,'0')+':'+String(s).padStart(2,'0');
}
function fmtHuman(sec){
  sec=Math.max(0,Math.floor(sec||0));
  if(sec<60)return sec+' сек';
  const h=Math.floor(sec/3600),m=Math.floor((sec%3600)/60);
  if(h>0)return m?`${h} ч ${m} мин`:`${h} ч`;
  return m+' мин';
}

function readHub(){
  try{const raw=localStorage.getItem(HUB_KEY);return raw?JSON.parse(raw):{game:{best:null,plays:{}},seen:[]}}
  catch(e){return {game:{best:null,plays:{}},seen:[]}}
}
function writeHub(h){
  try{localStorage.setItem(HUB_KEY,JSON.stringify(h))}catch(e){}
}
function ensureStudy(h){
  if(!h.study||typeof h.study!=='object')h.study={goalMin:DEFAULT_GOAL_MIN,perSubjMin:PER_SUBJ_MIN,session:null,days:{}};
  if(!h.study.days||typeof h.study.days!=='object')h.study.days={};
  const tk=todayKey();
  if(!h.study.days[tk]){
    h.study.days[tk]={activeSec:0,awaySec:0,idleSec:0,switches:0,subj:{math:0,en:0,zh:0,hub:0},events:[]};
  }
  const d=h.study.days[tk];
  if(!d.subj)d.subj={math:0,en:0,zh:0,hub:0};
  if(!Array.isArray(d.events))d.events=[];
  // Храним последние 14 дней
  const keys=Object.keys(h.study.days).sort();
  while(keys.length>14){delete h.study.days[keys.shift()]}
  return h.study;
}

function getStudy(){
  const h=readHub();
  return ensureStudy(h);
}
function mutateStudy(fn){
  const h=readHub();
  const st=ensureStudy(h);
  fn(st,st.days[todayKey()]);
  writeHub(h);
  return st;
}

function isIframeFocused(){
  try{
    const ae=document.activeElement;
    return !!(ae&&ae.tagName==='IFRAME');
  }catch(e){return false}
}
function isPageActive(){
  if(typeof document==='undefined')return true;
  if(document.hidden||document.visibilityState==='hidden')return false;
  if(windowFocused)return true;
  if(isIframeFocused())return true;
  return false;
}

function noteActivity(){
  lastActivityAt=Date.now();
  if(liveState==='idle'){
    flushAwayEvent();
    liveState='active';
    hideIdleBanner();
    updateBadges();
  }
}

function flushAwayEvent(){
  if(!awayStart)return;
  const sec=Math.round((Date.now()-awayStart.ts)/1000);
  const kind=awayStart.kind;
  const tStr=hmNow(awayStart.ts);
  awayStart=null;
  if(sec>=MIN_EVENT_SEC){
    mutateStudy((st,day)=>{
      if(kind==='tab')day.switches=(day.switches||0)+1;
      day.events.unshift({t:tStr,sec,kind,subj:currentSubject});
      if(day.events.length>30)day.events.length=30;
    });
  }
}

function playBell(){
  try{
    const Ctx=window.AudioContext||window.webkitAudioContext;
    if(!Ctx)return;
    const ctx=new Ctx();
    [523.25,659.25,783.99,1046.5].forEach((freq,i)=>{
      const o=ctx.createOscillator(),g=ctx.createGain();
      o.type='sine';o.frequency.value=freq;
      const t=ctx.currentTime+i*0.18;
      g.gain.setValueAtTime(0.001,t);
      g.gain.exponentialRampToValueAtTime(0.18,t+0.03);
      g.gain.exponentialRampToValueAtTime(0.001,t+0.45);
      o.connect(g);g.connect(ctx.destination);
      o.start(t);o.stop(t+0.48);
    });
  }catch(e){}
}

function injectStyles(){
  if(document.getElementById('zv-timer-css'))return;
  const s=document.createElement('style');
  s.id='zv-timer-css';
  s.textContent=`
.zvt-pill{
  display:inline-flex;align-items:center;gap:6px;padding:7px 12px;border-radius:999px;
  font:inherit;font-size:13.5px;font-weight:800;cursor:pointer;border:1.5px solid rgba(123,92,255,.28);
  background:rgba(255,255,255,.82);color:#231f42;box-shadow:0 4px 14px rgba(80,60,180,.1);
  transition:transform .12s ease, background .2s ease;white-space:nowrap;
}
html[data-theme="dark"] .zvt-pill{background:rgba(30,36,74,.86);color:#eef2ff;border-color:rgba(167,139,250,.4)}
.zvt-pill:hover{transform:translateY(-1px)}
.zvt-pill.run{background:linear-gradient(135deg,#7b5cff,#4fb6ff);color:#fff;border-color:transparent}
.zvt-pill.pause{background:rgba(245,158,11,.18);color:#92400e;border-color:rgba(245,158,11,.45)}
html[data-theme="dark"] .zvt-pill.pause{background:rgba(245,158,11,.24);color:#fde68a;border-color:rgba(251,191,36,.5)}
.zvt-pill.warn{background:rgba(239,68,68,.18);color:#b91c1c;border-color:rgba(239,68,68,.45)}
.zvt-pill.done{background:linear-gradient(135deg,#10b981,#06b6d4);color:#fff;border-color:transparent}

.zvt-banner{
  position:fixed;left:50%;bottom:18px;transform:translateX(-50%);z-index:99980;
  display:flex;align-items:center;gap:10px;padding:11px 16px;border-radius:16px;
  background:rgba(254,243,199,.97);color:#78350f;border:1.5px solid #f59e0b;
  box-shadow:0 14px 36px rgba(0,0,0,.22);font-size:13.5px;font-weight:800;max-width:calc(100vw - 24px);
}
.zvt-banner button{border:0;border-radius:10px;padding:6px 12px;background:#f59e0b;color:#fff;font:inherit;font-weight:800;cursor:pointer}

.zvt-ov{
  position:fixed;inset:0;z-index:99985;background:rgba(12,16,38,.56);backdrop-filter:blur(8px);
  display:grid;place-items:center;padding:14px;
}
.zvt-card{
  width:min(460px,100%);max-height:90vh;overflow:auto;padding:22px;border-radius:24px;
  background:linear-gradient(155deg,rgba(255,255,255,.97),rgba(244,240,255,.95));
  color:#1f1b38;border:1.5px solid rgba(123,92,255,.28);
  box-shadow:0 26px 64px rgba(18,16,48,.35);
}
html[data-theme="dark"] .zvt-card{
  background:linear-gradient(155deg,rgba(22,28,58,.98),rgba(14,19,44,.97));
  color:#eef2ff;border-color:rgba(167,139,250,.4);
}
.zvt-top{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:10px}
.zvt-top h3{margin:0;font-size:20px;font-weight:900}
.zvt-close{border:0;background:transparent;color:inherit;font-size:20px;cursor:pointer;opacity:.7;width:32px;height:32px;border-radius:50%}
.zvt-close:hover{opacity:1;background:rgba(123,92,255,.12)}
.zvt-big{
  text-align:center;padding:16px;border-radius:18px;margin:10px 0 14px;
  background:rgba(123,92,255,.08);border:1px solid rgba(123,92,255,.18);
}
html[data-theme="dark"] .zvt-big{background:rgba(123,92,255,.16);border-color:rgba(167,139,250,.28)}
.zvt-digits{font-size:44px;font-weight:900;letter-spacing:1px;font-variant-numeric:tabular-nums;line-height:1.1}
.zvt-sub{font-size:13px;font-weight:700;opacity:.78;margin-top:6px}
.zvt-presets{display:flex;flex-wrap:wrap;gap:7px;margin:10px 0 14px}
.zvt-pre{
  border:1.5px solid rgba(123,92,255,.28);background:transparent;color:inherit;
  border-radius:12px;padding:7px 11px;font:inherit;font-size:13px;font-weight:800;cursor:pointer;
}
.zvt-pre.on{background:linear-gradient(135deg,#7b5cff,#4fb6ff);color:#fff;border-color:transparent}
.zvt-bars{display:grid;gap:8px;margin:12px 0}
.zvt-brow{display:grid;grid-template-columns:126px 1fr 68px;gap:8px;align-items:center;font-size:13px;font-weight:800}
.zvt-btrack{height:10px;border-radius:999px;background:rgba(123,92,255,.14);overflow:hidden}
.zvt-btrack i{display:block;height:100%;border-radius:999px;background:linear-gradient(90deg,#7b5cff,#38bdf8);transition:width .3s}
.zvt-btrack i.ok{background:linear-gradient(90deg,#10b981,#34d399)}
.zvt-actions{display:flex;flex-wrap:wrap;gap:8px;margin-top:14px}
.zvt-act{flex:1;min-width:120px;border:0;border-radius:14px;padding:11px 14px;font:inherit;font-size:14px;font-weight:900;cursor:pointer}
.zvt-act.pri{background:linear-gradient(135deg,#7b5cff,#4fb6ff);color:#fff}
.zvt-act.sec{background:rgba(123,92,255,.12);color:inherit}
.zvt-note{font-size:12.5px;line-height:1.45;opacity:.78;margin-top:12px;padding:10px 12px;border-radius:12px;background:rgba(123,92,255,.07)}
.zvt-rep-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin:12px 0}
@media(max-width:600px){.zvt-rep-grid{grid-template-columns:1fr}}
.zvt-stat{padding:12px;border-radius:14px;background:rgba(123,92,255,.07);border:1px solid rgba(123,92,255,.16)}
.zvt-stat b{display:block;font-size:20px;font-weight:900;margin-top:2px}
.zvt-stat small{font-size:12px;opacity:.75;font-weight:700}
.zvt-stat.good b{color:#059669}
.zvt-stat.mid b{color:#d97706}
.zvt-stat.bad b{color:#dc2626}
.zvt-evlist{margin:10px 0 0;padding:0;list-style:none;display:grid;gap:6px;max-height:180px;overflow:auto}
.zvt-evlist li{font-size:12.5px;padding:7px 10px;border-radius:10px;background:rgba(239,68,68,.08);display:flex;justify-content:space-between;gap:8px;font-weight:700}
html[data-theme="dark"] .zvt-evlist li{background:rgba(239,68,68,.18)}
`;
  document.head.appendChild(s);
}

function showIdleBanner(){
  if(idleBannerEl)return;
  injectStyles();
  idleBannerEl=document.createElement('div');
  idleBannerEl.className='zvt-banner';
  idleBannerEl.innerHTML='<span>⏸️ Таймер на паузе: нет действий 1.5 мин. Вернись к задаче, чтобы время снова пошло!</span><button type="button" id="zvtResumeIdle">Я здесь!</button>';
  idleBannerEl.querySelector('#zvtResumeIdle').onclick=()=>noteActivity();
  document.body.appendChild(idleBannerEl);
}
function hideIdleBanner(){
  if(idleBannerEl){idleBannerEl.remove();idleBannerEl=null}
}

function pillTextAndClass(){
  const st=getStudy();
  const day=st.days[todayKey()];
  const s=st.session;
  if(!s){
    const mins=Math.floor((day.activeSec||0)/60);
    return {
      text:mins>0?`⏱ ${mins} мин`:'⏱ Таймер',
      cls:'zvt-pill',
      title:'Общий таймер занятий (Математика + Английский + Китайский)'
    };
  }
  if(s.remainSec<=0){
    return {text:'🎉 Цель выполнена!',cls:'zvt-pill done',title:'Занятие завершено! Нажмите для отчёта'};
  }
  if(s.paused){
    return {text:`⏸️ ${fmtClock(s.remainSec)}`,cls:'zvt-pill pause',title:'Таймер на паузе — нажмите, чтобы продолжить'};
  }
  if(liveState==='idle'||liveState==='away'){
    return {text:`⏸️ ${fmtClock(s.remainSec)}`,cls:'zvt-pill warn',title:'Таймер приостановлен (нет активности / другая вкладка)'};
  }
  return {text:`⏱ ${fmtClock(s.remainSec)}`,cls:'zvt-pill run',title:'Идёт честный учёт времени занятий'};
}

function updateBadges(){
  const info=pillTextAndClass();
  document.querySelectorAll('[data-zv-timer-pill]').forEach(el=>{
    el.textContent=info.text;
    el.className=info.cls;
    el.title=info.title;
  });
  if(modalEl)renderModalContent();
}

function startSession(minutes){
  minutes=Math.max(5,Math.min(240,Number(minutes)||DEFAULT_GOAL_MIN));
  const goalSec=minutes*60;
  mutateStudy(st=>{
    st.goalMin=minutes;
    st.session={goalSec,remainSec:goalSec,startedAt:Date.now(),paused:false,doneNotified:false};
  });
  lastActivityAt=Date.now();
  liveState='active';
  hideIdleBanner();
  updateBadges();
}

function togglePause(){
  mutateStudy(st=>{
    if(!st.session)return;
    st.session.paused=!st.session.paused;
    if(!st.session.paused){lastActivityAt=Date.now();liveState='active';hideIdleBanner();}
  });
  updateBadges();
}

function resetSession(){
  mutateStudy(st=>{st.session=null});
  hideIdleBanner();
  updateBadges();
}

function tick(){
  const st=getStudy();
  const s=st.session;
  const sessionRunning=!!(s&&!s.paused&&s.remainSec>0);
  const inSubject=(currentSubject==='math'||currentSubject==='en'||currentSubject==='zh');
  // Отслеживаем активность, если запущен общий таймер ИЛИ ребёнок прямо сейчас внутри предмета
  const shouldTrack=sessionRunning||inSubject;

  if(!shouldTrack){
    if(awayStart)flushAwayEvent();
    liveState=s&&s.paused?'paused':'active';
    hideIdleBanner();
    updateBadges();
    return;
  }

  const pageOk=isPageActive();
  const idleMs=Date.now()-lastActivityAt;

  if(!pageOk){
    if(liveState!=='away'){
      if(awayStart&&awayStart.kind!=='tab')flushAwayEvent();
      awayStart={ts:Date.now(),kind:'tab'};
      liveState='away';
    }
    mutateStudy((_,day)=>{day.awaySec=(day.awaySec||0)+1});
    updateBadges();
    return;
  }

  if(idleMs>=IDLE_LIMIT_MS){
    if(liveState!=='idle'){
      if(awayStart&&awayStart.kind!=='idle')flushAwayEvent();
      awayStart={ts:Date.now(),kind:'idle'};
      liveState='idle';
      if(sessionRunning)showIdleBanner();
    }
    mutateStudy((_,day)=>{day.idleSec=(day.idleSec||0)+1});
    updateBadges();
    return;
  }

  // Ребёнок реально на вкладке Звездочёта и активен!
  if(awayStart)flushAwayEvent();
  if(liveState!=='active'){liveState='active';hideIdleBanner();}

  let finishedNow=false;
  mutateStudy((stObj,day)=>{
    day.activeSec=(day.activeSec||0)+1;
    day.subj[currentSubject]=(day.subj[currentSubject]||0)+1;
    if(stObj.session&&!stObj.session.paused&&stObj.session.remainSec>0){
      stObj.session.remainSec=Math.max(0,stObj.session.remainSec-1);
      if(stObj.session.remainSec===0&&!stObj.session.doneNotified){
        stObj.session.doneNotified=true;
        finishedNow=true;
      }
    }
  });

  if(finishedNow){
    playBell();
    openModal();
  }

  saveTick++;
  if(saveTick>=60){
    saveTick=0;
    if(global.ZV_PROFILES&&global.ZV_PROFILES.saveCurrentChild){
      global.ZV_PROFILES.saveCurrentChild(true).catch(()=>{});
    }
  }
  updateBadges();
}

function renderModalContent(){
  if(!modalEl)return;
  const st=getStudy();
  const day=st.days[todayKey()];
  const s=st.session;
  const goalMin=st.goalMin||DEFAULT_GOAL_MIN;
  const perMin=st.perSubjMin||PER_SUBJ_MIN;

  const statusTxt=!s
    ? `Сегодня активно в тренажёре: ${fmtHuman(day.activeSec)}`
    : s.remainSec<=0
      ? '🎉 Отлично! Всё запланированное время честно отработано!'
      : s.paused
        ? '⏸️ Поставлено на паузу'
        : liveState==='away'
          ? '⚠️ Таймер остановлен: открыта другая вкладка'
          : liveState==='idle'
            ? '⏸️ Таймер остановлен: нет действий более 1.5 мин'
            : `🟢 Идёт активное занятие (${currentSubject==='math'?'Математика':currentSubject==='en'?'Английский':currentSubject==='zh'?'Китайский':'Звездочёт'})`;

  const row=(label,sec)=>{
    const mins=Math.floor((sec||0)/60);
    const pct=Math.min(100,Math.round((sec||0)/(perMin*60)*100));
    return `<div class="zvt-brow"><span>${label}</span><div class="zvt-btrack"><i class="${pct>=100?'ok':''}" style="width:${pct}%"></i></div><span style="text-align:right">${mins}/${perMin} мин${pct>=100?' ✓':''}</span></div>`;
  };

  const presets=[
    [90,'🎯 1 ч 30 мин (3×30)'],
    [60,'1 час'],
    [45,'45 мин'],
    [30,'30 мин'],
    [120,'2 часа']
  ];

  modalEl.querySelector('.zvt-card').innerHTML=`
    <div class="zvt-top">
      <h3>⏱ Общий таймер занятий</h3>
      <button type="button" class="zvt-close" id="zvtMClose" aria-label="Закрыть">✕</button>
    </div>
    <div class="zvt-big">
      <div class="zvt-digits">${s?fmtClock(s.remainSec):fmtClock(goalMin*60)}</div>
      <div class="zvt-sub">${statusTxt}</div>
    </div>
    ${!s?`
      <div style="font-size:13px;font-weight:800;margin-bottom:6px">Выберите длительность занятия (на все 3 предмета):</div>
      <div class="zvt-presets">
        ${presets.map(([m,lbl])=>`<button type="button" class="zvt-pre${goalMin===m?' on':''}" data-pre="${m}">${lbl}</button>`).join('')}
      </div>
    `:''}
    <div style="font-size:13px;font-weight:800;margin-bottom:4px">Фактическое время сегодня по предметам:</div>
    <div class="zvt-bars">
      ${row('🧮 Математика',day.subj.math)}
      ${row('🦁 Английский',day.subj.en)}
      ${row('🏮 Китайский',day.subj.zh)}
    </div>
    <div class="zvt-actions">
      ${!s
        ? `<button type="button" class="zvt-act pri" id="zvtStartBtn">▶ Начать занятие (${goalMin} мин)</button>`
        : s.remainSec<=0
          ? `<button type="button" class="zvt-act pri" id="zvtResetBtn">✨ Готово! Сбросить</button>`
          : `<button type="button" class="zvt-act pri" id="zvtPauseBtn">${s.paused?'▶ Продолжить':'⏸️ Пауза'}</button>
             <button type="button" class="zvt-act sec" id="zvtResetBtn">↺ Завершить</button>`
      }
    </div>
    <div class="zvt-note">
      🛡️ <b>Честный учёт времени:</b> таймер идёт только пока открыт «Звездочёт» и ты решаешь задания. При переходе на другую вкладку или бездействии более 1,5 минут отсчёт автоматически ставится на паузу, а статистика сохраняется для родителя в разделе «Родителям».
    </div>
  `;

  modalEl.querySelector('#zvtMClose').onclick=closeModal;
  modalEl.querySelectorAll('[data-pre]').forEach(b=>b.onclick=()=>{
    const m=+b.dataset.pre;
    mutateStudy(stObj=>{stObj.goalMin=m});
    renderModalContent();
  });
  const sb=modalEl.querySelector('#zvtStartBtn');
  if(sb)sb.onclick=()=>startSession(getStudy().goalMin||DEFAULT_GOAL_MIN);
  const pb=modalEl.querySelector('#zvtPauseBtn');
  if(pb)pb.onclick=()=>togglePause();
  const rb=modalEl.querySelector('#zvtResetBtn');
  if(rb)rb.onclick=()=>resetSession();
}

function openModal(){
  injectStyles();
  if(modalEl){renderModalContent();return}
  modalEl=document.createElement('div');
  modalEl.className='zvt-ov';
  modalEl.id='zvTimerModal';
  modalEl.innerHTML='<div class="zvt-card" role="dialog" aria-label="Общий таймер занятий"></div>';
  modalEl.onclick=e=>{if(e.target===modalEl)closeModal()};
  document.body.appendChild(modalEl);
  renderModalContent();
}
function closeModal(){
  if(modalEl){modalEl.remove();modalEl=null}
}

/* ---------- HTML для «Честного отчёта дня» в разделе Родителям ---------- */
function parentReportHtml(){
  injectStyles();
  const st=getStudy();
  const tk=todayKey();
  const day=st.days[tk]||{activeSec:0,awaySec:0,idleSec:0,switches:0,subj:{math:0,en:0,zh:0,hub:0},events:[]};
  const perMin=st.perSubjMin||PER_SUBJ_MIN;
  const active=day.activeSec||0;
  const distracted=(day.awaySec||0)+(day.idleSec||0);
  const total=active+distracted;
  const focusPct=total>=30?Math.round((active/total)*100):100;
  const focusCls=focusPct>=85?'good':focusPct>=65?'mid':'bad';
  const subjNames={math:'Математика',en:'Английский',zh:'Китайский',hub:'Главная'};

  const row=(label,sec)=>{
    const mins=Math.floor((sec||0)/60);
    const pct=Math.min(100,Math.round((sec||0)/(perMin*60)*100));
    return `<div class="zvt-brow"><span>${label}</span><div class="zvt-btrack"><i class="${pct>=100?'ok':''}" style="width:${pct}%"></i></div><span style="text-align:right">${mins}/${perMin} мин</span></div>`;
  };

  const evHtml=day.events&&day.events.length
    ? `<div style="font-size:13px;font-weight:800;margin-top:12px">Журнал отвлечений сегодня (уходы со вкладки и паузы &gt;1.5 мин):</div>
       <ul class="zvt-evlist">${day.events.slice(0,10).map(ev=>`<li><span>${ev.t} · ${ev.kind==='tab'?'🌐 Уход на другую вкладку / окно':'💤 Бездействие'} (${subjNames[ev.subj]||'Звездочёт'})</span><b>${fmtHuman(ev.sec)}</b></li>`).join('')}</ul>`
    : `<p class="muted" style="font-size:13px;margin-top:10px">✅ Отвлечений и уходов на другие вкладки сегодня не зафиксировано!</p>`;

  const recentDays=Object.keys(st.days).sort().reverse().slice(0,7);
  const histHtml=recentDays.length>1
    ? `<div style="font-size:13px;font-weight:800;margin-top:14px">История за последние дни:</div>
       <div style="display:grid;gap:4px;margin-top:6px;font-size:12.5px">${recentDays.map(dk=>{
         const d=st.days[dk];
         const a=d.activeSec||0,dis=(d.awaySec||0)+(d.idleSec||0),fp=(a+dis)>=30?Math.round(a/(a+dis)*100):100;
         return `<div style="display:flex;justify-content:space-between;gap:8px;padding:5px 8px;border-radius:8px;background:rgba(123,92,255,.06)"><b>${dk===tk?'Сегодня':dk}</b><span>Активно: <b>${fmtHuman(a)}</b> · Отвлечения: ${fmtHuman(dis)} · Фокус: <b>${fp}%</b></span></div>`;
       }).join('')}</div>`
    : '';

  return `<div class="card" id="zvParentStudyReport">
    <h3>📊 Честный отчёт занятий (контроль вкладок)</h3>
    <p class="muted" style="font-size:13.5px">Считает только реальное активное время внутри «Звездочёта». Если ребёнок переключается на другую вкладку или не делает действий более 1,5 минут, таймер автоматически останавливается, а уход записывается сюда.</p>
    <div class="zvt-rep-grid">
      <div class="zvt-stat good"><small>Фактически в тренажёре</small><b>${fmtHuman(active)}</b></div>
      <div class="zvt-stat ${distracted>300?'bad':distracted>60?'mid':''}"><small>Другие вкладки / простой</small><b>${fmtHuman(distracted)}</b><small>Уходов со вкладки: ${day.switches||0}</small></div>
      <div class="zvt-stat ${focusCls}"><small>Индекс фокуса</small><b>${total>=30?focusPct+'%':'—'}</b><small>${total>=30?(focusPct>=85?'Отличная концентрация':focusPct>=65?'Есть отвлечения':'Много уходов со вкладки'):'Пока мало данных'}</small></div>
    </div>
    <div class="zvt-bars">
      ${row('🧮 Математика',day.subj.math)}
      ${row('🦁 Английский',day.subj.en)}
      ${row('🏮 Китайский',day.subj.zh)}
    </div>
    ${evHtml}
    ${histHtml}
    <div class="zvrow" style="margin-top:12px"><button type="button" class="btn v" data-open-timer>⏱ Открыть общий таймер</button></div>
  </div>`;
}

function setSubject(subj){
  currentSubject=subj||'hub';
  noteActivity();
  updateBadges();
}

/* ---------- слушатели активности, фокуса и postMessage от iframe ---------- */
if(typeof window!=='undefined'){
  injectStyles();
  ['pointerdown','keydown','touchstart','wheel'].forEach(ev=>{
    window.addEventListener(ev,noteActivity,{passive:true,capture:true});
  });
  let lastMove=0;
  window.addEventListener('pointermove',()=>{
    const t=Date.now();if(t-lastMove>3000){lastMove=t;noteActivity()}
  },{passive:true,capture:true});

  window.addEventListener('focus',()=>{windowFocused=true;noteActivity()});
  window.addEventListener('blur',()=>{
    // Проверяем через 80мс: если фокус ушёл в наш iframe предмета — ребёнок ВСЁ ЕЩЁ в тренажёре!
    setTimeout(()=>{
      if(isIframeFocused()&&!document.hidden){windowFocused=true;noteActivity()}
      else windowFocused=false;
    },80);
  });
  document.addEventListener('visibilitychange',()=>{
    if(!document.hidden){windowFocused=true;noteActivity()}
    else windowFocused=false;
  });

  // Получаем пульс активности из iframe Математики и Китайского
  window.addEventListener('message',e=>{
    if(e&&e.data&&e.data.type==='zv-activity'){
      windowFocused=true;
      noteActivity();
    }
  });

  document.addEventListener('click',e=>{
    if(e.target.closest('[data-open-timer], [data-zv-timer-pill]'))openModal();
  });

  setInterval(tick,1000);
}

global.ZV_TIMER={
  openModal,closeModal,startSession,togglePause,resetSession,
  setSubject,noteActivity,getStudy,parentReportHtml,updateBadges,
  _tickForTest:tick
};
})(window);
