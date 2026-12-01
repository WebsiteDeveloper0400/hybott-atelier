import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { metaFor } from "../lib/meta.js";

const LINKS = [["Products", "/products"], ["Tools", "/tools"], ["Book a demo", "/demo"], ["Support", "/support"]];

const Moon = () => (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="M21 13A9 9 0 1 1 11 3a7 7 0 0 0 10 10z" /></svg>);
const Sun = () => (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></svg>);
const Menu = () => (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true"><path d="M4 8h16M4 16h16" /></svg>);

// Theme: the inline script in index.html sets data-theme before first paint (no flash).
export function useTheme() {
  const [theme, setTheme] = useState("light");
  useEffect(() => { setTheme(document.documentElement.dataset.theme === "dark" ? "dark" : "light"); }, []);
  const toggle = () => {
    const next = theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem("hb_theme", next); } catch { /* private mode */ }
    setTheme(next);
  };
  return [theme, toggle];
}

// Keeps <title>, description, canonical and robots in sync when navigating in the browser.
export function MetaSync() {
  const { pathname } = useLocation();
  useEffect(() => {
    const m = metaFor(pathname);
    document.title = m.title;
    const set = (sel, attr, val) => { const el = document.head.querySelector(sel); if (el) el.setAttribute(attr, val); };
    set('meta[name="description"]', "content", m.description);
    set('link[rel="canonical"]', "href", m.canonical);
    set('meta[name="robots"]', "content", m.robots);
    set('meta[property="og:title"]', "content", m.title);
    set('meta[property="og:description"]', "content", m.description);
  }, [pathname]);
  return null;
}

export function Header() {
  const [open, setOpen] = useState(false);
  const [theme, toggle] = useTheme();
  const { pathname } = useLocation();
  useEffect(() => setOpen(false), [pathname]); // close the phone menu after navigating

  return (
    <>
      <a href="#main" className="sr-only skip">Skip to content</a>
      <div className="announce">Complimentary installation and a 10-year compressor promise on every SENSE appliance</div>
      <header className="header">
        <div className="wrap">
          <Link to="/" className="logo" aria-label="HYBOTT SENSE home"><b>HYBOTT</b><span>SENSE</span></Link>
          <nav className="nav" aria-label="Main">
            {LINKS.map(([l, to]) => <NavLink key={to} to={to}>{l}</NavLink>)}
          </nav>
          <div className="tools-bar">
            <button className="icon-btn" onClick={toggle} aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"} data-testid="theme-toggle">
              {theme === "dark" ? <Sun /> : <Moon />}
            </button>
            <Link to="/demo" className="btn btn-primary">Book a private demo</Link>
            <button className="icon-btn menu-btn" aria-label="Menu" aria-expanded={open} aria-controls="drawer" onClick={() => setOpen((o) => !o)}><Menu /></button>
          </div>
        </div>
        <nav id="drawer" className={`drawer ${open ? "open" : ""}`} aria-label="Mobile">
          {LINKS.map(([l, to]) => <Link key={to} to={to}>{l}</Link>)}
          <Link to="/demo" className="btn btn-primary">Book a private demo</Link>
        </nav>
      </header>
    </>
  );
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="cta">
          <h2 className="h2" style={{ maxWidth: 620 }}>See it, hear it, feel it. Book a private demo.</h2>
          <Link to="/demo" className="btn btn-gold">Choose a showroom</Link>
        </div>
        <div className="cols">
          <div><strong>PRODUCTS</strong><Link to="/products?category=refrigerators">Refrigerators</Link><Link to="/products?category=washing-machines">Washing machines</Link><Link to="/products?category=air-conditioners">Air conditioners</Link><Link to="/products?category=kitchen">Kitchen &amp; coffee</Link></div>
          <div><strong>TOOLS</strong><Link to="/tools#finder">Appliance finder</Link><Link to="/tools#energy">Energy calculator</Link><Link to="/tools#fit">Will it fit?</Link><Link to="/#room">Shop the room</Link></div>
          <div><strong>SUPPORT</strong><Link to="/support">FAQs</Link><Link to="/support#contact">Contact</Link><Link to="/demo">Showrooms</Link><Link to="/support">Warranty</Link></div>
          <div><strong>COMPANY</strong><Link to="/#stories">Stories</Link><Link to="/support">Privacy</Link><Link to="/support">Terms</Link></div>
        </div>
        <p className="legal">© 2026 HYBOTT SENSE · Concept website for presentation. Prices and reviews are samples.</p>
      </div>
    </footer>
  );
}
