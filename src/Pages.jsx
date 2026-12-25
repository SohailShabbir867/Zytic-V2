import { useEffect, useId, useState } from 'react';
import { Link, useLocation, useSearchParams } from 'react-router-dom';
import { ArrowUpRight, Plus } from 'lucide-react';
import Cal, { getCalApi } from '@calcom/embed-react';
import { asset, services, projects, email, calendar } from './catalog';
import { AGENCY_PLAYBOOKS, CONTACT_BUDGET_OPTIONS, CONTACT_SERVICE_OPTIONS } from './data/pagesContent';
import { PROCESS_STEPS, HERO_CONTENT } from './data/homeContent';
import { Checks, Dialog, Metrics, More, Reader, SectionTitle } from './ui';
import { Estimate } from './Results';
import Toolkit from './Toolkit';

function Intro({ tag, title, description, children }) {
  return <section className="intro">
    <span className="tag">{tag}</span>
    <h1>{title}</h1>
    <p>{description}</p>
    {children}
  </section>;
}

function AgencyFit() {
  const [params] = useSearchParams();
  const [selected, select] = useState(AGENCY_PLAYBOOKS[0]);
  useEffect(() => {
    select(AGENCY_PLAYBOOKS.find(agency => agency.id === params.get('agency')) || AGENCY_PLAYBOOKS[0]);
  }, [params]);
  return <section id="agency-fit" className="agency-fit wrap">
    <SectionTitle tag="Agency fit">What kind of agency<br /> do you run?</SectionTitle>
    <div className="filters">{AGENCY_PLAYBOOKS.map(agency =>
      <Link key={agency.id} className="pill outline" to={'/services?agency=' + agency.id + '#agency-fit'}
        aria-current={selected === agency ? 'true' : undefined}>{agency.label}</Link>)}</div>
    <article className="plan" key={selected.id}>
      <div><h3>{selected.headline}</h3><p>{selected.summary}</p></div>
      <div><Checks items={selected.stackBuilt} />
        <More to={'/contact?service=' + selected.serviceIds[0]}>Talk through this plan</More>
      </div>
    </article>
  </section>;
}

export function Services() {
  return <>
    <Intro tag="What we do" title={<>Software and design<br /> for your agency.</>}
      description="From your first client dashboard to a complete SaaS product, choose the design and engineering help you need.">
      <div className="filters">
        {services.map(s => <Link className="pill outline" key={s.id} to={'/services#' + s.id}>{s.title}</Link>)}
        <Link className="pill outline" to="/services#agency-fit">Agency fit</Link>
      </div>
    </Intro>
    <div className="wrap">
      {services.map(service => <section className="detail" key={service.id} id={service.id} data-reveal>
        <img src={service.image} loading="lazy" alt="" />
        <div>
          <span className="tag">{service.timeline}</span>
          <h2>{service.title}</h2>
          <p>{service.description}</p>
          <Checks items={service.deliverables} />
          <Metrics items={service.outcomes} />
          <Link className="pill green" to={'/contact?service=' + service.id}>Discuss this service</Link>
        </div>
      </section>)}
    </div>
    <AgencyFit />
    <Estimate />
  </>;
}

