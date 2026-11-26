import {mountAdmin} from './shell.js';
import {getProducts,saveProducts,mk} from './data.js';
import {productImg} from '../components/product-card.js';
import {t,getLang} from '../core/i18n.js';

await mountAdmin();
let imgs=[];
const MAXI=3;
const $=id=>document.getElementById(id),dlg=$('dlg'),f=$('form');
const fill=p=>{
 [['dkm','desc','km'],['den','desc','en'],['ikm','ingredients','km'],['ien','ingredients','en'],['ukm','use','km'],['uen','use','en'],['wkm','warning','km'],['wen','warning','en']].forEach(([n,o,l])=>f[n].value=p?.[o]?.[l]||'');
 f.maker.value=p?.maker?.en||p?.maker?.km||'';
 f.reg.value=p?.reg?.en||p?.reg?.km||'';
};
const bi=(a,b)=>{
 const ka=f[a].value.trim(),eb=f[b].value.trim();
 return{km:ka||eb,en:eb||ka};
};
const prev=()=>{
 $('prev').replaceChildren(...imgs.map((s,i)=>{
  const d=mk('span','','thumbw'),im=new Image();
  im.src=s;im.alt='';
  const x=mk('button','×','xbtn');
  x.type='button';x.dataset.rm=i;x.setAttribute('aria-label',t('a.delete'));
  d.append(im,x);
  return d;
 }));
};
const syncCover=()=>{
 $('imgprev').src=imgData;
 $('imgprev').hidden=!imgData;
 $('imgdel').hidden=!imgData;
};
const shrink=(file,max=640)=>new Promise((res,rej)=>{
 const r=new FileReader();
 r.onload=()=>{
  const im=new Image();
  im.onload=()=>{
   const k=Math.min(1,max/Math.max(im.width,im.height)),c=document.createElement('canvas');
   c.width=im.width*k;c.height=im.height*k;
   c.getContext('2d').drawImage(im,0,0,c.width,c.height);
   res(c.toDataURL('image/jpeg',.78));
  };
  im.onerror=rej;im.src=r.result;
 };
 r.onerror=rej;r.readAsDataURL(file);
});

let ps=await getProducts(),imgData='';

function render(){
 const q=$('q').value.trim().toLowerCase(),l=getLang();
 $('rows').replaceChildren(...ps.filter(p=>!q||Object.values(p.name).some(n=>n.toLowerCase().includes(q))).map(p=>{
  const r=document.createElement('tr');
  const nameTd=mk('td');
  const wrap=mk('div','','adm-prod-cell');
  const th=new Image();
  const src=productImg(p);
  th.src=src.startsWith('data:')||src.startsWith('/')?src:'../'+src;
  th.alt='';
  th.className='adm-thumb';
  wrap.append(th,document.createTextNode(p.name[l]));
  nameTd.append(wrap);
  r.append(nameTd,mk('td','$'+(p.sale??p.price).toFixed(2)),mk('td',String(p.stock)),mk('td',p.cat));
  const a=mk('td'),e=mk('button',t('a.edit'),'btn btn-ghost btn-sm'),d=mk('button',t('a.delete'),'btn btn-ghost btn-sm');
  e.type='button';d.type='button';e.dataset.edit=p.id;d.dataset.del=p.id;
  a.append(e,' ',d);r.append(a);
  return r;
 }));
}

function open(p){
 f.reset();$('err').textContent='';
 f.id.value=p?.id||'';
 f.boost.checked=p?!!p.boost:true;
 imgData=p?.img||'';
 f.img.value='';
 syncCover();
 if(p){
  f.nkm.value=p.name.km;f.nen.value=p.name.en;
  f.price.value=p.price;f.sale.value=p.sale??'';
  f.stock.value=p.stock;f.cat.value=p.cat;
 }
 imgs=[...(p?.images||[])];
 fill(p);prev();dlg.showModal();
}

$('add').onclick=()=>open();
$('cancel').onclick=()=>dlg.close();
$('q').oninput=render;
$('imgdel').onclick=()=>{imgData='';f.img.value='';syncCover()};
$('rows').addEventListener('click',e=>{
 const d=e.target.dataset;
 if(d.edit)open(ps.find(p=>p.id==d.edit));
 if(d.del&&confirm(t('a.confirmdel'))){ps=ps.filter(p=>p.id!=d.del);saveProducts(ps);render()}
});

f.addEventListener('submit',e=>{
 e.preventDefault();
 const price=parseFloat(f.price.value);
 const nkm=f.nkm.value.trim(),nen=f.nen.value.trim();
 if((!nkm&&!nen)||!(price>=0)){$('err').textContent=t('a.err');return}
 const old=ps.find(p=>p.id==f.id.value);
 const mkVal=f.maker.value.trim(),regVal=f.reg.value.trim();
 const rec={
  ...(old||{}),
  id:old?old.id:Date.now(),
  name:{km:nkm||nen,en:nen||nkm},
  desc:bi('dkm','den'),
  ingredients:bi('ikm','ien'),
  use:bi('ukm','uen'),
  warning:bi('wkm','wen'),
  maker:{km:mkVal,en:mkVal},
  reg:{km:regVal,en:regVal},
  price,
  sale:f.sale.value?parseFloat(f.sale.value):null,
  stock:parseInt(f.stock.value)||0,
  cat:f.cat.value.trim()||'vitamins',
  boost:f.boost.checked,
  img:imgData,
  images:[...imgs]
 };
 const next=old?ps.map(p=>p.id===old.id?rec:p):[...ps,rec];
 try{
  localStorage.setItem('admin_products2',JSON.stringify(next));
 }catch{
  $('err').textContent=t('a.nospace');
  return;
 }
 ps=next;dlg.close();render();
});

render();
document.addEventListener('langchange',render);

f.img.addEventListener('change',async()=>{
 const file=f.img.files[0];if(!file)return;
 if(!/^image\/(jpeg|png|webp)$/.test(file.type)||file.size>5e6){$('err').textContent=t('a.imgerr');f.img.value='';return}
 try{
  imgData=await shrink(file,480);
  syncCover();
  $('err').textContent='';
 }catch{$('err').textContent=t('a.imgerr')}
});

$('files').addEventListener('change',async e=>{
 const err=$('err');err.textContent='';
 for(const fl of [...e.target.files]){
  if(imgs.length>=MAXI){err.textContent=t('a.imgmax');break}
  if(!fl.type.startsWith('image/')||fl.size>8e6){err.textContent=t('a.imgbad');continue}
  try{imgs.push(await shrink(fl,640))}catch{err.textContent=t('a.imgbad')}
 }
 e.target.value='';prev();
});

$('prev').addEventListener('click',e=>{
 if(e.target.dataset.rm!==undefined){imgs.splice(+e.target.dataset.rm,1);prev()}
});
