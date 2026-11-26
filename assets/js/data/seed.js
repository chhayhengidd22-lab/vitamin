/* DEMO DATA — flagship products, color variants, reviews, inquiries, & orders. */
const seed0 = () => ({
  p: [
    {
      id: 1,
      n: 'អាវយឺតក្រមា Indigo',
      c: 'shirt',
      pr: 18,
      st: 24,
      col: '#232A7A',
      cols: ['#232A7A', '#1B1D29', '#EAE6DC'],
      nw: 1,
      sku: 'KR-001',
      status: 'active',
      mat: 'កប្បាសខ្មែរ ១០០%',
      desc: 'អាវយឺតសាច់ទន់រចនាឡើងជាមួយស្នាមដៃកក្រមា Indigo សម្រាប់ស្លៀកប្រចាំថ្ងៃប្រកបដោយផាសុកភាព។'
    },
    {
      id: 2,
      n: 'អាវពណ៌ក្រហមស្រាល',
      c: 'shirt',
      pr: 20,
      st: 15,
      col: '#C23B2E',
      cols: ['#C23B2E', '#D7C4B0', '#232A7A'],
      sku: 'KR-002',
      status: 'active',
      mat: 'ក្រណាត់ Linen ធម្មជាតិ',
      desc: 'អាវដៃខ្លីកបើករលុងកាត់ដេរពីសាច់ក្រណាត់ Linen ស្រាលខ្យល់ចេញចូលល្អ សមស្របនឹងអាកាសធាតុក្ដៅ។'
    },
    {
      id: 3,
      n: 'ខោជើងវែង Linen',
      c: 'pants',
      pr: 32,
      st: 12,
      col: '#7E825E',
      cols: ['#7E825E', '#1C1E2B', '#C9B79C'],
      sku: 'KR-003',
      status: 'active',
      mat: 'Linen & Cotton Blend',
      desc: 'ខោជើងវែងម៉ូតទំនើបមានផ្នត់ខាងមុខ ទន់ស្រាល ងាយស្រួលពាក់ទាំងពេលធ្វើការ និងដើរលេង។'
    },
    {
      id: 4,
      n: 'ខោខ្លី Summer',
      c: 'pants',
      pr: 22,
      st: 3,
      col: '#C9B79C',
      cols: ['#C9B79C', '#4A5568', '#7E825E'],
      sku: 'KR-004',
      status: 'active',
      mat: 'កប្បាស Twill ទម្ងន់ស្រាល',
      desc: 'ខោខ្លីកាត់ដេរយ៉ាងប្រណិតពណ៌ខ្សាច់ធម្មជាតិ ផ្ដល់ភាពស្រស់ស្រាយគ្រប់ជំហាន។'
    },
    {
      id: 5,
      n: 'រ៉ូបវែង Phnom Penh',
      c: 'dress',
      pr: 45,
      st: 8,
      col: '#12163F',
      cols: ['#12163F', '#5E2B3A'],
      nw: 1,
      sku: 'KR-005',
      status: 'active',
      mat: 'សូត្រលាយកប្បាស',
      desc: 'រ៉ូបវែងពណ៌ Indigo ជ្រៅរំលេចដោយទម្រង់ស្អាតថ្លៃថ្នូរ សម្រាប់កម្មវិធីផ្លូវការ ឬពេលល្ងាច។'
    },
    {
      id: 6,
      n: 'រ៉ូបសក្រមា',
      c: 'dress',
      pr: 39,
      st: 10,
      col: '#A6465F',
      cols: ['#A6465F', '#232A7A'],
      sku: 'KR-006',
      status: 'active',
      mat: 'សាច់ក្រណាត់ Crepe និងខ្សែក្រមា',
      desc: 'រ៉ូបរុំចង្កេះដៃវាលរចនាដោយខ្សែក្រវាត់ក្រមាត្បាញដោយដៃ លើកសម្រស់បែបសម័យ និងប្រពៃណី។'
    },
    {
      id: 7,
      n: 'អាវក្រៅ Bomber',
      c: 'coat',
      pr: 58,
      st: 6,
      col: '#3B5B4A',
      cols: ['#3B5B4A', '#12163F'],
      nw: 1,
      sku: 'KR-007',
      status: 'active',
      mat: 'Cotton Gabardine ក្រាស់ល្មម',
      desc: 'អាវក្រៅ Bomber សាច់រឹងមាំមានខ្សែរូតលង្ហិន និងស្រទាប់ខាងក្នុងទន់រលោង។'
    },
    {
      id: 8,
      n: 'អាវក្រៅ Denim',
      c: 'coat',
      pr: 52,
      st: 2,
      col: '#2D4168',
      cols: ['#2D4168', '#1C1E2B'],
      sku: 'KR-008',
      status: 'active',
      mat: 'Raw Selvedge Denim 12oz',
      desc: 'អាវក្រៅខូវប៊យកាត់ដេរតាមទម្រង់បុរាណ ភ្ជាប់ឡេវលង្ហិនធន់នឹងការប្រើប្រាស់បានយូរ។'
    }
  ],
  o: [
    { id: 1001, nm: 'សុខា', ph: '012 345 678', city: 'Phnom Penh', pay: 'COD', ship: 0, disc: 0, it: [{ id: 1, q: 2, sz: 'M', pr: 18 }, { id: 5, q: 1, sz: 'S', pr: 45 }], s: 'ថ្មី' },
    { id: 1002, nm: 'ដារ៉ា', ph: '098 765 432', city: 'Siem Reap', pay: 'ABA KHQR', ship: 4, disc: 0, it: [{ id: 7, q: 1, sz: 'L', pr: 58 }], s: 'កំពុងដឹក' },
    { id: 1003, nm: 'ស្រីពៅ', ph: '077 111 222', city: 'Phnom Penh', pay: 'COD', ship: 4, disc: 0, it: [{ id: 3, q: 1, sz: 'M', pr: 32 }, { id: 2, q: 2, sz: 'S', pr: 20 }], s: 'បានដល់' }
  ],
  r: [
    { id: 1, pid: 1, nm: 'សុវណ្ណ', rt: 5, txt: 'សាច់ក្រណាត់ទន់ល្អ ពាក់ស្រួលខ្លាំងក្នុងអាកាសធាតុក្ដៅ។', d: Date.now() - 4 * 864e5 },
    { id: 2, pid: 5, nm: 'ម៉ានី', rt: 5, txt: 'ម៉ូតរ៉ូបស្អាតថ្លៃថ្នូរ ដេរផ្ចិតផ្ចង់ខ្លាំង។', d: Date.now() - 3 * 864e5 },
    { id: 3, pid: 7, nm: 'វិចិត្រ', rt: 5, txt: 'អាវក្រៅសាច់ក្រាស់ល្មម សមល្អឥតខ្ចោះ។', d: Date.now() - 2 * 864e5 },
    { id: 4, pid: 3, nm: 'ចន្ទ្រា', rt: 4, txt: 'ខោ Linen ស្រាល ងាយស្រួលពាក់ធ្វើការ។', d: Date.now() - 1 * 864e5 }
  ],
  inq: [
    { id: 1, nm: 'បូផា', ph: '012 889 900', subj: 'សួរពីទំហំពិសេស', msg: 'តើអាចកាត់រ៉ូបវែង Phnom Penh ទំហំពិសេសបានទេ?', st: 'ថ្មី', d: Date.now() - 18 * 36e5 }
  ]
});

