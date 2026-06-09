import { motion } from 'framer-motion';
import { FaReact, FaDatabase, FaMobileAlt, FaServer, FaPalette, FaBullseye } from 'react-icons/fa';
import useScrollReveal from '../hooks/useScrollReveal';

const skills = [
  {
    title: 'React & Vite',
    icon: FaReact,
    description: 'Building lightning-fast SPAs with component-driven architecture and modern hooks.',
  },
  {
    title: 'MongoDB & Mongoose',
    icon: FaDatabase,
    description: 'Designing scalable NoSQL schemas with efficient queries and data modeling.',
  },
  {
    title: 'Responsive Design',
    icon: FaMobileAlt,
    description: 'Crafting fluid layouts that look pixel-perfect across every device and screen size.',
  },
  {
    title: 'API Architecture',
    icon: FaServer,
    description: 'Building RESTful APIs with Express.js, authentication, and middleware patterns.',
  },
  {
    title: 'Design Systems',
    icon: FaPalette,
    description: 'Creating reusable component libraries with consistent tokens and theming.',
  },
  {
    title: 'Performance',
    icon: FaBullseye,
    description: 'Optimizing load times, bundle sizes, and runtime performance for peak UX.',
  },
];

function Skills() {
  return (
    <section id="skills">
      <div className="container">
        <div className="text-center mb-5">
          <p className="section-title">Skills & Expertise</p>
          <h2 className="fw-bold">Technologies I work with</h2>
        </div>
        <div className="row g-4">
          {skills.map((skill, i) => {
            const Icon = skill.icon;
            const reveal = useScrollReveal(i * 0.08);
            return (
              <motion.div className="col-md-4" key={skill.title} {...reveal}>
                <div className="glass-card p-4 rounded-4 h-100 text-center">
                  <div
                    className="mb-3 d-inline-flex align-items-center justify-content-center"
                    style={{
                      width: 68,
                      height: 68,
                      borderRadius: 18,
                      border: '1.5px solid rgba(232, 168, 56, 0.3)',
                      background: 'rgba(232, 168, 56, 0.06)',
                    }}
                  >
                    <Icon size={26} className="text-gold" />
                  </div>
                  <h5 className="fw-bold mt-3">{skill.title}</h5>
                  <p style={{ color: 'var(--muted)', fontSize: '0.9rem', lineHeight: 1.6 }}>
                    {skill.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Skills;
