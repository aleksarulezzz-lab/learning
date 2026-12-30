/* ============================================================
   ЗВЕЗДОЧЁТ — ИНТЕРАКТИВНАЯ ВИРТУАЛЬНАЯ ЭКСКУРСИЯ (COACHMARKS)
   ------------------------------------------------------------
   • Подсвечивает реальные элементы интерфейса (spotlight ring).
   • Показывает карточку «жидкого стекла» со стрелкой прямо на элемент.
   • Автозапуск 1 раз для нового пользователя + кнопка «❓ Гид» всегда под рукой.
   ============================================================ */
(function(global){
'use strict';

const DONE_KEY='zv-tour-done-v1';

const STEPS=[
  {
    sel:'#profBar, #sideCabBtn',
    badge:'Шаг 1 · Личный кабинет',
    title:'👨‍👩‍👧 Профиль ребёнка и облако',
    body:'Нажмите здесь, чтобы родитель создал кабинет (152-ФЗ) и добавил профиль ребёнка — укажите 3, 5 или 6 класс. У каждого ребёнка свой прогресс и переключение в один клик!'
  },
  {
    sel:'.c-lvl',
    badge:'Шаг 2 · Единый герой',
    title:'✨ Твой 3D-герой во всех предметах',
    body:'Один герой растёт сразу по математике, английскому и китайскому! Нажмите «✏️ Сменить героя», чтобы выбрать другого персонажа или исправить имя.'
  },
  {
    sel:'.c-subj.math',
    badge:'Шаг 3 · Математика',
    title:'🧮 Математика своего класса',
    body:'Бесконечный генератор задач, терпеливый репетитор с наводящими вопросами и будильник с паузой. Показывается только твой класс — следующий откроется после прохождения текущего!'
  },
  {
    sel:'.c-subj.en',
    badge:'Шаг 4 · Языки',
    title:'🦁 Английский (до 6 кл.) и 🏮 Китайский',
    body:'В английском — умная тренировка дня, грамматика с подсказками, фонетика и истории до уровня 6 класса (A2+/B1). А рядом — китайский с нуля (HSK 1–2) с тонами и иероглифами!'
  },
  {
    sel:'.c-plan',
    badge:'Шаг 5 · Ритм дня',
    title:'📅 План на сегодня (10–15 минут)',
    body:'Не нужно думать, с чего начать: просто нажми на любую задачу из плана на день — за неё начислятся звёздные очки ⭐ и продлится серия дней 🔥.'
  },
  {
    sel:'.c-map',
    badge:'Шаг 6 · Прогресс',
    title:'🗺️ Звёздная карта и награды',
    body:'Каждое пройденное занятие зажигает новые звёзды на карте и открывает редкие значки в коллекции.'
  },
  {
    sel:'#topTourBtn, #sideTourBtn, .themebtn',
    badge:'Шаг 7 · Готово!',
    title:'❓ Гид и 🌙 ночная тема',
    body:'Эту экскурсию всегда можно открыть заново кнопкой «❓ Гид», а рядом переключить светлую и космическую ночную тему. Приятных занятий!'
  }
];

let active=false,idx=0,root=null,spot=null,tip=null,arrow=null,repositionTimer=null;

function injectStyles(){
  if(document.getElementById('zv-tour-css'))return;
  const st=document.createElement('style');
  st.id='zv-tour-css';
  st.textContent=`
.zvt-root{position:fixed;inset:0;z-index:99990;pointer-events:none;font-family:inherit}
.zvt-click{position:fixed;inset:0;pointer-events:auto;background:transparent}
.zvt-spot{
  position:fixed;border-radius:20px;pointer-events:none;
  border:2.5px solid #a78bfa;
  box-shadow:0 0 0 9999px rgba(10,14,34,.58), 0 0 0 6px rgba(123,92,255,.28), 0 0 32px rgba(123,92,255,.55);
  transition:top .28s cubic-bezier(.22,1,.36,1),left .28s cubic-bezier(.22,1,.36,1),width .28s cubic-bezier(.22,1,.36,1),height .28s cubic-bezier(.22,1,.36,1);
}
.zvt-tip{
  position:fixed;width:min(340px, calc(100vw - 24px));pointer-events:auto;
  padding:18px 18px 16px;border-radius:22px;
  background:linear-gradient(155deg,rgba(255,255,255,.96),rgba(244,240,255,.94));
  color:#1f1b38;border:1.5px solid rgba(123,92,255,.32);
  box-shadow:0 22px 54px rgba(18,16,48,.34), inset 0 1px 0 rgba(255,255,255,.95);
  backdrop-filter:blur(20px) saturate(160%);-webkit-backdrop-filter:blur(20px) saturate(160%);
  transition:top .26s cubic-bezier(.22,1,.36,1),left .26s cubic-bezier(.22,1,.36,1),opacity .2s ease;
  z-index:99995;
}
html[data-theme="dark"] .zvt-tip{
  background:linear-gradient(155deg,rgba(24,30,62,.96),rgba(17,22,48,.95));
  color:#eef2ff;border-color:rgba(167,139,250,.48);
  box-shadow:0 24px 60px rgba(0,0,0,.62), inset 0 1px 0 rgba(255,255,255,.16);
}
.zvt-arrow{
  position:absolute;width:16px;height:16px;transform:rotate(45deg);
  background:rgba(252,250,255,.97);
  border:1.5px solid rgba(123,92,255,.34);
  z-index:-1;
}
html[data-theme="dark"] .zvt-arrow{
  background:rgba(22,28,58,.97);
  border-color:rgba(167,139,250,.48);
}
.zvt-arrow.top{top:-9px;border-right:none;border-bottom:none}
.zvt-arrow.bottom{bottom:-9px;border-left:none;border-top:none}
.zvt-arrow.left{left:-9px;border-right:none;border-top:none}
.zvt-arrow.right{right:-9px;border-left:none;border-bottom:none}
.zvt-head{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:6px}
.zvt-badge{
  display:inline-flex;align-items:center;gap:5px;padding:4px 10px;border-radius:999px;
  font-size:11.5px;font-weight:800;letter-spacing:.2px;
  background:rgba(123,92,255,.13);color:#5b3df5;
}
html[data-theme="dark"] .zvt-badge{background:rgba(167,139,250,.22);color:#d6ccff}
.zvt-x{
  border:0;background:transparent;color:inherit;opacity:.6;font-size:18px;line-height:1;
  width:28px;height:28px;border-radius:50%;cursor:pointer;display:grid;place-items:center;
}
.zvt-x:hover{opacity:1;background:rgba(123,92,255,.12)}
.zvt-title{font-size:17px;font-weight:900;margin:2px 0 6px;line-height:1.25}
.zvt-body{font-size:13.8px;line-height:1.48;opacity:.88;margin:0 0 14px;font-weight:600}
.zvt-foot{display:flex;align-items:center;justify-content:space-between;gap:8px}
.zvt-dots{display:flex;gap:5px;align-items:center}
.zvt-dots i{width:7px;height:7px;border-radius:99px;background:rgba(123,92,255,.26);transition:all .2s}
.zvt-dots i.on{width:18px;background:linear-gradient(90deg,#7b5cff,#38bdf8)}
.zvt-btns{display:flex;gap:7px}
.zvt-btn{
  border:0;border-radius:12px;padding:8px 13px;font:inherit;font-size:13px;font-weight:800;cursor:pointer;
  transition:transform .12s ease, opacity .15s ease;
}
.zvt-btn:active{transform:scale(.97)}
.zvt-btn.ghost{background:rgba(123,92,255,.11);color:inherit}
html[data-theme="dark"] .zvt-btn.ghost{background:rgba(255,255,255,.1)}
.zvt-btn.pri{background:linear-gradient(135deg,#7b5cff,#4fb6ff);color:#fff;box-shadow:0 6px 16px rgba(123,92,255,.32)}
`;
  document.head.appendChild(st);
}

function findTarget(sel){
  const parts=sel.split(',').map(s=>s.trim());
  for(const p of parts){
    const el=document.querySelector(p);
    if(el){
      const r=el.getBoundingClientRect();
      if(r.width>0&&r.height>0)return el;
    }
  }
  return null;
}

function clamp(v,min,max){return Math.max(min,Math.min(max,v))}

function position(step){
  if(!active||!spot||!tip)return;
  const el=findTarget(step.sel);
  const vw=window.innerWidth,vh=window.innerHeight;
  if(!el){
    // Центрированный режим, если элемент не найден
    spot.style.width='0px';spot.style.height='0px';spot.style.top='-20px';spot.style.left='-20px';
    const tw=tip.offsetWidth||320,th=tip.offsetHeight||180;
    tip.style.left=Math.round((vw-tw)/2)+'px';
    tip.style.top=Math.round((vh-th)/2)+'px';
    arrow.style.display='none';
    return;
  }
  const r=el.getBoundingClientRect();
  const pad=8;
  const sx=clamp(r.left-pad,4,vw-8);
  const sy=clamp(r.top-pad,4,vh-8);
  const sw=clamp(r.width+pad*2,24,vw-sx-4);
  const sh=clamp(r.height+pad*2,24,vh-sy-4);
  spot.style.left=Math.round(sx)+'px';
  spot.style.top=Math.round(sy)+'px';
  spot.style.width=Math.round(sw)+'px';
  spot.style.height=Math.round(sh)+'px';

  const tw=tip.offsetWidth||330,th=tip.offsetHeight||190;
  const gap=16;
  const cx=sx+sw/2,cy=sy+sh/2;
  let left,top,side;

  if(sy+sh+gap+th<vh-10){
    // снизу от элемента -> стрелка сверху
    side='top';
    top=sy+sh+gap;
    left=clamp(cx-tw/2,12,vw-tw-12);
  }else if(sy-gap-th>10){
    // сверху от элемента -> стрелка снизу
    side='bottom';
    top=sy-gap-th;
    left=clamp(cx-tw/2,12,vw-tw-12);
  }else if(sx+sw+gap+tw<vw-10){
    // справа от элемента -> стрелка слева
    side='left';
    left=sx+sw+gap;
    top=clamp(cy-th/2,12,vh-th-12);
  }else if(sx-gap-tw>10){
    // слева от элемента -> стрелка справа
    side='right';
    left=sx-gap-tw;
    top=clamp(cy-th/2,12,vh-th-12);
  }else{
    // поверх снизу экрана
    side='top';
    top=clamp(vh-th-16,12,vh-th-12);
    left=clamp(cx-tw/2,12,vw-tw-12);
  }

  tip.style.left=Math.round(left)+'px';
  tip.style.top=Math.round(top)+'px';

  arrow.style.display='block';
  arrow.className='zvt-arrow '+side;
  arrow.style.left='';arrow.style.top='';
  if(side==='top'||side==='bottom'){
    arrow.style.left=Math.round(clamp(cx-left-8,22,tw-36))+'px';
  }else{
    arrow.style.top=Math.round(clamp(cy-top-8,22,th-36))+'px';
  }
}

function renderStep(){
  if(!active)return;
  const step=STEPS[idx];
  const el=findTarget(step.sel);
  if(el){
    const r=el.getBoundingClientRect();
    if(r.top<60||r.bottom>window.innerHeight-60){
      el.scrollIntoView({behavior:'smooth',block:'center'});
    }
  }
  const dots=STEPS.map((_,i)=>`<i class="${i===idx?'on':''}"></i>`).join('');
  const isLast=idx===STEPS.length-1;
  tip.innerHTML=`
    <div class="zvt-arrow top"></div>
    <div class="zvt-head">
      <span class="zvt-badge">${step.badge} · ${idx+1}/${STEPS.length}</span>
      <button type="button" class="zvt-x" id="zvtSkip" title="Закрыть экскурсию" aria-label="Закрыть">✕</button>
    </div>
    <div class="zvt-title">${step.title}</div>
    <p class="zvt-body">${step.body}</p>
    <div class="zvt-foot">
      <div class="zvt-dots">${dots}</div>
      <div class="zvt-btns">
        ${idx>0?'<button type="button" class="zvt-btn ghost" id="zvtPrev">← Назад</button>':''}
        <button type="button" class="zvt-btn pri" id="zvtNext">${isLast?'Поехали! 🚀':'Далее →'}</button>
      </div>
    </div>`;
  arrow=tip.querySelector('.zvt-arrow');
  tip.querySelector('#zvtSkip').onclick=()=>stop(true);
  const prev=tip.querySelector('#zvtPrev');if(prev)prev.onclick=()=>{idx--;renderStep()};
  tip.querySelector('#zvtNext').onclick=()=>{if(isLast)stop(true);else{idx++;renderStep()}};

  position(step);
  clearTimeout(repositionTimer);
  repositionTimer=setTimeout(()=>position(step),340);
}

function onKey(e){
  if(!active)return;
  if(e.key==='Escape')stop(true);
  else if(e.key==='ArrowRight'||e.key==='Enter'){
    e.preventDefault();
    if(idx===STEPS.length-1)stop(true);else{idx++;renderStep()}
  }else if(e.key==='ArrowLeft'&&idx>0){
    e.preventDefault();idx--;renderStep();
  }
}
function onReposition(){if(active)position(STEPS[idx])}

function stop(markDone){
  active=false;
  clearTimeout(repositionTimer);
  if(markDone){try{localStorage.setItem(DONE_KEY,'1')}catch(e){}}
  if(root){root.remove();root=null;spot=null;tip=null;arrow=null}
  window.removeEventListener('resize',onReposition);
  window.removeEventListener('scroll',onReposition,true);
  document.removeEventListener('keydown',onKey);
}

function start(force){
  if(!force){
    try{if(localStorage.getItem(DONE_KEY)==='1')return}catch(e){}
    const modal=document.getElementById('zvModal');
    if(modal&&!modal.hidden)return;
  }
  // Если мы не на главной — переходим на главную
  if(location.hash&&location.hash!=='#home'&&location.hash!=='#'){
    location.hash='#home';
    setTimeout(()=>start(true),220);
    return;
  }
  stop(false);
  injectStyles();
  active=true;idx=0;
  root=document.createElement('div');
  root.className='zvt-root';
  root.id='zvTourRoot';
  root.innerHTML='<div class="zvt-click"></div><div class="zvt-spot"></div><div class="zvt-tip" role="dialog" aria-label="Экскурсия по сервису"></div>';
  document.body.appendChild(root);
  spot=root.querySelector('.zvt-spot');
  tip=root.querySelector('.zvt-tip');
  root.querySelector('.zvt-click').onclick=()=>stop(true);
  window.addEventListener('resize',onReposition);
  window.addEventListener('scroll',onReposition,true);
  document.addEventListener('keydown',onKey);
  renderStep();
}

function autoStart(){
  setTimeout(()=>{
    try{
      if(localStorage.getItem(DONE_KEY)==='1')return;
      if(!location.hash||location.hash==='#home'||location.hash==='#')start(false);
    }catch(e){}
  },700);
}

global.ZV_TOUR={start,stop,autoStart,isActive:()=>active,DONE_KEY};
})(window);
