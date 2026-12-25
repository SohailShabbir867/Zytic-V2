import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { SectionTitle } from './ui';
import { useScene } from './motion';

const results = [
  { count: 16, suffix: ' hrs', label: 'Saved each week at Northstar Performance Media' },
  { count: 1284, suffix: '', label: 'Weekly automations at Apex Outbound Lab' },
  { count: 38400, prefix: '$', label: 'Monthly recurring revenue at Veloce Growth Partners' },
];
const number = new Intl.NumberFormat('en-US', { maximumFractionDigits: 1 });
function updateStage(scene, rect) {
  const height = scene.firstElementChild.offsetHeight;
  const progress = -rect.top / Math.max(1, rect.height - height);
  const stage = progress < .26 ? 0 : progress < .61 ? 1 : 2;
  scene.dataset.stage = stage;
  if (rect.top > height * .54) return;
  const panel = scene.querySelectorAll('.result')[stage];
  if (panel.dataset.played) return;
  panel.dataset.played = 'true';

  // Finish the number even when the visitor stops scrolling during the wipe.
  const output = panel.querySelector('b');
  const start = performance.now();
  const tick = now => {
    if (!scene.isConnected) return;
    const progress = Math.min(1, (now - start) / 840);
    const value = Math.round(results[stage].count * (1 - (1 - progress) ** 4));
    output.textContent = number.format(value);
    if (progress < 1) requestAnimationFrame(tick);
  };
  tick(start);
}

export function Impact() {
  const ref = useRef(null);
  useScene(ref, updateStage);
  return <section ref={ref} className="impact">
    <div className="impact-view">
      <SectionTitle tag="Our impact">Results from<br /> real agency projects</SectionTitle>
      {results.map(({ count, label, prefix, suffix }) =>
        <div key={label} className="result">
          <strong aria-hidden="true">{prefix}<b>{number.format(count)}</b>{suffix}</strong>
          <span className="sr">{prefix}{number.format(count)}{suffix}</span>
          <p>{label}</p>
        </div>)}
      <div className="horizon" />
    </div>
  </section>;
}

export function Estimate() {
  const [clients, setClients] = useState(16);
  const [annual, setAnnual] = useState(false);
  const hours = clients * 1.45 * (annual ? 50 : 1);
  return <section className="estimate">
    <SectionTitle tag="Capacity estimate">How much time could<br /> your team get back?</SectionTitle>
    <div className="calculator" data-reveal>
      <h3>Active retainer clients</h3>
      <div className="switch">
        <button role="switch" aria-checked={annual} aria-label="Show yearly estimate" onClick={() => setAnnual(!annual)}>
          <span>Weekly</span><i /><span>Yearly</span>
        </button>
      </div>
      <label htmlFor="retainers"><span>{clients} clients</span> <span>4 – 60</span></label>
      <input type="range" id="retainers" min="4" max="60" value={clients} onChange={e => setClients(Number(e.target.value))} />
      <div className="presets">{[4, 16, 30, 60].map(n =>
        <button key={n} onClick={() => setClients(n)} aria-pressed={clients === n}>{n}</button>)}</div>
      <output htmlFor="retainers">
        <span><strong>{number.format(hours)} hrs</strong>Time saved</span>
        <span><strong>${number.format(Math.round(hours * 35))}</strong>Capacity value</span>
      </output>
      <p>Estimate based on 1.45 hours saved per client each week, 50 working weeks a year and $35 per hour. Actual savings depend on your workflow.</p>
      <div className="actions">
        <Link className="pill green" to="/contact?service=ai-agents">Automate tasks</Link>
        <Link className="pill tint" to="/services#agency-fit">Agency fit</Link>
      </div>
    </div>
  </section>;
}
