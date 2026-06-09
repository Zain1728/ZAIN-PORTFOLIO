import { FaGithub, FaLinkedin, FaEnvelope, FaHeart } from 'react-icons/fa';

const quickLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
];

const serviceLinks = [
  { label: 'Web Development', href: '#services' },
  { label: 'UI/UX Design', href: '#services' },
  { label: 'API Development', href: '#services' },
  { label: 'Consulting', href: '#contact' },
];

function Footer() {
  return (
    <footer className="footer py-5">
      <div className="container">
        <div className="row g-4">
          <div className="col-lg-4 col-md-6">
            <h4 className="fw-bold mb-3">
              <span style={{ color: 'var(--gold)' }}>Zain</span>
              <span style={{ color: '#8892b0' }}>Dev</span>
            </h4>
            <p style={{ color: '#8892b0', lineHeight: 1.7, fontSize: '0.9rem', maxWidth: 280 }}>
              Full-Stack MERN Developer crafting premium digital experiences.
              Turning ideas into elegant, high-performance applications.
            </p>
            <div className="d-flex gap-2 mt-3 footer-social">
              <a href="https://github.com/Zain1728" target="_blank" rel="noreferrer" aria-label="GitHub"><FaGithub size={16} /></a>
              <a href="https://www.linkedin.com/in/muhammad-zain-311852407/" target="_blank" rel="noreferrer" aria-label="LinkedIn"><FaLinkedin size={16} /></a>
              <a href="mailto:muhammadzain9892@gmail.com" aria-label="Email"><FaEnvelope size={16} /></a>
            </div>
          </div>

          <div className="col-lg-2 col-md-6">
            <h6 className="footer-heading">Quick Links</h6>
            <ul className="footer-links">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <a href={link.href}>{link.label}</a>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-lg-3 col-md-6">
            <h6 className="footer-heading">Services</h6>
            <ul className="footer-links">
              {serviceLinks.map((link) => (
                <li key={link.label}>
                  <a href={link.href}>{link.label}</a>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-lg-3 col-md-6">
            <h6 className="footer-heading">Let&apos;s Connect</h6>
            <p style={{ color: '#8892b0', fontSize: '0.9rem', lineHeight: 1.7 }}>
              Open for freelance projects and collaboration opportunities.
            </p>
            <a
              href="#contact"
              className="btn btn-outline-gold mt-2"
              style={{ fontSize: '0.85rem', padding: '0.5rem 1.25rem' }}
            >
              Get in Touch
            </a>
          </div>
        </div>

        <div
          className="text-center mt-5 pt-4"
          style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}
        >
          <p style={{ color: '#5a6178', fontSize: '0.85rem', marginBottom: 0 }}>
            © {new Date().getFullYear()} Muhammad Zain. Crafted with{' '}
            <FaHeart size={12} style={{ color: 'var(--gold)', verticalAlign: 'middle' }} />{' '}
            using MERN Stack
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
