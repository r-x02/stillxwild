const P = window.PHOTOS, TILT = [-1.4, .8, -.5, 1.3, 0, -.9, .6], BATCH = 18;
const $ = (s) => document.querySelector(s), wall = $('#wall'), box = $('dialog'), big = $('#big');
const num = (i) => '#' + String(i + 1).padStart(3, '0');
let shown = 0, cur = 0, startX = 0;

function addBatch() {
  const part = document.createDocumentFragment();
  for (let i = shown; i < Math.min(P.length, shown + BATCH); i++) {
    const fig = document.createElement('figure');
    fig.className = 'hang f' + (i % 3);
    fig.style.setProperty('--tilt', TILT[i % 7] + 'deg');
    fig.innerHTML = `<button class="frame" aria-label="View photograph ${num(i)}"><span class="mat"><img alt="Photograph ${num(i)}" decoding="async" loading="${i < 6 ? 'eager' : 'lazy'}"></span></button><figcaption>${num(i)}</figcaption>`;
    fig.querySelector('img').src = P[i].s;
    fig.querySelector('button').onclick = () => { show(i); box.showModal(); };
    part.append(fig);
  }
  wall.append(part);
  shown = Math.min(P.length, shown + BATCH);
}

// Add the next frames shortly before the visitor reaches the bottom.
const watcher = new IntersectionObserver(([e]) => {
  if (!e.isIntersecting) return;
  addBatch();
  watcher.unobserve($('#more'));
  if (shown < P.length) watcher.observe($('#more'));
}, { rootMargin: '900px' });
addBatch();
watcher.observe($('#more'));

function show(i) {
  cur = (i + P.length) % P.length;
  big.src = P[cur].s;                       // instant preview
  $('#cap').textContent = num(cur);
  const full = new Image(), wanted = cur;
  full.onload = () => { if (cur === wanted) big.src = full.src; };
  full.src = P[cur].f;
  big.alt = 'Photograph ' + num(cur);
  new Image().src = P[(cur + 1) % P.length].f; // warm up the next one
}
$('#prev').onclick = () => show(cur - 1);
$('#next').onclick = () => show(cur + 1);
$('.close').onclick = () => box.close();
box.onkeydown = (e) => { if (e.key === 'ArrowLeft') show(cur - 1); if (e.key === 'ArrowRight') show(cur + 1); };
box.ontouchstart = (e) => (startX = e.touches[0].clientX);
box.ontouchend = (e) => { const d = e.changedTouches[0].clientX - startX; if (Math.abs(d) > 50) show(cur + (d < 0 ? 1 : -1)); };
