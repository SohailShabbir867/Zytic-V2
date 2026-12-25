import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUp } from 'lucide-react';
import { asset, email, navigation, services } from './catalog';
import { Logo } from './ui';
import { backToTop, reduceMotion } from './motion';

export default function Footer({ guide }) {
  const bannerRef = useRef(null);
  const lockupRef = useRef(null);
  const eyeRef = useRef(null);

  useEffect(() => {
    const banner = bannerRef.current;
    if (!banner || reduceMotion()) return;

    const target = { x: 0, y: 0, px: 0, py: 0, hover: 0 };
    const current = { x: 0, y: 0, px: 0, py: 0, hover: 0 };
    let raf = 0;

    const tick = () => {
      current.x += (target.x - current.x) * 0.1;
      current.y += (target.y - current.y) * 0.1;
      current.px += (target.px - current.px) * 0.14;
      current.py += (target.py - current.py) * 0.14;
      current.hover += (target.hover - current.hover) * 0.12;

      if (lockupRef.current) {
        lockupRef.current.style.setProperty('--mx', current.x.toFixed(4));
        lockupRef.current.style.setProperty('--my', current.y.toFixed(4));
        lockupRef.current.style.setProperty('--mh', current.hover.toFixed(4));
      }
      if (eyeRef.current) {
        eyeRef.current.style.transform = `translate(${current.px.toFixed(2)}px, ${current.py.toFixed(2)}px)`;
      }

      const settled =
        Math.abs(target.x - current.x) < 0.0005 &&
        Math.abs(target.y - current.y) < 0.0005 &&
        Math.abs(target.px - current.px) < 0.05 &&
        Math.abs(target.py - current.py) < 0.05 &&
        Math.abs(target.hover - current.hover) < 0.001;

      if (!settled) {
        raf = requestAnimationFrame(tick);
      } else {
        raf = 0;
      }
    };

    const kick = () => { if (!raf) raf = requestAnimationFrame(tick); };

    const onMove = (e) => {
      const rect = banner.getBoundingClientRect();
      const nx = Math.max(-1, Math.min(1, ((e.clientX - rect.left) / rect.width) * 2 - 1));
      const ny = Math.max(-1, Math.min(1, ((e.clientY - rect.top) / rect.height) * 2 - 1));
      target.x = nx;
      target.y = ny;

      if (eyeRef.current?.parentElement) {
        const er = eyeRef.current.parentElement.getBoundingClientRect();
        const cx = er.left + er.width / 2;
        const cy = er.top + er.height / 2;
        const dx = e.clientX - cx;
        const dy = e.clientY - cy;
        const angle = Math.atan2(dy, dx);
        const maxR = er.width * 0.24;
        const dist = Math.min(maxR, Math.hypot(dx, dy) * 0.09);
        target.px = Math.cos(angle) * dist;
        target.py = Math.sin(angle) * dist;
      }
      kick();
    };

    const onEnter = () => { target.hover = 1; kick(); };
    const onLeave = () => {
      target.x = 0;
      target.y = 0;
      target.px = 0;
      target.py = 0;
      target.hover = 0;
      kick();
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    banner.addEventListener('pointerenter', onEnter);
    banner.addEventListener('pointerleave', onLeave);
    return () => {
      window.removeEventListener('pointermove', onMove);
      banner.removeEventListener('pointerenter', onEnter);
      banner.removeEventListener('pointerleave', onLeave);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <footer className="site-footer">
      <div className="foot-upper">
        <div className="wrap">
          <div className="foot-grid">
            <div className="foot-brand">
              <Logo />
              <p className="foot-tagline">The software &amp; design studio for agencies of every kind.</p>
              <div className="foot-cta">
                <Link className="pill green" to="/book">Book a free call</Link>
                <button type="button" className="pill outline" onClick={guide}>Project guide</button>
              </div>
            </div>
            <div>
              <h3>Services</h3>
              {services.map(({ id, title }) => <Link key={id} to={'/services#' + id}>{title}</Link>)}
            </div>
            <div>
              <h3>Studio</h3>
              {navigation.map(([to, label]) => <Link to={to} key={to}>{label}</Link>)}
              <a href={asset('tour.html')}>Play site tour</a>
            </div>
            <div>
              <h3>Contact</h3>
              <Link to="/book">Book a discovery call</Link>
              <Link to="/contact">Start a project</Link>
              <a href={'mailto:' + email}>{email}</a>
              <Link to="/services#agency-fit">Agency fit</Link>
            </div>
          </div>
          <div className="foot-base">
            <span>© {new Date().getFullYear()} Zytic Studio. All rights reserved.</span>
            <span className="foot-note">Custom agency CRMs, SaaS platforms, AI workflows &amp; brand systems.</span>
          </div>
        </div>
      </div>

      <div className="foot-banner" ref={bannerRef}>
        <Link className="foot-giant" to="/" aria-label="Zytic home" ref={lockupRef}>
          <span className="foot-giant-mark" aria-hidden="true">
            <svg viewBox="0 0 95.5 79.4" fill="currentColor">
              <path className="giant-a" d="M0 0h45.2L62.7 17.5 20.8 59.4 2.8 41.4 22.2 22H0Z" />
              <path className="giant-b" d="M95.5 79.4H50.3L32.8 61.9 74.7 20l18 18-19.4 19.4h22.2Z" />
            </svg>
          </span>
          <span className="foot-giant-word" aria-hidden="true">
            <span style={{ '--li': 0 }}>Z</span>
            <span style={{ '--li': 1 }}>Y</span>
            <span style={{ '--li': 2 }}>T</span>
            <span style={{ '--li': 3 }}>I</span>
            <span style={{ '--li': 4 }}>C</span>
          </span>
          <span className="foot-giant-eye" aria-hidden="true">
            <span className="foot-giant-pupil" ref={eyeRef} />
          </span>
        </Link>

        <button
          type="button"
          className="foot-top-btn"
          onClick={backToTop}
          aria-label="Back to top"
          title="Back to top"
        >
          <ArrowUp size={18} aria-hidden="true" />
        </button>
      </div>
    </footer>
  );
}
