/* STORAGE — localStorage persistence. Swap this file for API calls when you add a backend. */
let db;try{db=JSON.parse(localStorage.getItem(K))}catch(e){}
if(!db||!db.p)db=seed();
db.o.forEach(o=>{o.d=o.d||Date.now()});
const save=()=>{try{localStorage.setItem(K,JSON.stringify(db))}catch(e){}};
