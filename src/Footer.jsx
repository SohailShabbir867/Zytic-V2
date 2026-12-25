import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUp } from 'lucide-react';
import { asset, email, navigation, services } from './catalog';
import { Logo } from './ui';
import { backToTop, reduceMotion } from './motion';

export default function Footer({ guide }) {
  const bannerRef = useRef(null);
  const eyeRef = useRef(null);

  useEffect(() => {
    const banner = bannerRef.current;
    if (!banner || reduceMotion()) return;

    const target = { px: 0, py: 0 };
    const current = { px: 0, py: 0 };
    let raf = 0;

    const tick = () => {
      current.px += (target.px - current.px) * 0.14;
      current.py += (target.py - current.py) * 0.14;

      if (eyeRef.current) {
        eyeRef.current.style.transform = `translate(${current.px.toFixed(2)}px, ${current.py.toFixed(2)}px)`;
      }

      if (Math.abs(target.px - current.px) > 0.05 || Math.abs(target.py - current.py) > 0.05) {
        raf = requestAnimationFrame(tick);
      } else {
        raf = 0;
      }
    };

    const kick = () => { if (!raf) raf = requestAnimationFrame(tick); };

    const onMove = (e) => {
      if (!eyeRef.current?.parentElement) return;
      const er = eyeRef.current.parentElement.getBoundingClientRect();
      const cx = er.left + er.width / 2;
      const cy = er.top + er.height / 2;
      const dx = e.clientX - cx;
      const dy = e.clientY - cy;
      const angle = Math.atan2(dy, dx);
      const maxR = er.width * 0.25;
      const dist = Math.min(maxR, Math.hypot(dx, dy) * 0.09);
      target.px = Math.cos(angle) * dist;
      target.py = Math.sin(angle) * dist;
      kick();
    };

    const onLeave = () => {
      target.px = 0;
      target.py = 0;
      kick();
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    banner.addEventListener('pointerleave', onLeave);
    return () => {
      window.removeEventListener('pointermove', onMove);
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
        <Link className="foot-giant" to="/" aria-label="Zytic home">
          <span className="foot-giant-mark" aria-hidden="true">
            <svg viewBox="0 0 95.5 79.4" fill="currentColor">
              <path className="giant-a" d="M0 0h45.2L62.7 17.5 20.8 59.4 2.8 41.4 22.2 22H0Z" />
              <path className="giant-b" d="M95.5 79.4H50.3L32.8 61.9 74.7 20l18 18-19.4 19.4h22.2Z" />
            </svg>
          </span>
          <span className="foot-giant-word" aria-hidden="true">ZYTIC</span>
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
