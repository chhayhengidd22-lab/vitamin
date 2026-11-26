/* PAGE: Products — search/filter/paginate, add/edit/delete, image upload, draft (hidden) status. */
let pImg=null;
PAGES.prod=()=>{
const q=S.q.toLowerCase(),l=db.p.filter(p=>(S.cf=='all'||p.c==S.cf)&&(S.sf=='all'||(p.status||'active')==S.sf)&&(p.n+' '+sku(p)).toLowerCase().includes(q)),[rows,n]=slice(l);
return sbar(sel('cf',[['all',t('all')],...Object.entries(CATS)],S.cf)+sel('sf',[['all',t('all')],['active',t('active')],['draft',t('draft')]],S.sf)+`<button class="btn red sm" data-act="padd">+ ${t('addp')}</button>`)
+`<div class="panel tw">${rows.length?`<table><tr><th>${t('name')}</th><th>${t('cat')}</th><th>${t('price')}</th><th>${t('stock')}</th><th>${t('status')}</th><th></th></tr>${rows.map(p=>`<tr><td>${thumb(p)}${esc(p.n)}<br><small class="mut">${sku(p)}</small></td><td>${CATS[p.c]||''}</td><td>${money(p.pr)}</td><td>${p.st<=3?badge(p.st,'bad'):p.st}</td><td>${p.status=='draft'?badge(t('draft'),'warn'):badge(t('active'),'ok')}</td><td class="acts"><button class="btn ghost sm" data-act="ped" data-v="${p.id}">${t('edit')}</button> <button class="btn ghost sm" data-act="pdel" data-v="${p.id}">${t('del')}</button></td></tr>`).join('')}</table>`:`<p class="empty">${t('empty')}</p>`}</div>`+pager(n)};
function prodForm(id){pImg=null;const p=db.p.find(x=>x.id==id)||{n:'',c:'shirt',pr:'',st:'',col:'#232A7A',status:'active',sku:''};
modal(`<h3>${id?t('editp'):t('addp')}</h3><form data-form="product"><input type="hidden" name="id" value="${id||''}"><div class="fg">
<label class="full">${t('name')}<input class="in" name="n" value="${esc(p.n)}" required></label>
<label>${t('sku')}<input class="in" name="sku" value="${esc(p.sku||'')}" placeholder="KR-001"></label>
<label>${t('cat')}<select class="in" name="c">${Object.entries(CATS).map(([k,v])=>`<option value="${k}" ${p.c==k?'selected':''}>${v}</option>`).join('')}</select></label>
<label>${t('price')}<input class="in" name="pr" type="number" min="0" step="0.5" value="${p.pr}" required></label>
<label>${t('stock')}<input class="in" name="st" type="number" min="0" value="${p.st}" required></label>
<label>${t('color')}<input class="in" name="col" type="color" value="${p.col}"></label>
<label>${t('status')}<select class="in" name="status"><option value="active" ${p.status!='draft'?'selected':''}>${t('active')}</option><option value="draft" ${p.status=='draft'?'selected':''}>${t('draft')}</option></select></label>
<label class="full">${t('image')}<input class="in" type="file" accept="image/*" data-chg="img"></label><div class="full" id="pprev">${p.img?`<img class="thumb big" src="${p.img}" alt="">`:''}</div>
<label class="full chk"><input type="checkbox" name="nw" ${p.nw?'checked':''}> ${t('isnew')}</label></div>
<div class="mact"><button type="button" class="btn ghost sm" data-act="mclose">${t('cancel')}</button><button class="btn red sm">${t('save')}</button></div></form>`)}
FORMS.product=fd=>{const id=+fd.id,n=fd.n.trim(),pr=parseFloat(fd.pr),st=parseInt(fd.st);if(!n||isNaN(pr)||isNaN(st)||pr<0||st<0){toast(t('fillall'));return}
const d={n,c:fd.c,pr,st,col:fd.col,status:fd.status,sku:fd.sku.trim(),nw:fd.nw?1:0};if(pImg!==null)d.img=pImg||undefined;
let p=db.p.find(x=>x.id==id);if(p)Object.assign(p,d);else{p={id:Math.max(0,...db.p.map(x=>x.id))+1,...d};db.p.push(p)}
audit(id?'product edited':'product added',p.n);save();closeModal();drawPage();toast(t('saved'))};
CHG.img=(v,el)=>{const f=el.files[0];if(!f)return;const r=new FileReader();r.onload=()=>{const im=new Image();im.onload=()=>{const k=Math.min(1,600/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=im.width*k;c.height=im.height*k;c.getContext('2d').drawImage(im,0,0,c.width,c.height);pImg=c.toDataURL('image/jpeg',.82);$('#pprev').innerHTML=`<img class="thumb big" src="${pImg}" alt="">`};im.src=r.result};r.readAsDataURL(f)};
CHG.cf=v=>{S.cf=v;S.pg=1;drawPage()};CHG.sf=v=>{S.sf=v;S.pg=1;drawPage()};
ACTS.padd=()=>prodForm();ACTS.ped=v=>prodForm(+v);
ACTS.pdel=v=>{if(!confirm(t('confirmDel')))return;const p=db.p.find(x=>x.id==+v);db.p=db.p.filter(x=>x.id!=+v);audit('product deleted',p&&p.n);save();drawPage();toast(t('deleted'))};
