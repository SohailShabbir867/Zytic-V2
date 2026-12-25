import { useEffect, useRef, useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate, Link, NavLink, useLocation, useNavigationType } from 'react-router-dom';
import { ArrowUp, Mail, Menu, Phone } from 'lucide-react';
import { asset, email, navigation, services } from './catalog';
import { Dialog, Logo, More, ProjectGuide } from './ui';
import PageMetadata from './PageMetadata';
import Home, { Insights } from './Home';
import { About, Booking, Contact, Services, Work } from './Pages';
import { usePageMotion, backToTop } from './motion';

function Header() {
  const ref = useRef(null);
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  useEffect(() => {
    const header = ref.current;
    const photo = document.querySelector('.brief-cover');
    const update = () => {
      const rect = photo?.getBoundingClientRect();
      const middle = header.offsetHeight / 2;
      header.classList.toggle('inverse', !!rect && rect.top < middle && rect.bottom > middle);
      header.classList.toggle('scrolled', window.scrollY > 24);
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, [pathname]);

  const links = navigation.map(([to, label]) => <NavLink to={to} key={to} onClick={() => setOpen(false)}>{label}</NavLink>);
  return <>
    <header ref={ref} className="mast">
      <div className="wrap mast-inner">
        <Logo />
        <nav aria-label="Main" className="micro">{links}</nav>
        <div className="mast-actions">
          <Link to="/book" className="circle call-link" aria-label="Schedule a discovery call"><Phone /></Link>
          <Link to="/contact" className="pill outline">Get in touch</Link>
          <button className="circle hamburger" onClick={() => setOpen(true)} aria-label="Open menu" aria-expanded={open}><Menu /></button>
        </div>
      </div>
    </header>
    {open && <Dialog title="Navigation" close={() => setOpen(false)} className="menu-dialog">
      <nav aria-label="Mobile menu">
        <Link to="/" onClick={() => setOpen(false)}>Home</Link>{links}
        <Link to="/contact" onClick={() => setOpen(false)}>Get in touch</Link>
        <Link className="pill green" to="/book" onClick={() => setOpen(false)}>Book a call</Link>
      </nav>
    </Dialog>}
  </>;
}

function Footer({ guide }) {
  return <footer>
    <div className="wrap">
      <div className="foot-grid">
        <div>
          <Logo />
          <p>Custom software, AI automation and brand design for marketing agencies.</p>
          <button className="pill green" onClick={guide}>Project guide</button>
        </div>
        <div><h3>Services</h3>
          {services.map(({ id, title }) => <Link key={id} to={'/services#' + id}>{title}</Link>)}
        </div>
        <div><h3>Studio</h3>
          {navigation.map(([to, label]) => <Link to={to} key={to}>{label}</Link>)}
          <a href={asset('tour.html')}>Play site tour</a>
        </div>
        <div><h3>Contact us</h3>
          <a className="foot-contact" href={'mailto:' + email}><span className="circle"><Mail /></span>Send email</a>
          <Link className="foot-contact" to="/book"><span className="circle"><Phone /></span>Book a call</Link>
        </div>
      </div>
      <div className="foot-base">
        <span>© {new Date().getFullYear()} Zytic Studio. All rights reserved.</span>
        <button className="more micro" onClick={backToTop}>Back to top<span className="circle"><ArrowUp /></span></button>
      </div>
    </div>
  </footer>;
}

export function AppRoutes() {
  const location = useLocation();
  const type = useNavigationType();
  const [guide, setGuide] = useState(false);
  usePageMotion(location, type);
  useEffect(() => setGuide(false), [location]);
  const openGuide = () => setGuide(true);
  return <>
    <a className="skip" href="#main">Skip to content</a>
    <PageMetadata />
    <Header />
    <main id="main" key={location.pathname} tabIndex="-1">
      <Routes>
        <Route index element={<Home guide={openGuide} />} />
        <Route path="services" element={<Services />} />
        <Route path="solutions" element={<Navigate to="/services#agency-fit" replace />} />
        <Route path="work" element={<Work />} />
        <Route path="insights" element={<Insights full />} />
        <Route path="about" element={<About />} />
        <Route path="contact" element={<Contact />} />
        <Route path="book" element={<Booking />} />
        <Route path="*" element={<section className="intro"><h1>Page not found</h1><More to="/">Back home</More></section>} />
      </Routes>
    </main>
    <Footer guide={openGuide} />
    {guide && <ProjectGuide close={() => setGuide(false)} />}
  </>;
}

export default function App() {
  return <BrowserRouter basename={import.meta.env.BASE_URL}><AppRoutes /></BrowserRouter>;
}
