import {mountAdmin} from './shell.js';
import {getProducts,saveProducts,mk} from './data.js';
import {productImg} from '../components/product-card.js';
import {t,getLang} from '../core/i18n.js';

await mountAdmin();
const ps=await getProducts(),body=document.getElementById('rows'),qEl=document.getElementById('q');

function render(){
 const q=qEl?qEl.value.trim().toLowerCase():'',l=getLang();
 body.replaceChildren(...ps.filter(p=>!q||Object.values(p.name).some(n=>n.toLowerCase().includes(q))).map(p=>{
  const r=document.createElement('tr');
  const td=mk('td'),wrap=mk('div','','adm-prod-cell'),th=new Image();
  const src=productImg(p);
  th.src=src.startsWith('data:')||src.startsWith('/')?src:'../'+src;
  th.alt='';th.className='adm-thumb';
  wrap.append(th,document.createTextNode(p.name[l]));
  td.append(wrap);

  const c=mk('td'),i=document.createElement('input');
  i.type='number';i.min=0;i.value=p.stock;i.dataset.id=p.id;i.style.width='96px';i.setAttribute('aria-label',t('fl.stock'));
  c.append(i);

  const st=mk('td',p.stock<=0?t('out'):p.stock<=20?t('a.low'):t('instock'));
  st.style.color=p.stock<=0?'var(--danger)':p.stock<=20?'var(--amber)':'var(--green)';
  st.style.fontWeight='600';

  r.append(td,c,st);
  return r;
 }));
}

body.addEventListener('change',e=>{
 const p=ps.find(x=>x.id==e.target.dataset.id);
 if(p){p.stock=Math.max(0,parseInt(e.target.value)||0);saveProducts(ps);render()}
});
qEl?.addEventListener('input',render);
render();
document.addEventListener('langchange',render);
