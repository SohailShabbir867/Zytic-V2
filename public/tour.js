// The tour drives an isolated copy of the live homepage, leaving normal browsing untouched.
const stage = document.querySelector('#stage');
const frame = document.querySelector('iframe');
const play = document.querySelector('#play');
const progress = document.querySelector('progress');
const cursor = document.querySelector('#cursor');
const duration = Number(progress.max);
const smooth = n => n * n * (3 - 2 * n);
const mix = (a, b, t) => a + (b - a) * t;

function sample(keys, time) {
  for (let i = 1; i < keys.length; i++) {
    const [end, ...target] = keys[i];
    if (end < time) continue;
    const [start, ...from] = keys[i - 1];
    return from.map((v, j) => mix(v, target[j], smooth((time - start) / (end - start))));
  }
  return keys.at(-1).slice(1);
}

async function init() {
  const doc = frame.contentDocument;
  const site = frame.contentWindow;
  const find = selector => doc.querySelector(selector);
  const style = doc.createElement('style');
  style.textContent = `
    html { scrollbar-width: none; }
    html::-webkit-scrollbar, .loader, .showcase .tag, .showcase .controls, .estimate .tag { display: none; }
    .mast.scrolled:not(.inverse) { background: #fffaf130; }
    .offerings { padding-top: 118px; }
    .services-grid { margin-top: 52px; }
    .showcase, .estimate { padding-top: 130px; }
    .gallery, .calculator { margin-top: 36px; }
    .insights { padding-top: 118px; }
    .articles { margin-top: 54px; }
    .article-photo { height: calc(370px - var(--i) * 56px); }
    .brief-cover form { margin-top: 34px; }
    .hero-body * { animation: none !important; }
    .insights .controls { margin-top: -55px; }
    .insights .controls button:last-child { position: relative; }
    .insights .controls button.preview-hover { background: var(--green); }
    footer { padding-top: 370px; }
  `;
  doc.head.append(style);
  doc.querySelectorAll('img').forEach(image => { image.loading = 'eager'; });
  await doc.fonts.ready;
  const top = selector => find(selector).getBoundingClientRect().top + site.scrollY;
  const impact = top('.impact');
  const travel = find('.impact').offsetHeight - site.innerHeight;
  const ending = doc.documentElement.scrollHeight - site.innerHeight;
  const scenes = [
    [0, 0], [.65, 0], [1.38, top('.offerings')], [3.2, top('.offerings')],
    [3.94, impact], [4.42, impact], [4.72, impact + travel * .43], [6.02, impact + travel * .43],
    [6.3, impact + travel * .83], [7.85, impact + travel * .83],
    [8.68, top('.estimate')], [9.88, top('.estimate')],
    [10.6, top('.showcase')], [12.9, top('.showcase')],
    [13.64, top('.brief-cover')], [15.46, top('.brief-cover')],
    [16.17, top('.insights')], [18.84, top('.insights')],
    [19.6, top('.invitation') - 76], [20.68, top('.invitation') - 76],
    [21.38, ending], [22.56, ending], [22.58, 0], [24, 0]
  ];
  // Seconds, pitch, yaw, roll. Switch sides at the edge of the closing flip.
  const camera = [
    [0,0,0,0], [.55,0,0,0], [1.95,9,-14,-4.2], [7.65,9,-14,-4.2],
    [8.8,5,5,1.6], [10.7,3,0,0], [14.65,3,0,0],
    [16.32,6,-6,-1.5], [18.54,6,-6,-1.5], [19.8,5,7,2.5],
    [22,5,7,2.5], [22.57,0,90,0], [22.571,0,-90,0], [23.35,4,-5,-1], [24,0,0,0]
  ];
  const pointer = [
    [0,720,515],[1.38,180,633],[1.81,180,633],[2.11,518,673],[2.36,518,673],
    [2.56,880,640],[2.8,880,640],[3,1240,645],[3.28,1240,645],[3.95,724,725],
    [7.85,724,725],[8.9,788,554],[10.55,720,755],[13.63,720,755],[14.25,256,712],[14.67,256,712],[15.55,720,755],[16.55,1359,853],
    [18.66,1359,853],[19.75,725,650],[22,690,438]
  ];
  const cards = doc.querySelectorAll('.offering');
  const nextArticle = find('button[aria-label="Next article"]');
  const cues = [
    [8.95, '.presets button:nth-child(3)'],
    [11.55, 'button[aria-label="Next project"]'],
    [14.3, '.stages button:nth-child(2)'],
    [17.28, 'button[aria-label="Next article"]']
  ];
  let cue = 0;
  let elapsed = 0;
  let running = false;
  let previous;
  let frameId;
  let scale;
  function resize() {
    scale = Math.min(innerWidth * .88 / 1440, (innerHeight - 70) * .89 / 940);
    draw();
  }
  function draw() {
    const [x, y, z] = sample(camera, elapsed);
    stage.style.transform = 'scale(' + scale + ') perspective(3000px) rotateX(' + x + 'deg) rotateY(' + y + 'deg) rotateZ(' + z + 'deg)';
    site.scrollTo(0, sample(scenes, elapsed)[0]);
    const [left, top] = sample(pointer, elapsed);
    cursor.style.transform = 'translate(' + left + 'px,' + top + 'px)';
    cursor.style.opacity = elapsed < .8 || elapsed > 22 ? '0' : '1';
    cards.forEach((card, i) => card.classList.toggle('preview-hover',
      elapsed > 1.36 && elapsed < 3.25 && Math.floor(left / 360) === i));
    nextArticle.classList.toggle('preview-hover', elapsed > 16.85 && elapsed < 17.7);
    while (cue < cues.length && elapsed >= cues[cue][0]) find(cues[cue++][1]).click();
    progress.value = elapsed;
  }
  function tick(now) {
    if (!running) return;
    if (previous) elapsed = Math.min(duration, elapsed + Math.min(now - previous, 100) / 1000);
    previous = now;
    draw();
    if (elapsed < duration) frameId = requestAnimationFrame(tick);
    else { running = false; play.textContent = 'Replay'; }
  }
  function toggle() {
    if (elapsed === duration) { location.reload(); return; }
    running = !running;
    previous = null;
    play.textContent = running ? 'Pause' : 'Play';
    cancelAnimationFrame(frameId);
    if (running) frameId = requestAnimationFrame(tick);
  }
  window.addEventListener('resize', resize);
  window.addEventListener('keydown', e => {
    if (e.key === 'Escape') location.href = './';
    if (e.code === 'Space' && e.target !== play) { e.preventDefault(); toggle(); }
  });
  document.addEventListener('visibilitychange', () => { if (document.hidden && running) toggle(); });
  resize();
  play.disabled = false;
  play.addEventListener('click', toggle);
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) toggle();
}
window.addEventListener('load', init, { once: true });
