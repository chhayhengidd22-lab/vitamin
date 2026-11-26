import {mountShell} from '../components/shell.js';
import {load} from '../admin/modules.js';
import {mk} from '../admin/data.js';
import {t,getLang} from '../core/i18n.js';

await mountShell();
const ps=load('promotions').filter(p=>p.active),cs=load('coupons').filter(c=>c.active);
const g=document.getElementById('grid'),cg=document.getElementById('coupons');

function render(){
 g.replaceChildren(...(ps.length?ps.map(p=>{
  const c=mk('article','','card');
  c.append(
   mk('p',`${p.start} – ${p.end}`,'tag'),
   mk('h3',p.title[getLang()]),
   mk('div',`${p.discount}% OFF`,'promo-val'),
   (()=>{const a=mk('a',t('hero.cta'),'btn btn-ghost btn-sm');a.href='products.html';a.style.marginTop='auto';return a})()
  );
  return c;
 }):[mk('p',t('cu.none'))]));

 if(cg){
  cg.replaceChildren(...(cs.length?cs.map(c=>{
   const card=mk('article','','card');
   card.append(
    mk('div',c.code,'code-chip'),
    mk('strong',`${c.percent}% ${t('fl.discount')}`),
    (()=>{const a=mk('a',t('c.go'),'btn btn-ghost btn-sm');a.href='checkout.html';a.style.marginTop='auto';return a})()
   );
   return card;
  }):[mk('p',t('cu.none'))]));
 }
}

render();
document.addEventListener('langchange',render);
