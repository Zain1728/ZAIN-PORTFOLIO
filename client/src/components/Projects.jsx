import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import useScrollReveal from '../hooks/useScrollReveal';

const projectList = [
  {
    title: 'Luxury Marriage Hall Website',
    category: 'Frontend',
    description:
      'A premium and responsive marriage hall website featuring an elegant luxury design, modern UI, smooth animations, and an online booking experience.',
    tags: ['React', 'Vite', 'Bootstrap', 'Framer Motion'],
    image: '/images/marriage-hall.png',
    link: 'https://marriage-hall-hazel.vercel.app',
  },
  {
    title: 'MERN E-Commerce Platform',
    category: 'Full Stack',
    description:
      'Complete shopping experience with product management, secure payments, and real-time inventory.',
    tags: ['React', 'Express', 'MongoDB', 'Stripe'],
    gradient: 'linear-gradient(135deg, #f093fb, #f5576c)',
  },
  {
    title: 'Real-Time Analytics Dashboard',
    category: 'Backend',
    description:
      'Data-driven API serving real-time charts, user analytics, and custom reporting metrics.',
    tags: ['Node.js', 'Express', 'MongoDB', 'Chart.js'],
    gradient: 'linear-gradient(135deg, #4facfe, #00f2fe)',
  },
  {
    title: 'Social Media App',
    category: 'Full Stack',
    description:
      'Feature-rich platform with real-time messaging, notifications, and content sharing.',
    tags: ['React', 'Socket.io', 'Node.js', 'MongoDB'],
    gradient: 'linear-gradient(135deg, #43e97b, #38f9d7)',
  },
  {
    title: 'Portfolio CMS',
    category: 'Backend',
    description:
      'Headless content management system with role-based access and REST API endpoints.',
    tags: ['Express', 'MongoDB', 'JWT', 'Multer'],
    gradient: 'linear-gradient(135deg, #fa709a, #fee140)',
  },
  {
    title: 'Landing Page Builder',
    category: 'Frontend',
    description:
      'Drag-and-drop page builder with live preview, responsive templates, and export functionality.',
    tags: ['React', 'DnD Kit', 'Vite'],
    gradient: 'linear-gradient(135deg, #a18cd1, #fbc2eb)',
  },
];

const categories = ['All', 'Frontend', 'Backend', 'Full Stack'];

function Projects() {
  const [active, setActive] = useState('All');
  const reveal = useScrollReveal();

  const filtered = useMemo(
    () =>
      active === 'All'
        ? projectList
        : projectList.filter((p) => p.category === active),
    [active]
  );

  return (
    <section ref={reveal} id="projects" className="py-5">
      <div className="container">
        <div className="text-center mb-5">
          <span
            style={{
              color: '#D4AF6A',
              fontWeight: 700,
              letterSpacing: '2px',
              textTransform: 'uppercase',
              fontSize: '0.8rem',
            }}
          >
            Portfolio
          </span>

          <h2
            className="mt-2"
            style={{
              color: '#5A1725',
              fontWeight: 700,
            }}
          >
            Featured Projects
          </h2>
        </div>

        <div className="d-flex justify-content-center flex-wrap gap-2 mb-5">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setActive(cat)}
              className={`btn ${
                active === cat ? 'btn-gold' : 'btn-outline-gold'
              }`}
              style={{
                borderRadius: 12,
                padding: '0.5rem 1.25rem',
                fontSize: '0.9rem',
              }}
            >
              {cat}
            </button>
          ))}
        </div>

        <motion.div layout className="row g-4">
          {filtered.map((project) => (
            <motion.div
              className="col-md-6 col-lg-4"
              key={project.title}
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{
                duration: 0.4,
                ease: [0.25, 0.46, 0.45, 0.94],
              }}
            >
              <div className="project-card h-100">
                <div
                  className="project-card-img"
                  style={{
                    backgroundImage: project.image
                      ? `url(${project.image})`
                      : project.gradient,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                    backgroundRepeat: 'no-repeat',
                    height: '220px',
                    position: 'relative',
                  }}
                >
                  <a
                    href={project.link || '#contact'}
                    target={project.link ? '_blank' : undefined}
                    rel={
                      project.link ? 'noopener noreferrer' : undefined
                    }
                    className="btn btn-sm"
                    style={{
                      background: '#D4AF6A',
                      color: '#171416',
                      fontWeight: 600,
                      borderRadius: 10,
                      padding: '0.4rem 1rem',
                      position: 'absolute',
                      bottom: '15px',
                      left: '15px',
                    }}
                  >
                    {project.link ? 'View Website' : 'View Details'}
                  </a>
                </div>

                <div className="p-4">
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

                  <h5 className="mt-3">{project.title}</h5>

                  <p
                    style={{
                      color: 'var(--muted)',
                      fontSize: '0.88rem',
                      lineHeight: 1.6,
                    }}
                  >
                    {project.description}
                  </p>

                  <div className="d-flex flex-wrap gap-2">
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
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

export default Projects;