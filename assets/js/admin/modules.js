// Config for generic admin CRUD pages. Field spec: 'key:type[:opts]' types: text bi bia bool num date area sel
import {store} from '../core/storage.js';
const B=(k,e)=>({km:k,en:e});
export const MODS={
categories:{f:['name:bi','slug'],cols:['name','slug'],seed:[{id:1,name:B('វីតាមីន','Vitamins'),slug:'vitamins'},{id:2,name:B('រ៉ែ','Minerals'),slug:'minerals'},{id:3,name:B('ប្រេង','Oils'),slug:'oils'},{id:4,name:B('ប្រូតេអ៊ីន','Protein'),slug:'protein'},{id:5,name:B('សុខុមាលភាព','Wellness'),slug:'wellness'}]},
customers:{f:['name','phone','email'],cols:['name','phone','email'],seed:[{id:1,name:'Sokha Chan',phone:'012345678',email:'sokha@example.com'},{id:2,name:'Dara Kim',phone:'098765432',email:'dara@example.com'}]},
promotions:{f:['title:bi','discount:num','start:date','end:date','active:bool'],cols:['title','discount','end','active'],seed:[{id:1,title:B('បញ្ចុះតម្លៃវីតាមីន C','Vitamin C offer'),discount:20,start:'2026-11-01',end:'2026-11-30',active:true}]},
coupons:{f:['code','percent:num','active:bool'],cols:['code','percent','active'],seed:[{id:1,code:'WELCOME10',percent:10,active:true}]},
banners:{f:['title:bi','link','active:bool'],cols:['title','link','active'],seed:[{id:1,title:B('សុខភាពប្រចាំថ្ងៃ','Everyday wellness'),link:'products.html',active:true}]},
blog:{key:'blog',f:['title:bi','body:bia','date:date'],cols:['title','date'],seed:[{id:1,title:B('តើគ្រឿងបំប៉នជាអ្វី?','What are supplements?'),body:B('គ្រឿងបំប៉នគឺជាផលិតផលបន្ថែមលើរបបអាហារ។ វាមិនជំនួសអាហារ ឬថ្នាំទេ។ (អត្ថបទគំរូ)','Supplements add to a diet. They do not replace food or medicine. (Sample article)'),date:'2026-10-20'},{id:2,title:B('អានស្លាកផលិតផល','Reading a product label'),body:B('សូមអានកម្រិតប្រើ ការព្រមាន និងសមាសធាតុជានិច្ច។ (អត្ថបទគំរូ)','Always read the dose, warnings and ingredients. (Sample article)'),date:'2026-10-27'}]},
reviews:{f:['product','author','rating:num','comment:area','approved:bool'],cols:['product','author','rating','approved'],seed:[{id:1,product:'Vitamin C 500mg',author:'Sokha',rating:5,comment:'Sample review',approved:true}]},
payments:{f:['order','method:sel:cod|khqr','amount:num','status:sel:pending|paid|failed'],cols:['order','method','amount','status'],seed:[{id:1,order:'VC-1001',method:'cod',amount:33,status:'paid'}]},
shipping:{f:['zone','fee:num','days:num'],cols:['zone','fee','days'],seed:[{id:1,zone:'Phnom Penh',fee:2,days:2},{id:2,zone:'Provinces',fee:4,days:4}]},
users:{f:['name','email','role:sel:admin|manager|staff'],cols:['name','email','role'],seed:[{id:1,name:'Admin Demo',email:'admin@example.com',role:'admin'}]}};
export const parse=s=>{const[k,ty='text',o]=s.split(':');return{k,ty,o:o&&o.split('|')}};
export const isBi=d=>d.ty==='bi'||d.ty==='bia';
export const load=n=>{let v=store.get('adm2_'+n);if(!v){v=MODS[n].seed;store.set('adm2_'+n,v)}return v};
export const save=(n,v)=>store.set('adm2_'+n,v);
