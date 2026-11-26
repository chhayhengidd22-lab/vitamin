import {store} from './storage.js';
let dict={},lang=store.get('lang','km');
export const getLang=()=>lang;
export const t=k=>dict[lang]?.[k]??k;
export async function initI18n(){const r=await fetch(new URL('../../../data/translations.json',import.meta.url));dict=await r.json();apply()}
export function apply(root=document){document.documentElement.lang=lang;root.querySelectorAll('[data-i18n]').forEach(e=>e.textContent=t(e.dataset.i18n));root.querySelectorAll('[data-i18n-ph]').forEach(e=>e.placeholder=t(e.dataset.i18nPh))}
export function setLang(l){lang=l;store.set('lang',l);apply();document.dispatchEvent(new CustomEvent('langchange'))}