const seed = () => {
  const x = seed0();
  const Z = ['XS', 'S', 'M', 'L', 'XL'];
  const N = ['វិចិត្រ', 'ម៉ានី', 'ចន្ទ្រា', 'ពេជ្រ', 'សុវណ្ណ', 'បូផា'];
  let r = 7;
  const R = n => (((r = (r * 9301 + 49297) % 233280) / 233280) * n) | 0;
  x.o.forEach((o, i) => {
    o.d = Date.now() - (i * 2 + 1) * 864e5;
    o.ad = 'St. 240, Daun Penh';
    o.it.forEach(t => { t.sz = t.sz || 'M'; });
  });
  for (let i = 0; i < 12; i++) {
    const a = x.p[R(8)], b = x.p[R(8)];
    const it = [{ id: a.id, q: 1 + R(2), sz: Z[R(5)], pr: a.pr }];
    if (b.id != a.id) it.push({ id: b.id, q: 1, sz: Z[R(5)], pr: b.pr });
    const sub = it.reduce((s, k) => s + k.pr * k.q, 0);
    x.o.push({
      id: 1004 + i,
      nm: N[R(6)],
      ph: '0' + (10 + R(80)) + ' ' + (100 + R(899)) + ' ' + (100 + R(899)),
      city: CITIES[R(4)],
      ad: 'Phnom Penh',
      pay: R(2) ? 'COD' : 'ABA KHQR',
      ship: sub >= FREE_SHIP ? 0 : SHIP_FEE,
      disc: 0,
      d: Date.now() - R(7 * 24) * 36e5,
      it,
      s: STATUS[R(6) % 5]
    });
  }
  return x;
};
