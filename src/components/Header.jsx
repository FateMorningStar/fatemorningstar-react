import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

const pages = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Work', to: '/work' },
  { label: 'Contacts', to: '/contact' },
  { label: 'Budget Tracker', to: '/budget-tracker' }
];

export default function Header() {
  const [desktopOpen, setDesktopOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileDropdown, setMobileDropdown] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setDesktopOpen(false);
    setMobileOpen(false);
    setMobileDropdown(false);
  }, [location.pathname]);

  useEffect(() => {
    const close = (event) => {
      if (event.key === 'Escape') {
        setDesktopOpen(false);
        setMobileOpen(false);
        setMobileDropdown(false);
      }
    };
    window.addEventListener('keydown', close);
    return () => window.removeEventListener('keydown', close);
  }, []);

  return <header className="site-header">
    <div className="nav-wrap">
      <Link className="brand" to="/"><span className="brand-mark">AV</span><span>Andrei Vincent P. Padillo</span></Link>
      <nav className="desktop-nav" aria-label="Primary navigation">
        <div className="dropdown">
          <button className="nav-link dropdown-toggle" type="button" aria-expanded={desktopOpen} onClick={() => setDesktopOpen(v => !v)}>
            Explore <span className={`dropdown-arrow ${desktopOpen ? 'is-open' : ''}`} aria-hidden="true">⌄</span>
          </button>
          <ul className={`dropdown-menu ${desktopOpen ? 'show' : ''}`}>
            {pages.map(page => <li key={page.to}><Link to={page.to}>{page.label}<span aria-hidden="true">↗</span></Link></li>)}
          </ul>
        </div>
      </nav>
      <button className="mobile-toggle" type="button" aria-expanded={mobileOpen} aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'} onClick={() => setMobileOpen(v => !v)}>{mobileOpen ? '×' : '☰'}</button>
    </div>
    <nav className={`mobile-menu ${mobileOpen ? 'is-open' : ''}`} aria-label="Mobile navigation">
      <div className="mobile-dropdown">
        <button className="mobile-dropdown-toggle" type="button" aria-expanded={mobileDropdown} onClick={() => setMobileDropdown(v => !v)}>
          Explore <span className={`mobile-dropdown-arrow ${mobileDropdown ? 'is-open' : ''}`}>⌄</span>
        </button>
        <ul className={`mobile-dropdown-menu ${mobileDropdown ? 'show' : ''}`}>
          {pages.map(page => <li key={page.to}><Link to={page.to}>{page.label}<span aria-hidden="true">↗</span></Link></li>)}
        </ul>
      </div>
    </nav>
  </header>;
}
