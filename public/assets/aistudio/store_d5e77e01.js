/* STOREFRONT VIEWS — page layout, product grid, quick view, cart. */
/* ---------- STORE ---------- */
function shop(){
const mq='<span>KROMA &nbsp;◆&nbsp; ក្រមា ស្ទីល &nbsp;◆&nbsp; ដេរនៅកម្ពុជា &nbsp;◆&nbsp; Collection 2026 &nbsp;◆&nbsp; </span>'.repeat(8);
app.innerHTML=`
<div class="ann">ដឹកជញ្ជូនឥតគិតថ្លៃសម្រាប់ការទិញលើស ${money(FREE_SHIP)} ✦ ប្តូរទំហំបានក្នុង ៧ ថ្ងៃ</div><header class="top"><a href="index.html" class="brand">KROMA</a><nav><a href="#shop" onclick="document.getElementById('col').scrollIntoView()">បណ្តុំ</a>${CURSEL()}${LB()}<button class="cartbtn" data-act="cart">កន្ត្រក<b id="cc">0</b></button></nav></header>
<section class="hero"><h1><span><i>ស្លៀកពាក់</i></span><span><i>ឲ្យមានរឿង</i></span></h1>
<p>បណ្តុំរដូវកាល ២០២៦ ដេរពីក្រណាត់ជ្រើសរើស កាត់ដេរយ៉ាងប៉ិនប្រសប់ ស្អាតសាមញ្ញ តែមានតម្លៃ។</p>
<div class="row"><button class="btn" onclick="document.getElementById('col').scrollIntoView()">មើលបណ្តុំថ្មី</button><button class="btn red" data-act="cat" data-v="coat" onclick="document.getElementById('col').scrollIntoView()">អាវក្រៅ</button></div><div class="orb" aria-hidden="true"><svg viewBox="0 0 100 100"><path d="M28 12 L42 8 L50 30 L58 8 L72 12 L94 30 L84 46 L74 40 L74 92 L26 92 L26 40 L16 46 L6 30 Z" fill="none" stroke="currentColor" stroke-width=".7"/><path d="M50 30 V92" stroke="currentColor" stroke-width=".4"/></svg></div></section>
<div class="mq"><div>${mq}</div></div><div class="strip"><div><b>ដឹកជញ្ជូនទូទាំងប្រទេស</b><small>ដឹកដល់ផ្ទះរបស់អ្នក</small></div><div><b>ប្តូរទំហំបានក្នុង ៧ ថ្ងៃ</b><small>បើទំហំមិនសមនឹងអ្នក</small></div><div><b>ក្រណាត់ជ្រើសរើស</b><small>ទន់ ស្រាល ស្លៀកស្រួល</small></div></div>
<section class="sec" id="col"><h2>បណ្តុំថ្មីៗ</h2><div class="tools"><input class="in" id="q" placeholder="ស្វែងរកទំនិញ..." aria-label="ស្វែងរក"><select class="in" id="so" aria-label="តម្រៀប"><option value="n">ថ្មីបំផុត</option><option value="a">តម្លៃ ទាប → ខ្ពស់</option><option value="d">តម្លៃ ខ្ពស់ → ទាប</option></select></div><div class="chips" id="chips"></div><div class="grid" id="grid"></div></section>
<section class="story"><div><h2>ក្រណាត់មួយផ្ទាំង រឿងរ៉ាវមួយជីវិត</h2><p>ក្រមាជានិមិត្តរូបនៃភាពសាមញ្ញ និងភាពស្វាហាប់របស់ខ្មែរ។ KROMA យកស្មារតីនោះមករចនាជាសម្លៀកបំពាក់ទំនើប ស្អាតសាមញ្ញ ស្លៀកបានរាល់ថ្ងៃ ហើយមានតម្លៃយូរអង្វែង។</p></div></section><footer><div class="foot"><div><div class="brand">KROMA</div><p>សម្លៀកបំពាក់ទំនើប ដែលមានស្នាមដៃខ្មែរ។</p></div><div><h4>ទំនាក់ទំនង</h4><p>012 345 678</p><p>hello@kroma.example</p></div><div><h4>ហាង</h4><p>Phnom Penh, Cambodia</p><p>ម៉ោង ៩:០០ – ២០:០០ រាល់ថ្ងៃ</p></div></div><div class="copy"><a href="admin/index.html" style="float:right;opacity:.6">Admin</a>© 2026 KROMA. រក្សាសិទ្ធិគ្រប់យ៉ាង។</div></footer>
<div class="modal" id="mo"></div><aside class="drawer" id="dr" aria-label="កន្ត្រក"><div style="display:flex;justify-content:space-between;align-items:center"><h3 style="margin:0">កន្ត្រករបស់អ្នក</h3><button class="btn ghost sm" data-act="close">បិទ</button></div><div class="items" id="items"></div><div id="co"></div></aside>`;
drawGrid();drawCart();
}
function drawGrid(){
const cs=[['all','ទាំងអស់'],...Object.entries(CATS)];
$('#chips').innerHTML=cs.map(([k,v])=>`<button class="chip ${cat==k?'on':''}" data-act="cat" data-v="${k}">${v}</button>`).join('');
const qs=($('#q').value||'').trim().toLowerCase(),so=$('#so').value;
const l=db.p.filter(p=>p.status!='draft'&&(cat=='all'||p.c==cat)&&p.n.toLowerCase().includes(qs));
if(so=='a')l.sort((a,b)=>a.pr-b.pr);if(so=='d')l.sort((a,b)=>b.pr-a.pr);if(so=='n')l.reverse();
$('#grid').innerHTML=l.length?l.map(p=>`<article class="card"><div class="ph" data-act="view" data-v="${p.id}" style="background:${esc(p.col)}22">${p.nw?'<span class="tag">ថ្មី</span>':''}${pimg(p)}</div><div class="info"><b>${esc(p.n)}</b><small>${CATS[p.c]||''} · ${p.st>0?'នៅសល់ '+p.st:'អស់ស្តុក'}</small><b>${money(p.pr)}</b><button class="btn sm" ${p.st<1?'disabled':''} data-act="view" data-v="${p.id}">ជ្រើសទំហំ</button></div></article>`).join(''):'<p class="empty">មិនទាន់មានទំនិញក្នុងប្រភេទនេះទេ។</p>';
}

