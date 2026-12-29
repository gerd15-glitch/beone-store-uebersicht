const q = document.getElementById('q');
const count = document.getElementById('count');
const TOTAL = 4116;
const drawer = document.getElementById('drawer');
const scrim = document.getElementById('scrim');
const burger = document.querySelector('.burger');
let sub = 'all';
function setDrawer(open) {
  drawer.classList.toggle('open', open);
  scrim.classList.toggle('open', open);
  burger.setAttribute('aria-expanded', String(open));
}
burger.addEventListener('click', () => setDrawer(!drawer.classList.contains('open')));
document.querySelector('.close').addEventListener('click', () => setDrawer(false));
scrim.addEventListener('click', () => setDrawer(false));
document.querySelectorAll('.row.on').forEach(r => r.addEventListener('click', e => {
  const m = r.nextElementSibling;
  if (m && m.classList.contains('subs-menu')) { e.preventDefault(); m.hidden = !m.hidden; }
}));
document.addEventListener('keydown', e => { if (e.key === 'Escape') setDrawer(false); });
function apply() {
  const term = q ? q.value.trim().toLowerCase() : '';
  let shown = 0;
  document.querySelectorAll('[data-section]').forEach(s => {
    const subOk = sub === 'all' || s.dataset.sub === sub || s.dataset.sub.startsWith(sub + ' / ');
    let n = 0;
    s.querySelectorAll('.card').forEach(c => {
      const ok = !term || c.dataset.search.includes(term);
      c.classList.toggle('hidden', !ok);
      if (ok) n++;
    });
    s.classList.toggle('hidden', !subOk || n === 0);
    if (subOk) shown += n;
  });
  if (count) count.textContent = shown + ' von ' + TOTAL + ' Produkten';
}
if (q) q.addEventListener('input', apply);
function selectSub(name) {
  sub = name;
  document.querySelectorAll('.sub, .sub-item').forEach(x => x.classList.toggle('on', x.dataset.sub === name));
  document.querySelectorAll('.lvl').forEach(r => { const p = r.dataset.parent; r.hidden = !(p === '' || (name !== 'all' && (name === p || name.startsWith(p + ' / ')))); });
  apply();
}
document.querySelectorAll('.sub, .sub-item').forEach(b => b.addEventListener('click', () => {
  selectSub(b.dataset.sub);
  setDrawer(false);
  window.scrollTo({ top: 0 });
}));
if (location.hash.startsWith('#sub=')) {
  const name = decodeURIComponent(location.hash.slice(5));
  if ([...document.querySelectorAll('.sub')].some(x => x.dataset.sub === name)) selectSub(name);
}
function setMain(t) {
  const c = t.closest('.card');
  c.querySelector('.main').src = t.src;
  c.querySelectorAll('.thumbs img').forEach(i => i.classList.toggle('on', i === t));
}
document.addEventListener('pointerdown', e => {
  const a = e.target.closest('.save');
  if (!a) return;
  const c = a.closest('.card');
  a.href = c.querySelector('.main').src;
  a.download = c.dataset.title + '.jpg';
});
