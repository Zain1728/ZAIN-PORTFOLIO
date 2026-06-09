import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import useScrollReveal from '../hooks/useScrollReveal';

const stats = [
  { value: 50, suffix: '+', label: 'Projects' },
  { value: 30, suffix: '+', label: 'Clients' },
  { value: 3, suffix: '+', label: 'Years Exp.' },
];

function AnimatedCounter({ target, suffix }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const counted = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !counted.current) {
          counted.current = true;
          let start = 0;
          const duration = 1500;
          const startTime = performance.now();

          const animate = (currentTime) => {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            setCount(Math.round(eased * target));
            if (progress < 1) requestAnimationFrame(animate);
          };

          requestAnimationFrame(animate);
        }
      },
      { threshold: 0.5 }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [target]);

  return (
    <span ref={ref} className="stats-number">
      {count}{suffix}
    </span>
  );
}

function About() {
  const reveal = useScrollReveal();

  return (
    <section id="about" className="about-section">
      <div className="container">
        <div className="about-card row g-5 align-items-center p-4 p-lg-5">
          <motion.div
            className="col-lg-5"
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            <div className="profile-ring">
              <img src="/images/myimg.png" alt="Muhammad Zain" className="profile-image" />
            </div>
          </motion.div>

          <motion.div
            className="col-lg-7 about-detail"
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, delay: 0.15, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            <p className="section-title">About Me</p>
            <h2 className="fw-bold">Passionate Developer &amp; Creative Problem Solver</h2>
            <p style={{ color: 'var(--text-secondary)', marginTop: '1.25rem', lineHeight: 1.75 }}>
              Full-Stack MERN Developer with a deep passion for building beautiful, performant web applications.
              I combine clean code architecture with stunning UI design to create digital experiences
              that truly stand out.
            </p>

            <ul>
              <li>Expert in React, Node.js, Express &amp; MongoDB ecosystems</li>
              <li>Specialized in responsive, animation-rich interfaces</li>
              <li>Proven track record of delivering pixel-perfect client projects</li>
              <li>Committed to clean code, performance &amp; accessibility</li>
            </ul>

            <div className="stats-grid">
              {stats.map((stat) => (
                <div className="stats-item" key={stat.label}>
                  <AnimatedCounter target={stat.value} suffix={stat.suffix} />
                  <div className="stats-label">{stat.label}</div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default About;
