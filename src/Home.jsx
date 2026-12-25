import { useEffect, useRef, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { ArrowDown, ArrowUpRight, LayoutGrid, Pause, Play } from 'lucide-react';
import { siReact, siFigma, siN8n, siStripe, siNextdotjs, siPostgresql, siNodedotjs, siHubspot } from 'simple-icons';
import { articles, asset, projects, services } from './catalog';
import { CONTACT_BUDGET_OPTIONS } from './data/pagesContent';
import { Controls, More, Reader, SectionTitle, useSwipe } from './ui';
import { useScene, reduceMotion } from './motion';
import { Impact, Estimate } from './Results';

const tools = [siReact, siN8n, siFigma, siStripe, siNextdotjs, siPostgresql, siNodedotjs, siHubspot];

function TechnologyRail() {
  const [paused, setPaused] = useState(false);
  return <div className="tech-bar" aria-label="Technologies we use">
    <div className={'tech-mask' + (paused ? ' is-paused' : '')}>
      <div className="tech-track">
        {[0, 1].map(copy => <ul className="tech" key={copy} aria-hidden={copy === 1}>
          {tools.map(tool => <li key={tool.slug} className={tool.slug}>
            <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d={tool.path} /></svg>
            <span>{tool.title}</span>
          </li>)}
        </ul>)}
      </div>
    </div>
    <button className="tech-pause" type="button" aria-label={paused ? 'Resume technology bar' : 'Pause technology bar'}
      onClick={() => setPaused(!paused)}>
      {paused ? <Play aria-hidden="true" /> : <Pause aria-hidden="true" />}
    </button>
  </div>;
}

function Hero({ guide }) {
  return <section className="hero">
    <div className="hero-body">
      <h1 aria-label="Software that works your way.">
        <span className="hero-top">
          <span>Software</span>{' '}
          <span className="window"><img src={asset('images/hero.webp')} width="1100" height="550" fetchpriority="high" alt="" /></span>
          <span>that</span>
        </span>{' '}
        <span className="hero-bottom">works <span>your way.</span></span>
      </h1>
      <div className="actions">
        <Link className="pill green" to="/book">Book a call</Link>
        <More to="/work">Our work</More>
      </div>
    </div>
    <div className="wrap hero-rail">
      <button className="more micro" onClick={guide}><span className="circle"><LayoutGrid /></span>Project guide</button>
      <TechnologyRail />
      <Link to="/#what-we-do" className="more micro">Scroll down<span className="circle"><ArrowDown /></span></Link>
    </div>
  </section>;
}

function Offerings() {
  return <section className="offerings wrap" id="what-we-do">
    <SectionTitle tag="What we do" to="/services" label="All services">
      Software and design for<br /> marketing agencies
    </SectionTitle>
    <div className="services-grid">
      {services.map(({ id, title, Icon, description, timeline }, i) =>
        <Link to={'/services#' + id} key={id} className="offering" data-reveal style={{ '--delay': i * 70 + 'ms' }}>
          <span className="icon"><Icon /></span>
          <h3>{title}</h3>
          <p>{description}</p>
          <div><span>{timeline}</span><span className="circle"><ArrowUpRight /></span></div>
        </Link>)}
    </div>
  </section>;
}

const wrapIndex = (n, total) => (n % total + total) % total;

function Showcase() {
  const [index, setIndex] = useState(0);
  const [auto, setAuto] = useState(false);
  const [selected, setSelected] = useState(null);
  const [visible, setVisible] = useState(false);
  const [hover, setHover] = useState(false);
  const slider = useRef(null);
  const hoverTimer = useRef(null);
  const pointerPosition = useRef(null);
  useEffect(() => () => clearTimeout(hoverTimer.current), []);
  const change = delta => {
    setAuto(false);
    setIndex(current => current + delta);
  };
  const swipe = useSwipe(change);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: .3 });
    observer.observe(slider.current);
    setAuto(!reduceMotion() && window === window.top);
    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    const stop = () => setAuto(false);
    motion.addEventListener('change', stop);
    return () => {
      motion.removeEventListener('change', stop);
      observer.disconnect();
    };
  }, []);
  useEffect(() => {
    if (!visible || !auto || selected || hover) return;
    const timer = setInterval(() => {
      if (!document.hidden) setIndex(i => i + 1);
    }, 4200);
    return () => clearInterval(timer);
  }, [auto, visible, hover, selected]);

  return <section className="showcase" aria-label="Featured projects" aria-roledescription="carousel">
    <SectionTitle tag="Our work" label="See all projects" to="/work">What we’ve built<br /> for agencies</SectionTitle>
    <div className="gallery" ref={slider} {...swipe}
      onMouseEnter={() => setHover(true)} onMouseLeave={() => {
        setHover(false);
        clearTimeout(hoverTimer.current);
        pointerPosition.current = null;
      }}
      onFocus={e => { if (e.target.matches(':focus-visible')) setAuto(false); }}
      onKeyDown={e => {
        if (e.key === 'ArrowRight') change(1);
        if (e.key === 'ArrowLeft') change(-1);
      }}>
      {[-3, -2, -1, 0, 1, 2, 3].map(offset => {
        const position = index + offset;
        const project = projects[wrapIndex(position, projects.length)];
        const active = offset === 0;
        return <button key={position} className={'slide' + (active ? ' center' : '')}
          style={{ '--offset': offset, '--side': Math.sign(offset) }}
          aria-label={(active ? 'Read case study for ' : 'Show ') + project.client}
          tabIndex={active ? 0 : -1} aria-hidden={!active}
          onPointerMove={event => {
            if (event.pointerType !== 'mouse') return;
            const previous = pointerPosition.current;
            if (previous && previous.x === event.clientX && previous.y === event.clientY) return;
            pointerPosition.current = { x: event.clientX, y: event.clientY };
            clearTimeout(hoverTimer.current);
            if (!active) hoverTimer.current = setTimeout(() => setIndex(position), 120);
          }}
          onClick={() => active ? setSelected(project) : change(offset)}>
          <span className="slide-image">
            <img loading="lazy" src={project.image} alt="" />
            <span className="pill green">View project</span>
          </span>
          <span className="caption">
            <strong>{project.client}</strong>
            <span>{project.title}</span>
            <span className="caption-stat">{project.impact}</span>
          </span>
        </button>;
      })}
    </div>
    <Controls label="project" change={change}>
      <button className="circle" onClick={() => setAuto(!auto)} aria-label={auto ? 'Pause projects' : 'Play projects'}>
        {auto ? <Pause /> : <Play />}
      </button>
    </Controls>
    <span className="sr" aria-live={auto ? 'off' : 'polite'}>{projects[wrapIndex(index, projects.length)].client}</span>
    {selected && <Reader item={selected} close={() => setSelected(null)} />}
  </section>;
}

