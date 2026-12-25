import { Link } from 'react-router-dom';
import { ArrowUp } from 'lucide-react';
import { asset, email, navigation, services } from './catalog';
import { Logo } from './ui';
import { backToTop } from './motion';

export default function Footer({ guide }) {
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

      <div className="foot-banner">
        <Link className="foot-giant" to="/" aria-label="Zytic home">
          <span className="foot-giant-mark" aria-hidden="true">
            <svg viewBox="0 0 95.5 79.4" fill="currentColor">
              <path className="giant-a" d="M0 0h45.2L62.7 17.5 20.8 59.4 2.8 41.4 22.2 22H0Z" />
              <path className="giant-b" d="M95.5 79.4H50.3L32.8 61.9 74.7 20l18 18-19.4 19.4h22.2Z" />
            </svg>
          </span>
          <span className="foot-giant-word" aria-hidden="true">ZYTIC</span>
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
