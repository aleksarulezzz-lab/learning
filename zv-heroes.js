/* ============================================================
   ЗВЕЗДОЧЁТ — ЕДИНЫЙ КАТАЛОГ 3D-ГЕРОЕВ (SINGLE SOURCE OF TRUTH)
   ------------------------------------------------------------
   Один герой на ребёнка для ВСЕХ предметов (Главная, Математика,
   Английский, Китайский). Старые эмодзи-аватары мягко маппятся
   на ближайшего 3D-героя, чтобы ничего не сломалось.
   ============================================================ */
(function(global){
'use strict';

const LIST = [
  { id:'michael',  name:'Майкл',             role:'Кинопродюсер',  color:'#2f7bf0', emoji:'🕵️' },
  { id:'franklin', name:'Франклин',          role:'Гонщик',        color:'#2fbf4a', emoji:'🏎️' },
  { id:'trevor',   name:'Тревор',            role:'Пилот-авиатор', color:'#ff8a1f', emoji:'✈️' },
  { id:'dragon',   name:'Дракончик',         role:'Огненный дух',  color:'#e5533d', emoji:'🐉' },
  { id:'ninja',    name:'Ниндзя',            role:'Мастер тени',   color:'#7c4dff', emoji:'🥷' },
  { id:'robot',    name:'Робо-боец',         role:'Кибер-герой',   color:'#3b82f6', emoji:'🤖' },
  { id:'beast',    name:'Огненный лис',      role:'Хранитель',     color:'#f2b705', emoji:'🦊' },
  { id:'builder',  name:'Кубо-строитель',    role:'Искатель',      color:'#22c55e', emoji:'⛏️' },
  { id:'fairy',    name:'Звёздная фея',      role:'Чародейка',     color:'#d946ef', emoji:'✨' }
];

const BY_ID = Object.fromEntries(LIST.map(h => [h.id, h]));

const EMOJI_MAP = {
  '🦊':'beast', '🦁':'beast', '🐱':'beast', '🐼':'beast', '🐨':'beast', '🐯':'beast', '🐰':'beast',
  '🚀':'robot', '🤖':'robot', '👽':'robot',
  '🐲':'dragon', '⭐':'dragon', '🦉':'ninja', '🦄':'fairy', '🐬':'builder', '🐧':'builder'
};

function resolveId(raw){
  if (!raw) return 'dragon';
  const s = String(raw).trim();
  if (BY_ID[s]) return s;
  if (EMOJI_MAP[s]) return EMOJI_MAP[s];
  return 'dragon';
}

function get(raw){
  return BY_ID[resolveId(raw)] || LIST[0];
}

function imgUrl(raw, prefix=''){
  const h = get(raw);
  return `${prefix}assets/heroes/${h.id}.webp`;
}

function avatarHtml(raw, cls='zv-hero-ava', prefix=''){
  const h = get(raw);
  return `<img class="${cls}" src="${imgUrl(h.id, prefix)}" alt="${h.name}" style="--hc:${h.color}">`;
}

global.ZV_HEROES = { LIST, BY_ID, resolveId, get, imgUrl, avatarHtml };
})(typeof window !== 'undefined' ? window : globalThis);
