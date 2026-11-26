import {mountShell,toast,updateCount} from '../components/shell.js';
import {loadProducts} from '../core/products.js';
import {productCard} from '../components/product-card.js';
import {add} from '../core/cart.js';

const grid=document.getElementById('featured');
const marquee=document.getElementById('marquee');
const track=document.getElementById('track');
const sec=document.getElementById('newsec');
const prevBtn=document.getElementById('mqprev');
const nextBtn=document.getElementById('mqnext');
const pauseBtn=document.getElementById('mqpause');

let items=[],paused=false,hovering=false,busy=false,timer=null,doneTimer=null;

function stepWidth(){
 const card=track.firstElementChild;
 if(!card)return 0;
 const gap=parseFloat(getComputedStyle(track).columnGap||getComputedStyle(track).gap)||24;
 return card.getBoundingClientRect().width+gap;
}

function stepNext(){
 if(busy||track.children.length<2)return;
 const w=stepWidth();
 if(!w)return;
 busy=true;
 track.style.transition='transform 0.55s cubic-bezier(0.16, 1, 0.3, 1)';
 track.style.transform=`translateX(-${w}px)`;
 const finish=()=>{
  clearTimeout(doneTimer);
  track.removeEventListener('transitionend',finish);
  track.style.transition='none';
  if(track.firstElementChild)track.append(track.firstElementChild);
  track.style.transform='translateX(0)';
  busy=false;
 };
 track.addEventListener('transitionend',finish,{once:true});
 doneTimer=setTimeout(finish,600);
}

function stepPrev(){
 if(busy||track.children.length<2)return;
 const w=stepWidth();
 if(!w)return;
 busy=true;
 track.style.transition='none';
 if(track.lastElementChild)track.prepend(track.lastElementChild);
 track.style.transform=`translateX(-${w}px)`;
 void track.offsetWidth;
 track.style.transition='transform 0.55s cubic-bezier(0.16, 1, 0.3, 1)';
 track.style.transform='translateX(0)';
 const finish=()=>{
  clearTimeout(doneTimer);
  track.removeEventListener('transitionend',finish);
  track.style.transition='none';
  busy=false;
 };
 track.addEventListener('transitionend',finish,{once:true});
 doneTimer=setTimeout(finish,600);
}

function startAuto(){
 clearInterval(timer);
 timer=setInterval(()=>{
  if(!paused&&!hovering&&!sec.hidden)stepNext();
 },2200);
}

function render(){
 clearTimeout(doneTimer);
 busy=false;
 track.style.transition='none';
 track.style.transform='translateX(0)';
 grid.replaceChildren(...items.slice(0,4).map(productCard));
 const b=items.filter(p=>p.boost).sort((x,y)=>y.id-x.id);
 sec.hidden=!b.length;
 if(!b.length){track.replaceChildren();return}
 const list=b.length>1&&b.length<=4?[...b,...b]:b;
 track.replaceChildren(...list.map(productCard));
}

await mountShell();
items=await loadProducts();
render();
startAuto();

prevBtn?.addEventListener('click',()=>{stepPrev();startAuto()});
nextBtn?.addEventListener('click',()=>{stepNext();startAuto()});
pauseBtn?.addEventListener('click',()=>{
 paused=!paused;
 pauseBtn.setAttribute('aria-pressed',String(paused));
});
marquee?.addEventListener('mouseenter',()=>{hovering=true});
marquee?.addEventListener('mouseleave',()=>{hovering=false});
marquee?.addEventListener('focusin',()=>{hovering=true});
marquee?.addEventListener('focusout',()=>{hovering=false});

document.addEventListener('langchange',render);
document.addEventListener('click',e=>{
 const btn=e.target.closest('[data-add]');
 if(btn&&!btn.disabled){add(+btn.dataset.add);updateCount();toast('added')}
});