export function Work() {
  const [category, filter] = useState('All');
  const [study, open] = useState(null);
  const items = projects.filter(p => category === 'All' || p.category === category);
  return <div className="portfolio">
    <div className="portfolio-inner wrap">
      <header className="portfolio-head">
        <div>
          <span className="tag">Selected work</span>
          <h1>Built for agencies<span>.</span></h1>
        </div>
        <p>Custom CRMs, white-label SaaS portals, AI booking pipelines, and cohesive brand systems shipped for high-growth teams.</p>
      </header>
      <div className="portfolio-bar">
        <div className="filters" role="group" aria-label="Filter projects">{['All', ...new Set(projects.map(s => s.category))].map(cat =>
          <button type="button" className="pill outline" key={cat} aria-pressed={category === cat} onClick={() => filter(cat)}>{cat}</button>)}</div>
        <span className="portfolio-count" role="status">{items.length} {items.length === 1 ? 'case study' : 'case studies'}</span>
      </div>
      <section className="work-list" aria-label="Case studies">
        {items.map((p, index) => {
          const reversed = index % 2 === 1;
          const num = String(index + 1).padStart(2, '0');
          return <article className={'study-row' + (reversed ? ' is-reversed' : '')} key={p.id}>
            <div className="study-visual" onClick={() => open(p)}>
              <img src={p.image} alt={`${p.client} — ${p.title}`} loading={index < 2 ? 'eager' : 'lazy'} />
              <span className="study-badge">{p.impact}</span>
              <div className="study-hover-detail" aria-hidden="true">
                <div>
                  <span className="study-hover-label">What we solved</span>
                  <p>{p.challenge}</p>
                </div>
                <span className="study-hover-cta">Inspect case study <ArrowUpRight size={15} /></span>
              </div>
            </div>
            <div className="study-copy">
              <div className="study-eyebrow">
                <span className="study-index">{num}</span>
                <span className="study-divider" aria-hidden="true" />
                <span className="study-category">{p.category}</span>
              </div>
              <h2>{p.client}</h2>
              <p className="study-subtitle">{p.title}</p>
              <p className="study-summary">{p.summary}</p>
              <ul className="study-tags" aria-label="Deliverables">
                {p.deliverables.map(d => <li key={d}>{d}</li>)}
              </ul>
              <dl className="study-kpis">
                {p.metrics.map(m => <div key={m.label}><dt>{m.label}</dt><dd>{m.value}</dd></div>)}
              </dl>
              <div className="study-actions">
                <button type="button" className="study-open-btn" onClick={() => open(p)} aria-label={'View case study for ' + p.client}>
                  <span>View case study</span>
                  <span className="circle"><ArrowUpRight aria-hidden="true" /></span>
                </button>
                <Link className="study-similar" to={'/contact?service=' + p.frameType}>Plan a similar build →</Link>
              </div>
            </div>
          </article>;
        })}
      </section>
      <aside className="work-cta">
        <div>
          <span className="tag">Next project</span>
          <h2>Have a similar system to build?</h2>
          <p>Share your workflow bottlenecks and we’ll map out the clearest architecture, timeline, and scope.</p>
        </div>
        <div className="actions">
          <Link className="pill green" to="/book">Book a free call</Link>
          <Link className="pill outline" to="/contact">Send a project brief</Link>
        </div>
      </aside>
    </div>
    {study && <Reader item={study} close={() => open(null)} />}
  </div>;
}

function ProcessStep({ step }) {
  const [preview, setPreview] = useState(false);
  const [pinned, setPinned] = useState(false);
  const panelId = useId();
  const expanded = preview || pinned;

  function toggle(event) {
    event.preventDefault();
    // Clicking a preview keeps it open after the pointer leaves.
    if (pinned) setPreview(false);
    setPinned(!pinned);
  }

  return (
    <div
      className="process-step"
      onPointerEnter={event => {
        if (event.pointerType === 'mouse' && event.buttons === 0) setPreview(true);
      }}
      onPointerLeave={() => setPreview(false)}
    >
      <button className="process-toggle" type="button" onClick={toggle}
        aria-expanded={expanded} aria-controls={panelId}>
        <span>{step.duration}</span>
        <strong>{step.title}</strong>
        <Plus aria-hidden="true" />
      </button>
      <div id={panelId} className="process-panel" aria-hidden={!expanded} inert={!expanded ? '' : undefined}>
        <div className="process-panel-inner">
          <img loading="lazy" src={step.image} alt="" />
          <div><p>{step.details}</p><Checks items={step.deliverables} /></div>
        </div>
      </div>
    </div>
  );
}

