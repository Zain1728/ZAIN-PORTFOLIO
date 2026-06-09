import { useEffect, useState } from 'react';
import { FiMenu, FiX } from 'react-icons/fi';
import ThemeToggle from './ThemeToggle';

const links = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Services', href: '#services' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
];

function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('#home');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);

      // Find active section
      const sections = links.map((l) => l.href.slice(1));
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el && el.getBoundingClientRect().top <= 120) {
          setActiveSection(`#${sections[i]}`);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className="position-fixed w-100 top-0"
      style={{ zIndex: 1000 }}
    >
      <nav className={`navbar navbar-expand-lg px-4 py-3 glass-panel ${scrolled ? 'scrolled' : ''}`}>
        <div className="container-fluid">
          <a className="navbar-brand fw-bold" href="#home">
            <span className="text-gold">Zain</span>
            <span style={{ color: 'var(--muted)', fontWeight: 400 }}>Dev</span>
          </a>
          <button
            className="navbar-toggler border-0"
            type="button"
            onClick={() => setOpen((prev) => !prev)}
            aria-label="Toggle navigation"
            style={{ color: 'var(--text)' }}
          >
            {open ? <FiX size={24} /> : <FiMenu size={24} />}
          </button>
          <div className={`collapse navbar-collapse ${open ? 'show' : ''}`}>
            <ul className="navbar-nav ms-auto mb-2 mb-lg-0 align-items-lg-center gap-1">
              {links.map((item) => (
                <li className="nav-item" key={item.href}>
                  <a
                    className={`nav-link nav-link-animated px-3 ${
                      activeSection === item.href ? 'active-link' : ''
                    }`}
                    href={item.href}
                    onClick={() => setOpen(false)}
                    style={{ color: 'var(--muted)', fontSize: '0.9rem', fontWeight: 500 }}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
              <li className="nav-item d-flex align-items-center ms-lg-3 mt-3 mt-lg-0">
                <ThemeToggle />
              </li>
            </ul>
          </div>
        </div>
      </nav>
    </header>
  );
}

export default Navbar;