function BriefCover() {
  const [service, setService] = useState('crm');
  const [budget, setBudget] = useState('');
  const [stage, setStage] = useState('Idea');
  const navigate = useNavigate();
  return <section className="brief-cover" style={{ '--brief-bg': `url(${asset('images/studio.webp')})` }}>
    <div className="wrap">
      <SectionTitle tag="Start a project">Let’s plan your<br /> next project</SectionTitle>
      <form data-reveal onSubmit={e => {
        e.preventDefault();
        navigate('/contact?' + new URLSearchParams({ service, budget, stage }));
      }}>
        <h3>What are you working on?</h3>
        <label>Service
          <select value={service} onChange={e => setService(e.target.value)}>
            {services.map(s => <option value={s.id} key={s.id}>{s.title}</option>)}
          </select>
        </label>
        <label>Budget range
          <select value={budget} onChange={e => setBudget(e.target.value)}>
            <option value="">Still deciding</option>
            {CONTACT_BUDGET_OPTIONS.map(b => <option key={b}>{b}</option>)}
          </select>
        </label>
        <fieldset><legend>Project stage</legend>
          <div className="stages">{['Idea', 'Prototype', 'Live'].map(s =>
            <button type="button" aria-pressed={stage === s} key={s} onClick={() => setStage(s)}>{s}</button>)}</div>
        </fieldset>
        <div className="actions">
          <button type="submit" className="pill white">Continue brief</button>
          <More to="/book">Book a call</More>
        </div>
      </form>
    </div>
  </section>;
}

