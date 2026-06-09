import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { FaGithub, FaLinkedin, FaEnvelope } from 'react-icons/fa';

const roles = ['Full Stack Developer', 'MERN Expert', 'UI/UX Enthusiast', 'Problem Solver'];

const particles = Array.from({ length: 8 }, (_, i) => i);

function Hero() {
  const [index, setIndex] = useState(0);
  const [display, setDisplay] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const current = roles[index % roles.length];
    let timeout;

    if (!isDeleting && display.length < current.length) {
      timeout = setTimeout(() => setDisplay(current.slice(0, display.length + 1)), 70);
    } else if (!isDeleting && display.length === current.length) {
      timeout = setTimeout(() => setIsDeleting(true), 2000);
    } else if (isDeleting && display.length > 0) {
      timeout = setTimeout(() => setDisplay(display.slice(0, -1)), 40);
    } else if (isDeleting && display.length === 0) {
      setIsDeleting(false);
      setIndex((prev) => prev + 1);
    }

    return () => clearTimeout(timeout);
  }, [display, isDeleting, index]);

  const socialLinks = [
    { icon: FaGithub, href: 'https://github.com/Zain1728', label: 'GitHub' },
    { icon: FaLinkedin, href: 'https://www.linkedin.com/in/muhammad-zain-311852407/', label: 'LinkedIn' },
    { icon: FaEnvelope, href: 'mailto:muhammadzain9892@gmail.com', label: 'Email' },
  ];

  return (
    <section id="home" className="hero-section">
      {/* Floating Particles */}
      <div className="hero-particles">
        {particles.map((i) => (
          <div key={i} className="particle" />
        ))}
      </div>

      <div className="container position-relative" style={{ zIndex: 2 }}>
        <div className="row align-items-center gx-5">
          <motion.div
            className="col-lg-7"
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            <motion.p
              className="section-title"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.5 }}
            >
              Welcome to my portfolio
            </motion.p>
            <h1 className="display-4 fw-bold" style={{ lineHeight: 1.15 }}>
              Hi, I&apos;m{' '}
              <span className="text-gold">Muhammad Zain</span>
            </h1>
            <div className="mt-3">
              <span className="fs-5" style={{ color: 'var(--muted)' }}>I build </span>
              <span className="fs-4 fw-bold text-gold">{display}</span>
              <span className="fs-4 fw-bold text-gold cursor-blink">|</span>
            </div>
            <p className="mt-4" style={{ color: 'var(--text-secondary)', maxWidth: 540, lineHeight: 1.7, fontSize: '1.05rem' }}>
              Crafting premium digital experiences with React, Node.js, and MongoDB.
              I transform ideas into elegant, high-performance web applications
              that leave lasting impressions.
            </p>
            <motion.div
              className="d-flex flex-wrap gap-3 mt-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.6 }}
            >
              <a href="#contact" className="btn btn-gold btn-lg px-4">
                Let&apos;s Connect
              </a>
              <a href="#projects" className="btn btn-outline-gold btn-lg px-4">
                View Projects
              </a>
            </motion.div>
            <motion.div
              className="mt-5 d-flex gap-3 align-items-center hero-social"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.9, duration: 0.6 }}
            >
              {socialLinks.map((social, i) => {
                const Icon = social.icon;
                return (
                  <motion.a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={social.label}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1 + i * 0.12, duration: 0.4 }}
                  >
                    <Icon size={18} />
                  </motion.a>
                );
              })}
            </motion.div>
          </motion.div>

          <motion.div
            className="col-lg-5 mt-5 mt-lg-0 text-center"
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            <div className="hero-avatar">
              <div className="hero-avatar-ring" />
              <div className="hero-avatar-inner">
                <img src="/images/myimg.png" alt="Muhammad Zain" className="hero-profile-image" />
              </div>
            </div>
            <motion.div
              className="mt-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8, duration: 0.6 }}
            >
              <p className="text-muted mb-0" style={{ fontSize: '0.85rem', letterSpacing: '0.15em', textTransform: 'uppercase' }}>
                Available for projects
              </p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
