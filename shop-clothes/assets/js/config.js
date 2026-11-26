/* GLOBAL CONFIG — brand, categories, sizes, currencies, shipping, promo codes, store contact & ABA details. */
const K = 'kroma_v1';
const CATS = { shirt: 'អាវ', pants: 'ខោ', dress: 'រ៉ូប', coat: 'អាវក្រៅ' };
const PATH = {
  shirt: 'M30 14 L42 10 Q50 20 58 10 L70 14 L92 30 L82 44 L72 38 L72 90 L28 90 L28 38 L18 44 L8 30 Z',
  coat: 'M28 12 L42 8 L50 30 L58 8 L72 12 L94 30 L84 46 L74 40 L74 92 L26 92 L26 40 L16 46 L6 30 Z',
  pants: 'M30 8 H70 L76 94 H54 L50 40 L46 94 H24 Z',
  dress: 'M38 6 H62 L58 32 L82 94 H18 L42 32 Z'
};
const BRAND = 'KROMA';
let FREE_SHIP = 75;
const SHIP_FEE = 4;
const SIZES = ['XS', 'S', 'M', 'L', 'XL'];
const RATES = { USD: 1, EUR: 0.92, THB: 35, KHR: 4100 };
const PROMOS = { KROMA10: { type: 'pct', val: 10 }, WELCOME5: { type: 'flat', val: 5 } };
const CITIES = ['Phnom Penh', 'Siem Reap', 'Battambang', 'Sihanoukville', 'Kampot', 'Other Province'];
const STATUS = ['ថ្មី', 'កំពុងរៀបចំ', 'កំពុងដឹក', 'បានដល់', 'បានលុបចោល'];
const CANC = 'បានលុបចោល';

const STORE_CFG = {
  phone: '012 345 678',
  email: 'hello@kroma.example',
  addr: '#42 St. 240, Daun Penh, Phnom Penh',
  hours: 'ម៉ោង ៩:០០ – ២០:០០ រាល់ថ្ងៃ',
  telegram: 'kroma_atelier',
  abaName: 'KROMA ATELIER',
  abaNo: '001 240 888'
};

try {
  const cf = JSON.parse(localStorage.getItem('kroma_cfg'));
  if (cf) {
    if (cf.freeShip >= 0) FREE_SHIP = cf.freeShip;
    Object.assign(RATES, cf.rates || {});
    if (cf.store) Object.assign(STORE_CFG, cf.store);
  }
} catch (e) {}
