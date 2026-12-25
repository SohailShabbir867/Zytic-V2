import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, Link2, X } from 'lucide-react';
import { services } from './catalog';

export function Logo() {
  return <Link className="logo" to="/" aria-label="Zytic home">
    <svg width="36" height="30" viewBox="0 0 95.5 79.4" fill="currentColor" aria-hidden="true">
      <path d="M0 0h45.2L62.7 17.5 20.8 59.4 2.8 41.4 22.2 22H0Z" />
      <path d="M95.5 79.4H50.3L32.8 61.9 74.7 20l18 18-19.4 19.4h22.2Z" />
    </svg><span className="logo-word">ZYTIC</span>
  </Link>;
}

export function More({ children, to, ...props }) {
  const Tag = to ? Link : 'button';
  return <Tag className="more micro" {...(to && { to })} {...props}>
    {children}<span className="circle"><ArrowUpRight /></span>
  </Tag>;
}

export function SectionTitle({ tag, children, to, label, isPage = false }) {
  const H = isPage ? 'h1' : 'h2';
  return <div className="section-title" data-reveal>
    {tag && <span className="tag">{tag}</span>}
    <H>{children}</H>
    {to && <More to={to}>{label}</More>}
  </div>;
}

export function Controls({ label, change, children }) {
  return <div className="controls">
    <button className="circle" aria-label={'Previous ' + label} onClick={() => change(-1)}><ArrowLeft /></button>
    {children}
    <button className="circle" aria-label={'Next ' + label} onClick={() => change(1)}><ArrowRight /></button>
  </div>;
}

export function Dialog({ title, children, close, className = '' }) {
  const ref = useRef(null);
  useEffect(() => {
    const modal = ref.current;
    modal.showModal();
    return () => modal.close();
  }, []);
  return <dialog ref={ref} role="dialog" aria-modal="true" className={'dialog ' + className} aria-label={title}
    onCancel={close} onClick={e => { if (e.target === ref.current) close(); }}>
    <div className="dialog-body">
      <button className="circle close" onClick={close} aria-label="Close"><X /></button>
      {children}
    </div>
  </dialog>;
}

export function Checks({ items }) {
  return <ul className="checks">{items.map(text =>
    <li key={text}><Check size={17} aria-hidden="true" />{text}</li>)}</ul>;
}

export function ProjectGuide({ close }) {
  const [choice, choose] = useState(null);
  return <Dialog title="Project guide" close={close}>
    <span className="tag">Project guide</span>
    {choice ? <>
      <h2>{choice.title}</h2>
      <p>{choice.description}</p>
      <Checks items={choice.deliverables} />
      <p>Typical timeline · {choice.timeline}</p>
      <div className="actions">
        <Link className="pill green" to={'/contact?service=' + choice.id}>Start a brief</Link>
        <button className="pill outline" onClick={() => choose(null)}>Choose again</button>
      </div>
    </> : <>
      <h2>What would you like to do?</h2>
      <div className="choices">{services.map(service =>
        <button key={service.id} onClick={() => choose(service)}>
          <service.Icon />{service.goal}<ArrowRight />
        </button>)}</div>
      <More to="/services#agency-fit">Help me choose</More>
    </>}
  </Dialog>;
}

export function Metrics({ items }) {
  return <dl className="metrics">{items.map(({value, label}) =>
    <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>;
}

export function Reader({ item, close, nextItem, onSelectNext }) {
  const scrollRef = useRef(null);
  const [progress, setProgress] = useState(0);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setProgress(0);
    setCopied(false);
    if (scrollRef.current) scrollRef.current.scrollTop = 0;
  }, [item.id]);

  function handleScroll(e) {
    const el = e.currentTarget;
    const max = el.scrollHeight - el.clientHeight;
    setProgress(max > 0 ? Math.min(1, el.scrollTop / max) : 1);
  }

  function copyLink() {
    const url = `${window.location.origin}${import.meta.env.BASE_URL}insights?article=${item.id}`;
    navigator.clipboard?.writeText(url).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  }

  if (!item.client) return <Dialog title={item.title} close={close} className="story-reader">
    <div className="story-progress" style={{ '--p': progress }} aria-hidden="true" />
    <div className="story-topbar">
      <span className="tag">{item.category}</span>
      <span className="story-byline">{item.date}<span aria-hidden="true">·</span>{item.readTime}</span>
    </div>
    <article className="story-scroll" ref={scrollRef} onScroll={handleScroll}>
      <header className="story-cover">
        <div className="story-intro">
          <span className="tag">{item.category}</span>
          <h2>{item.title}</h2>
          <p>{item.excerpt}</p>
          <div className="story-meta-bar">
            <div className="story-byline">{item.date}<span aria-hidden="true">·</span>{item.readTime}</div>
            <button type="button" className="story-share" onClick={copyLink}>
              {copied ? <Check size={15} aria-hidden="true" /> : <Link2 size={15} aria-hidden="true" />}
              <span>{copied ? 'Link copied' : 'Copy link'}</span>
            </button>
          </div>
        </div>
        <div className="story-photo"><img src={item.image} alt={item.coverAlt} /></div>
      </header>
      <div className="story-body">
        {item.takeaways?.length > 0 && <aside className="story-takeaways" aria-label="Key takeaways">
          <h3>Key takeaways</h3>
          <Checks items={item.takeaways} />
        </aside>}
        {item.sections.map(section => <section className="story-section" key={section.heading}>
          <h3>{section.heading}</h3>
          {section.paragraphs.map(para => <p key={para}>{para}</p>)}
        </section>)}
        <section className="story-example">
          <div className="story-illustration"><img loading="lazy" src={item.exampleImage} alt={item.example.alt} /></div>
          <div className="story-example-copy">
            <h3>{item.example.heading}</h3>
            <p>{item.example.text}</p>
            <p>{item.example.action}</p>
          </div>
        </section>
        <div className="story-footer">
          <More to="/contact">Talk to us</More>
          {nextItem && onSelectNext && <button type="button" className="story-next" onClick={() => onSelectNext(nextItem)}>
            <span className="story-next-label">Next insight</span>
            <span className="story-next-title">{nextItem.title}<ArrowRight size={18} aria-hidden="true" /></span>
          </button>}
        </div>
      </div>
    </article>
  </Dialog>;
  return <Dialog title={item.title} close={close} className="reader">
    <div className="reader-scroll">
      <span className="tag">{item.category}</span>
      <h2>{item.title}</h2>
      <p className="reader-client">{item.client}</p>
      <img src={item.image} alt={`${item.client} — ${item.title}`} />
      <h3>The challenge</h3><p>{item.challenge}</p>
      <h3>What we built</h3><p>{item.solution}</p>
      <Checks items={item.deliverables} />
      <Metrics items={item.metrics} />
      <Link className="pill green" to={'/contact?service=' + item.frameType}>Plan a similar project</Link>
    </div>
  </Dialog>;
}

export function useSwipe(change) {
  const start = useRef(null);
  return {
    onTouchStart: e => { start.current = e.touches[0]; },
    onTouchEnd: e => {
      if (!start.current) return;
      const dx = e.changedTouches[0].clientX - start.current.clientX;
      const dy = e.changedTouches[0].clientY - start.current.clientY;
      if (Math.abs(dx) > Math.max(44, Math.abs(dy))) change(dx < 0 ? 1 : -1);
      start.current = null;
    },
  };
}