export function About() {
  return <>
    <Intro tag="Who we are" title={<>Good ideas deserve<br /> better software.</>}
      description="We bring strategy, design and engineering together to help agencies do their best work.">
      <div className="actions"><Link className="pill green" to="/contact">Talk to us</Link><More to="/work">Our work</More></div>
    </Intro>
    <section className="about wrap">
      <img src={asset('images/studio.webp')} alt="Designers reviewing a visual identity together" />
      <div className="story" data-reveal>
        <h2>Built for the work behind the work.</h2>
        <div><p>Agencies juggle client approvals, sales calls and campaign reports every day. We build tools around the way your team handles that work.</p>
        <p>{HERO_CONTENT.subtitle}</p></div>
      </div>
      <SectionTitle tag="Our process">How we work</SectionTitle>
      <div className="steps">
        {PROCESS_STEPS.map(step => <ProcessStep key={step.title} step={step} />)}
      </div>
      <Toolkit />
    </section>
  </>;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function BriefForm() {
  const { search } = useLocation();
  const [selected, setSelected] = useState([]);
  const [budget, setBudget] = useState('');
  const [stage, setStage] = useState('');
  const [name, setName] = useState('');
  const [workEmail, setWorkEmail] = useState('');
  const [agency, setAgency] = useState('');
  const [notes, setNotes] = useState('');
  const [website, setWebsite] = useState('');
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | sending | sent
  const [submitError, setSubmitError] = useState('');
  const [sentSummary, setSentSummary] = useState(null);
  const [draft, setDraft] = useState(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(search);
    const id = services.findIndex(s => s.id === params.get('service'));
    setSelected(id === -1 ? [] : [CONTACT_SERVICE_OPTIONS[id]]);
    setBudget(CONTACT_BUDGET_OPTIONS.includes(params.get('budget')) ? params.get('budget') : '');
    setStage(['Idea', 'Prototype', 'Live'].includes(params.get('stage')) ? params.get('stage') : '');
  }, [search]);

  function validate() {
    const next = {};
    if (!selected.length) next.services = 'Please choose at least one service.';
    if (name.trim().length < 2) next.name = 'Please enter your name.';
    if (!EMAIL_RE.test(workEmail.trim())) next.email = 'Please enter a valid work email address.';
    if (notes.trim().length < 10) next.notes = 'Please share a brief overview of your project goals (at least 10 characters).';
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  function buildDraft() {
    const subject = 'Project inquiry — ' + selected.join(', ');
    const body = [
      'Hello Zytic team,', '',
      'Name: ' + name.trim(),
      'Work email: ' + workEmail.trim(),
      'Agency: ' + (agency.trim() || 'Not provided'),
      'Services: ' + selected.join(', '),
      'Budget range: ' + (budget || 'Still deciding'),
      'Stage: ' + (stage || 'Not provided'),
      '', 'Project goals', notes.trim(),
    ].join('\n');
    return {
      body,
      href: 'mailto:' + email + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body),
    };
  }

  async function submitBrief(event) {
    event.preventDefault();
    setSubmitError('');
    if (!validate()) return;

    setStatus('sending');
    const payload = {
      name: name.trim(),
      email: workEmail.trim(),
      agency: agency.trim(),
      services: selected,
      budget,
      stage,
      notes: notes.trim(),
      website,
    };

    try {
      const resp = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const contentType = resp.headers.get('content-type') || '';
      const data = contentType.includes('application/json') ? await resp.json() : null;

      if (resp.ok && data?.ok) {
        setSentSummary(payload);
        setStatus('sent');
        return;
      }

      if (resp.status === 400 && data?.field) {
        setErrors(prev => ({ ...prev, [data.field]: data.error }));
        setStatus('idle');
        return;
      }

      // Server unreachable or email credentials not configured yet — offer copyable draft fallback
      setStatus('idle');
      setSubmitError(data?.error || 'Direct delivery is currently unavailable on this host. You can copy or send your brief below.');
      setDraft(buildDraft());
    } catch {
      setStatus('idle');
      setSubmitError('Could not reach the mail server. You can copy or send your brief via email below.');
      setDraft(buildDraft());
    }
  }

  function copyDraft() {
    if (!draft) return;
    navigator.clipboard?.writeText(draft.body).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  function resetForm() {
    setSelected([]);
    setBudget('');
    setStage('');
    setName('');
    setWorkEmail('');
    setAgency('');
    setNotes('');
    setErrors({});
    setSubmitError('');
    setSentSummary(null);
    setStatus('idle');
  }

  if (status === 'sent' && sentSummary) {
    return <div className="brief-success" role="status" aria-live="polite">
      <span className="tag">Inquiry sent</span>
      <h2>Thanks, {sentSummary.name}. We’ve got your brief.</h2>
      <p>Your inquiry has been delivered directly to our inbox. We’ll review the details and reply to <strong>{sentSummary.email}</strong> within one business day.</p>
      <dl className="brief-success-summary">
        <div><dt>Services</dt><dd>{sentSummary.services.join(', ')}</dd></div>
        <div><dt>Budget</dt><dd>{sentSummary.budget || 'Still deciding'}</dd></div>
        <div><dt>Stage</dt><dd>{sentSummary.stage || 'Not specified'}</dd></div>
      </dl>
      <div className="actions">
        <Link className="pill green" to="/book">Book a 30-min call</Link>
        <button type="button" className="pill outline" onClick={resetForm}>Send another inquiry</button>
      </div>
    </div>;
  }

  return <form className="brief-form" onSubmit={submitBrief} noValidate>
    <div className="hp-field" aria-hidden="true">
      <label>Website<input name="website" value={website} onChange={e => setWebsite(e.target.value)} tabIndex={-1} autoComplete="off" /></label>
    </div>
    <fieldset>
      <legend>Which services do you need?<span className="req" aria-hidden="true">*</span></legend>
      <div className="filters">{CONTACT_SERVICE_OPTIONS.map(s =>
        <button type="button" key={s} aria-pressed={selected.includes(s)} className="pill outline"
          onClick={() => {
            setSelected(prev => prev.includes(s) ? prev.filter(v => v !== s) : [...prev, s]);
            setErrors(prev => ({ ...prev, services: '' }));
          }}>{s}</button>)}</div>
      {errors.services && <p className="field-err" role="alert">{errors.services}</p>}
    </fieldset>
    <div className="pair">
      <label>Budget range<select value={budget} onChange={e => setBudget(e.target.value)}>
        <option value="">Still deciding</option>
        {CONTACT_BUDGET_OPTIONS.map(b => <option key={b}>{b}</option>)}
      </select></label>
      <label>Project stage<select value={stage} onChange={e => setStage(e.target.value)}>
        <option value="">Choose a stage</option>
        {['Idea', 'Prototype', 'Live'].map(s => <option key={s}>{s}</option>)}
      </select></label>
    </div>
    <div className="pair">
      <label>Your name<span className="req" aria-hidden="true">*</span>
        <input name="name" value={name} onChange={e => { setName(e.target.value); setErrors(p => ({ ...p, name: '' })); }}
          autoComplete="name" required maxLength="100" aria-invalid={Boolean(errors.name)} />
        {errors.name && <p className="field-err" role="alert">{errors.name}</p>}
      </label>
      <label>Work email<span className="req" aria-hidden="true">*</span>
        <input name="email" type="email" value={workEmail} onChange={e => { setWorkEmail(e.target.value); setErrors(p => ({ ...p, email: '' })); }}
          autoComplete="email" required maxLength="150" aria-invalid={Boolean(errors.email)} />
        {errors.email && <p className="field-err" role="alert">{errors.email}</p>}
      </label>
    </div>
    <label>Agency (optional)<input name="agency" value={agency} onChange={e => setAgency(e.target.value)} autoComplete="organization" maxLength="100" /></label>
    <label>Project goals<span className="req" aria-hidden="true">*</span>
      <textarea name="notes" value={notes} onChange={e => { setNotes(e.target.value); setErrors(p => ({ ...p, notes: '' })); }}
        placeholder="What would you like to build or improve?" required rows="4" maxLength="1200" aria-invalid={Boolean(errors.notes)} />
      {errors.notes && <p className="field-err" role="alert">{errors.notes}</p>}
    </label>
    {submitError && <div className="form-banner err" role="alert">{submitError}</div>}
    <button className="pill green" type="submit" disabled={status === 'sending'}>
      {status === 'sending' ? 'Sending inquiry…' : 'Send inquiry'}
    </button>
    {draft && <Dialog title="Review your inquiry" close={() => setDraft(null)}>
      <h2>Your draft is ready.</h2>
      <p>Send it directly from your email app to {email}, or copy the brief below.</p>
      <textarea aria-label="Email draft" readOnly rows="9" value={draft.body} onFocus={e => e.target.select()} />
      <div className="actions">
        <a href={draft.href} className="pill green">Open email app</a>
        <button type="button" className="pill outline" onClick={copyDraft}>{copied ? 'Copied!' : 'Copy brief'}</button>
        <button type="button" className="pill outline" onClick={() => setDraft(null)}>Edit brief</button>
      </div>
    </Dialog>}
  </form>;
}

export function Contact() {
  return <section className="contact">
    <div className="wrap contact-grid">
      <div><span className="tag">Get in touch</span>
        <h1>Let’s plan your next project.</h1>
        <p>Tell us what you want to build. We’ll use your brief to plan a discovery call and outline the next steps.</p>
        <a href={'mailto:' + email}>{email}</a>
        <More to="/book">Book a discovery call</More>
      </div>
      <BriefForm />
    </div>
  </section>;
}

const namespace = 'zytic-discovery';
const calendarConfig = { layout: 'month_view', theme: 'light' };
export function Booking() {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    let mounted = true;
    getCalApi({ namespace }).then(cal => {
      if (!mounted) return;
      cal('ui', { theme: 'light', hideEventTypeDetails: true,
        cssVarsPerTheme: { light: { 'cal-brand': '#c45828', 'cal-brand-text': '#fff' } } });
      cal('on', { action: 'linkReady', callback: () => { if (mounted) setReady(true); } });
    });
    return () => { mounted = false; };
  }, []);
  return <section className="booking">
    <Intro tag="30 minutes · Google Meet" title="Book a discovery call"
      description="Join Sohail Shabbir to talk through what you’re building, where your team gets stuck and what to tackle first.">
      <div className="actions">
        <a className="pill green" href={'https://cal.com/' + calendar} target="_blank" rel="noopener noreferrer">Open Cal.com ↗</a>
        <More to="/contact">Send a brief</More>
      </div>
    </Intro>
    <div className="calendar wrap">
      {!ready && <p>Choose a time below or open Cal.com directly.</p>}
      <Cal namespace={namespace} config={calendarConfig} calLink={calendar} />
    </div>
  </section>;
}
