/* STOREFRONT EVENTS — clicks, currency/sort changes. */
document.addEventListener('click',e=>{
if(e.target.id=='mo'){pick=null;drawView();return}
const b=e.target.closest('[data-act]');if(!b||b.tagName=='SELECT')return;
const a=b.dataset.act,v=b.dataset.v;
if(a=='lang')setLang(nextLang());
else if(a=='cart')$('#dr').classList.add('open');
else if(a=='close')$('#dr').classList.remove('open');
else if(a=='cat'){cat=v;drawGrid()}
else if(a=='view'){pick=P(v);vsz='M';drawView()}
else if(a=='vclose'){pick=null;drawView()}
else if(a=='sz'){vsz=v;drawView()}
else if(a=='addv'){addLine(pick.id,vsz);pick=null;drawView()}
else if(a=='inc'){const[id,sz]=v.split('|');addLine(+id,sz)}
else if(a=='dec'){const[id,sz]=v.split('|'),it=cart.find(i=>i.id==+id&&i.sz==sz);it.q--;cart=cart.filter(i=>i.q>0);drawCart()}
else if(a=='order'){const nm=$('#nm').value.trim(),ph=$('#ph').value.trim(),ad=$('#ad').value.trim();if(!nm||!ph||!ad){toast('សូមបំពេញព័ត៌មានឲ្យគ្រប់');return}
cart.forEach(i=>P(i.id).st-=i.q);db.o.unshift({id:Math.max(1000,...db.o.map(o=>o.id))+1,nm,ph,ad,d:Date.now(),it:cart.map(i=>({...i,pr:P(i.id).pr})),s:'ថ្មី'});save();cart=[];drawCart();drawGrid();$('#dr').classList.remove('open');toast('បានបញ្ជាទិញ! យើងនឹងទាក់ទងអ្នកឆាប់ៗ')}
});
document.addEventListener('change',e=>{const s=e.target;if(s.id=='so')drawGrid();
if(s.id=='cur'){cur=s.value;try{localStorage.setItem('kroma_cur',cur)}catch(x){}drawGrid();drawCart()}});