const CURSEL=()=>`<select class="in cur" id="cur" aria-label="Currency">${Object.keys(RATES).map(c=>`<option ${c==cur?'selected':''}>${c}</option>`).join('')}</select>`;
let pick=null,vsz='M';
function drawView(){const mo=$('#mo');if(!pick){mo.classList.remove('open');mo.innerHTML='';return}const p=pick;
mo.innerHTML=`<div class="mbox"><button class="btn ghost sm mx" data-act="vclose">បិទ</button><div class="ph" style="background:${esc(p.col)}22">${pimg(p)}</div><div class="mi"><small>${CATS[p.c]||''}</small><h3>${esc(p.n)}</h3><b class="mp">${money(p.pr)}</b><small>ទំហំ</small><div class="sizes">${SIZES.map(s=>`<button class="sz ${s==vsz?'on':''}" data-act="sz" data-v="${s}">${s}</button>`).join('')}</div><button class="btn red" style="width:100%" data-act="addv">ដាក់ក្នុងកន្ត្រក</button></div></div>`;mo.classList.add('open')}
function addLine(id,sz){const p=P(id),tot=cart.filter(i=>i.id==id).reduce((a,i)=>a+i.q,0);if(tot>=p.st){toast('ស្តុកមិនគ្រប់គ្រាន់');return}
const it=cart.find(i=>i.id==id&&i.sz==sz);it?it.q++:cart.push({id,sz,q:1});drawCart();toast('បានដាក់ក្នុងកន្ត្រក')}
function drawCart(){
const n=cart.reduce((a,i)=>a+i.q,0),sum=cart.reduce((a,i)=>a+P(i.id).pr*i.q,0),left=FREE_SHIP-sum;
$('#cc').textContent=n;
$('#items').innerHTML=cart.length?cart.map(i=>{const p=P(i.id),k=i.id+'|'+i.sz;return`<div class="ci"><span>${esc(p.n)}<br><small>ទំហំ ${i.sz} · ${money(p.pr)}</small></span><div class="qty"><button data-act="dec" data-v="${k}" aria-label="ដក">−</button>${i.q}<button data-act="inc" data-v="${k}" aria-label="បន្ថែម">+</button></div></div>`}).join(''):'<p class="empty">កន្ត្រកនៅទទេ។ ជ្រើសរើសទំនិញដើម្បីចាប់ផ្តើម។</p>';
$('#co').innerHTML=cart.length?`<div class="ship"><small>${left>0?'ទិញបន្ថែម '+money(left)+' ដើម្បីទទួលបានការដឹកជញ្ជូនឥតគិតថ្លៃ':'អ្នកទទួលបានការដឹកជញ្ជូនឥតគិតថ្លៃ!'}</small><div class="shipbar"><div style="width:${Math.min(100,sum/FREE_SHIP*100)}%"></div></div></div><h3>សរុប ${money(sum)}</h3><input class="in" id="nm" placeholder="ឈ្មោះរបស់អ្នក"><input class="in" id="ph" inputmode="tel" placeholder="លេខទូរស័ព្ទ"><input class="in" id="ad" placeholder="អាសយដ្ឋានដឹកជញ្ជូន"><button class="btn red" style="width:100%;margin-top:.5rem" data-act="order">បញ្ជាទិញ</button>`:'';
}
