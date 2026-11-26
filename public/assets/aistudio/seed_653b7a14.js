/* DEMO DATA — products & orders. Add/edit products here (or in the Admin). Replace with a real API later. */
const seed0=()=>({p:[
{id:1,n:'អាវយឺតក្រមា Indigo',c:'shirt',pr:18,st:24,col:'#232A7A',nw:1},
{id:2,n:'អាវពណ៌ក្រហមស្រាល',c:'shirt',pr:20,st:15,col:'#D8342B'},
{id:3,n:'ខោជើងវែង Linen',c:'pants',pr:32,st:12,col:'#8a8f6a'},
{id:4,n:'ខោខ្លី Summer',c:'pants',pr:22,st:3,col:'#c9b79c'},
{id:5,n:'រ៉ូបវែង Phnom Penh',c:'dress',pr:45,st:8,col:'#12122A',nw:1},
{id:6,n:'រ៉ូបសក្រមា',c:'dress',pr:39,st:10,col:'#b4476b'},
{id:7,n:'អាវក្រៅ Bomber',c:'coat',pr:58,st:6,col:'#3b5b4a'},
{id:8,n:'អាវក្រៅ Denim',c:'coat',pr:52,st:2,col:'#4a6fa5'}],
o:[{id:1001,nm:'សុខា',ph:'012 345 678',it:[{id:1,q:2},{id:5,q:1}],s:'ថ្មី'},{id:1002,nm:'ដារ៉ា',ph:'098 765 432',it:[{id:7,q:1}],s:'កំពុងដឹក'},{id:1003,nm:'ស្រីពៅ',ph:'077 111 222',it:[{id:3,q:1},{id:2,q:2}],s:'បានដល់'}]});

const seed=()=>{const x=seed0(),Z=['XS','S','M','L','XL'],N=['វិចិត្រ','ម៉ានី','ចន្ទ្រា','ពេជ្រ','សុវណ្ណ','បូផា'];let r=7;const R=n=>((r=(r*9301+49297)%233280)/233280*n)|0;
x.o.forEach((o,i)=>{o.d=Date.now()-(i*2+1)*864e5;o.ad='Phnom Penh';o.it.forEach(t=>t.sz='M')});
for(let i=0;i<12;i++){const a=x.p[R(8)],b=x.p[R(8)],it=[{id:a.id,q:1+R(2),sz:Z[R(5)]}];if(b.id!=a.id)it.push({id:b.id,q:1,sz:Z[R(5)]});
x.o.push({id:1004+i,nm:N[R(6)],ph:'0'+(10+R(80))+' '+(100+R(899))+' '+(100+R(899)),ad:'Phnom Penh',d:Date.now()-R(7*24)*36e5,it,s:STATUS[R(6)%5]})}
return x};