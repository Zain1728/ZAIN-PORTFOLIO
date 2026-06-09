import { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import useScrollReveal from '../hooks/useScrollReveal';

const projectList = [
  {
    title: 'Luxury Agency Website',
    category: 'Frontend',
    description: 'Responsive portfolio with animated scroll reveals, parallax effects, and premium glassmorphism UI.',
    tags: ['React', 'Framer Motion', 'CSS3'],
    gradient: 'linear-gradient(135deg, #667eea, #764ba2)',
  },
  {
    title: 'MERN E-Commerce Platform',
    category: 'Full Stack',
    description: 'Complete shopping experience with product management, secure payments, and real-time inventory.',
    tags: ['React', 'Express', 'MongoDB', 'Stripe'],
    gradient: 'linear-gradient(135deg, #f093fb, #f5576c)',
  },
  {
    title: 'Real-Time Analytics Dashboard',
    category: 'Backend',
    description: 'Data-driven API serving real-time charts, user analytics, and custom reporting metrics.',
    tags: ['Node.js', 'Express', 'MongoDB', 'Chart.js'],
    gradient: 'linear-gradient(135deg, #4facfe, #00f2fe)',
  },
  {
    title: 'Social Media App',
    category: 'Full Stack',
    description: 'Feature-rich platform with real-time messaging, notifications, and content sharing.',
    tags: ['React', 'Socket.io', 'Node.js', 'MongoDB'],
    gradient: 'linear-gradient(135deg, #43e97b, #38f9d7)',
  },
  {
    title: 'Portfolio CMS',
    category: 'Backend',
    description: 'Headless content management system with role-based access and REST API endpoints.',
    tags: ['Express', 'MongoDB', 'JWT', 'Multer'],
    gradient: 'linear-gradient(135deg, #fa709a, #fee140)',
  },
  {
    title: 'Landing Page Builder',
    category: 'Frontend',
    description: 'Drag-and-drop page builder with live preview, responsive templates, and export functionality.',
    tags: ['React', 'DnD Kit', 'Vite'],
    gradient: 'linear-gradient(135deg, #a18cd1, #fbc2eb)',
  },
];

const categories = ['All', 'Frontend', 'Backend', 'Full Stack'];

function Projects() {
  const [active, setActive] = useState('All');
  const reveal = useScrollReveal();

  const filtered = useMemo(
    () => (active === 'All' ? projectList : projectList.filter((p) => p.category === active)),
    [active]
  );

  return (
    <section id="projects" className="projects-section">
      <div className="container">
        <div className="text-center mb-5">
          <p className="section-title">Portfolio</p>
          <h2 className="fw-bold">Featured projects</h2>
        </div>
        <div className="d-flex flex-wrap justify-content-center gap-2 mb-5">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setActive(cat)}
              className={`btn ${active === cat ? 'btn-gold' : 'btn-outline-gold'}`}
              style={{ borderRadius: 12, padding: '0.5rem 1.25rem', fontSize: '0.9rem' }}
            >
              {cat}
            </button>
          ))}
        </div>
        <div className="row g-4">
          <AnimatePresence mode="popLayout">
            {filtered.map((project) => (
              <motion.div
                className="col-md-6 col-lg-4"
                key={project.title}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
              >
                <div className="glass-card p-4 rounded-4 h-100">
                  <div className="project-card-img" style={{ background: project.gradient }}>
                    <div className="overlay">
                      <a href="#contact" className="btn btn-sm" style={{ background: '#fff', color: '#111', fontWeight: 600, borderRadius: 10, padding: '0.4rem 1rem' }}>
                        View Details
                      </a>
                    </div>
                  </div>
                  <div className="d-flex justify-content-between align-items-start mb-2">
                    <span
                      className="badge"
                      style={{
                        background: 'rgba(232, 168, 56, 0.12)',
                        color: 'var(--gold)',
                        fontWeight: 600,
                        fontSize: '0.75rem',
                        padding: '0.35rem 0.75rem',
                        borderRadius: 8,
                      }}
                    >
                      {project.category}
                    </span>
                  </div>
                  <h5 className="fw-bold mt-2">{project.title}</h5>
                  <p style={{ color: 'var(--muted)', fontSize: '0.88rem', lineHeight: 1.6 }}>
                    {project.description}
                  </p>
                  <div className="d-flex flex-wrap gap-2 mt-3">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        style={{
                          fontSize: '0.72rem',
                          padding: '0.25rem 0.6rem',
                          borderRadius: 6,
                          border: '1px solid var(--border)',
                          color: 'var(--muted)',
                          fontWeight: 500,
                        }}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

export default Projects;
