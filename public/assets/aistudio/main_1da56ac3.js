/* STOREFRONT ENTRY — runs last. */
const TITLE={km:'KROMA — ម៉ាកសម្លៀកបំពាក់',en:'KROMA — Fashion Store'};
function route(k){applyLang(TITLE);shop();if(k!==true)scrollTo(0,0);tx()}
addEventListener('input',e=>{if(e.target.id=='q')drawGrid()});
addEventListener('keydown',e=>{if(e.key=='Escape'){pick=null;drawView();$('#dr').classList.remove('open')}});
route();
