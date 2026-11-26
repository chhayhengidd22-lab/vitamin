// Safe LocalStorage wrapper (demo only: not a secure database)
export const store={get(k,d){try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){console.error(e)}}};
