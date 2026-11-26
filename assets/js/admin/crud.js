// One generic CRUD module drives most admin pages (config in modules.js).
import {mountAdmin} from './shell.js';import {MODS,parse,isBi,load,save} from './modules.js';import {mk} from './data.js';import {t,getLang,apply} from '../core/i18n.js';
await mountAdmin();
const N=document.body.dataset.mod,M=MODS[N],FD=M.f.map(parse),$=id=>document.getElementById(id),dlg=$('dlg'),f=$('form');let rows=load(N),editing=null;
const show=(r,k)=>{const d=FD.find(x=>x.k===k),v=r[k];return isBi(d)?(v&&v[getLang()])||'':d.ty==='bool'?t(v?'yes':'no'):String(v??'')};
function build(){f.replaceChildren();
 FD.forEach(d=>(isBi(d)?[[d.k+'_km'],[d.k+'_en']]:[[d.k]]).forEach(([n],i)=>{const l=mk('label'),s=mk('span');s.dataset.i18n='fl.'+d.k;l.append(s);if(isBi(d))l.append(mk('small',i?' EN':' KM'));
  let e;if(d.ty==='sel'){e=document.createElement('select');d.o.forEach(o=>e.append(new Option(o,o)))}
  else if(d.ty==='area'||d.ty==='bia'){e=document.createElement('textarea');e.rows=3;e.style.cssText='width:100%;font:inherit'}
  else{e=document.createElement('input');e.type=d.ty==='num'?'number':d.ty==='date'?'date':d.ty==='bool'?'checkbox':'text';if(d.ty==='num'){e.step='any';e.min=0}}
  e.name=n;l.append(e);f.append(l)}));
 f.append(mk('p','','err'));const act=mk('div');act.style.cssText='display:flex;gap:.5rem;margin-top:.75rem';act.append(mk('button','','btn'),mk('button','','btn btn-ghost'));f.append(act);
 const[err,ok,no]=[...f.querySelectorAll('p.err,button')];err.id='err';err.setAttribute('role','alert');ok.dataset.i18n='a.save';no.dataset.i18n='a.cancel';no.type='button';no.onclick=()=>dlg.close();apply(dlg)}
function render(){const q=$('q').value.trim().toLowerCase();
 $('head').replaceChildren(...M.cols.map(k=>{const h=mk('th');h.dataset.i18n='fl.'+k;return h}),mk('th'));apply($('head'));
 $('rows').replaceChildren(...rows.filter(r=>!q||JSON.stringify(r).toLowerCase().includes(q)).map(r=>{const tr=document.createElement('tr');
  M.cols.forEach(k=>tr.append(mk('td',show(r,k))));const a=mk('td'),e=mk('button',t('a.edit'),'btn btn-ghost btn-sm'),x=mk('button',t('a.delete'),'btn btn-ghost btn-sm');e.type='button';x.type='button';e.dataset.e=r.id;x.dataset.d=r.id;a.append(e,' ',x);tr.append(a);return tr}))}
function open(r){editing=r;f.reset();$('err').textContent='';
 if(r)FD.forEach(d=>{if(isBi(d)){f[d.k+'_km'].value=r[d.k].km;f[d.k+'_en'].value=r[d.k].en}else if(d.ty==='bool')f[d.k].checked=!!r[d.k];else f[d.k].value=r[d.k]??''});dlg.showModal()}
build();$('add').onclick=()=>open(null);$('q').oninput=render;
$('rows').addEventListener('click',e=>{const d=e.target.dataset;if(d.e)open(rows.find(r=>r.id==d.e));if(d.d&&confirm(t('a.confirmdel'))){rows=rows.filter(r=>r.id!=d.d);save(N,rows);render()}});
f.addEventListener('submit',e=>{e.preventDefault();const r=editing?{...editing}:{id:Date.now()};
 FD.forEach(d=>{r[d.k]=isBi(d)?{km:f[d.k+'_km'].value.trim(),en:f[d.k+'_en'].value.trim()}:d.ty==='bool'?f[d.k].checked:d.ty==='num'?(parseFloat(f[d.k].value)||0):f[d.k].value.trim()});
 const a=FD[0],ok=isBi(a)?r[a.k].km&&r[a.k].en:r[a.k];if(!ok){$('err').textContent=t('a.err');return}
 rows=editing?rows.map(x=>x.id===editing.id?r:x):[...rows,r];save(N,rows);dlg.close();render()});
render();document.addEventListener('langchange',()=>{render()});