export function Insights({ full = false }) {
  const [searchParams, setSearchParams] = useSearchParams();
  const [offset, setOffset] = useState(0);
  const [selected, setSelected] = useState(null);
  const [category, setCategory] = useState('All');
  const homeArticles = articles.slice(0, 4);
  const categories = ['All', ...new Set(articles.map(article => article.category))];
  const change = delta => setOffset(i => wrapIndex(i + delta, homeArticles.length));
  const swipe = useSwipe(change);
  const filtered = full && category !== 'All'
    ? articles.filter(article => article.category === category)
    : articles;
  const visible = full ? filtered : homeArticles.map((_, i) => homeArticles[wrapIndex(offset + i, homeArticles.length)]);
  const tabletEnd = wrapIndex(offset + 1, homeArticles.length) + 1;
  const rangeLabel = `${String(offset + 1).padStart(2, '0')} / ${String(homeArticles.length).padStart(2, '0')}`;
  const tabletRangeLabel = `${String(offset + 1).padStart(2, '0')}–${String(tabletEnd).padStart(2, '0')} / ${String(homeArticles.length).padStart(2, '0')}`;

  useEffect(() => {
    if (!full) return;
    const slug = searchParams.get('article');
    if (slug) {
      const match = articles.find(a => a.id === slug);
      if (match) setSelected(match);
    }
  }, [full, searchParams]);

  function openArticle(article) {
    setSelected(article);
    if (full) setSearchParams({ article: article.id }, { replace: true });
  }

  function closeArticle() {
    setSelected(null);
    if (full && searchParams.has('article')) {
      const next = new URLSearchParams(searchParams);
      next.delete('article');
      setSearchParams(next, { replace: true });
    }
  }

  const nextArticle = selected
    ? articles[wrapIndex(articles.findIndex(a => a.id === selected.id) + 1, articles.length)]
    : null;

  return <section className={'insights' + (full ? ' full' : '')}>
    <div className="wrap">
      <div className="insights-header" data-reveal>
        <div>
          <span className="tag">Insights</span>
          {full ? <h1>The agency journal.</h1> : <h2>Ideas for the work<br /> ahead.</h2>}
        </div>
        <div className="insights-intro">
          <p>Practical perspectives on agency operations, software, AI and design.</p>
          {!full && <More to="/insights">Explore all {articles.length} insights</More>}
        </div>
      </div>
      {full && <div className="insights-toolbar">
        <div className="insights-filter" role="group" aria-label="Filter articles by category">
          {categories.map(name =>
            <button key={name} type="button" className="pill outline" aria-pressed={category === name}
              onClick={() => setCategory(name)}>{name}</button>)}
        </div>
        <span className="insights-count" role="status">
          {filtered.length} {filtered.length === 1 ? 'article' : 'articles'}
        </span>
      </div>}
      <div className="articles" {...(!full && swipe)}>
        {visible.map((article, i) => {
          const isFeature = full && article.id === articles[0].id;
          const layout = full ? (isFeature ? ' journal-feature' : ' journal-row') : '';
          return <article key={article.id} className={'article' + layout} style={{ '--i': i }}>
            <div className="article-photo">
              <img loading={full ? 'eager' : 'lazy'} src={article.image} alt={article.coverAlt} />
            </div>
            <div className="article-copy">
              <div className="article-meta">
                <span>{isFeature ? 'Featured · ' : ''}{article.category}</span>
                <span>{article.readTime}</span>
              </div>
              <h3>{article.title}</h3>
              <p className="article-excerpt">{article.excerpt}</p>
              <div className="article-bottom">
                <span>{article.date}</span>
                <button type="button" className="article-open" onClick={() => openArticle(article)}
                  aria-label={'Read article: ' + article.title}>
                  <span>{full ? 'Read article' : 'Read'}</span>
                  <span className="article-arrow" aria-hidden="true"><ArrowUpRight /></span>
                </button>
              </div>
            </div>
          </article>;
        })}
      </div>
      {!full && <div className="insights-nav">
        <span className="insights-range-mobile" aria-live="polite">{rangeLabel}</span>
        <span className="insights-range-tablet" aria-live="polite">{tabletRangeLabel}</span>
        <Controls label="article" change={change} />
      </div>}
    </div>
    {selected && <Reader item={selected} close={closeArticle} nextItem={nextArticle} onSelectNext={openArticle} />}
  </section>;
}

function floatPhotos(scene, rect) {
  const center = rect.top + rect.height / 2 - innerHeight / 2;
  scene.style.setProperty('--drift', center * .08 + 'px');
}

export function Invitation() {
  const ref = useRef(null);
  useScene(ref, floatPhotos);
  return <section ref={ref} className="invitation">
    {['insight-1', 'insight-0', 'hero', 'studio', 'insight-3', 'insight-2'].map(name =>
      <img key={name} loading="lazy" alt="" src={asset('images/' + name + '.webp')} />)}
    <div data-reveal>
      <SectionTitle tag="Get in touch">Let’s build something<br /> for your agency</SectionTitle>
      <div className="actions">
        <Link className="pill green" to="/book">Book a call</Link>
        <More to="/contact">Start a project</More>
      </div>
    </div>
  </section>;
}

export default function Home({ guide }) {
  return <>
    <Hero guide={guide} />
    <Offerings />
    <Impact />
    <Estimate />
    <Showcase />
    <BriefCover />
    <Insights />
    <Invitation />
  </>;
}
