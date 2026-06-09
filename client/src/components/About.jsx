import { motion } from 'framer-motion';
import useScrollReveal from '../hooks/useScrollReveal';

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
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default About;
