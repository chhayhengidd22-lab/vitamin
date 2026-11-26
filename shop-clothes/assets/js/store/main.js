/* STOREFRONT ENTRY — runs last. Auto-advances lookbook hero (paused on hover). */
const TITLE = { km: 'KROMA — ម៉ាកសម្លៀកបំពាក់', en: 'KROMA — Modern Cambodian Fashion' };
let heroHover = false;

function route(k) {
  applyLang(TITLE);
  shop();
  if (k !== true) scrollTo(0, 0);
  tx();
}

addEventListener('input', e => {
  if (e.target.id == 'q') drawGrid();
});

addEventListener('keydown', e => {
  if (e.key == 'Enter' && e.target && e.target.id == 'tq') {
    openTrackerModal(e.target.value);
  }
  if (e.key == 'Escape') {
    pick = null;
    drawView();
    const um = $('#utilmo');
    if (um) {
      um.classList.remove('open');
      um.innerHTML = '';
    }
    const dr = $('#dr');
    if (dr) dr.classList.remove('open');
  }
});

document.addEventListener('mouseover', e => {
  if (e.target.closest && e.target.closest('#hmbox')) heroHover = true;
});
document.addEventListener('mouseout', e => {
  if (e.target.closest && e.target.closest('#hmbox')) heroHover = false;
});

setInterval(() => {
  if (heroHover || pick || ($('#dr') && $('#dr').classList.contains('open'))) return;
  if (!$('#himg')) return;
  heroSlide = (heroSlide + 1) % HERO_SLIDES.length;
  drawHeroSlide();
}, 5000);

route();
