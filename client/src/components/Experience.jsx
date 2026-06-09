import { motion } from 'framer-motion';
import useScrollReveal from '../hooks/useScrollReveal';

const timeline = [
  {
    year: '2024',
    title: 'Frontend Developer',
    company: 'Self-Driven Projects',
    detail: 'Developed responsive web applications using React, Bootstrap, and modern UI techniques. Built multiple portfolio and landing page projects with focus on clean code, reusable components, and responsive design.',
  },
  {
    year: '2024',
    title: 'Web Development Learner',
    company: 'MERN Stack',
    detail: 'Practicing full-stack development using MongoDB, Express, React, Node.js. Created CRUD-based applications and API integrations while continuously improving problem-solving and development skills.',
  },
];

function Experience() {
  return (
    <section id="experience" className="experience-section">
      <div className="container">
        <div className="text-center mb-5">
          <p className="section-title">Experience</p>
          <h2 className="fw-bold">Career journey</h2>
        </div>
        <div className="row justify-content-center">
          <div className="col-lg-8">
            <div className="timeline-container">
              <div className="timeline-line" />
              {timeline.map((item, i) => {
                const reveal = useScrollReveal(i * 0.12);
                return (
                  <motion.div
                    className="timeline-item"
                    key={item.year}
                    {...reveal}
                  >
                    <div className="timeline-dot" />
                    <div className="glass-card p-4 rounded-4">
                      <div className="d-flex align-items-center justify-content-between mb-2 flex-wrap gap-2">
                        <span
                          className="text-gold fw-bold"
                          style={{ fontSize: '0.85rem', letterSpacing: '0.05em' }}
                        >
                          {item.year}
                        </span>
                        <span
                          style={{
                            fontSize: '0.78rem',
                            padding: '0.25rem 0.7rem',
                            borderRadius: 8,
                            background: 'rgba(232, 168, 56, 0.1)',
                            color: 'var(--gold)',
                            fontWeight: 500,
                          }}
                        >
                          {item.company}
                        </span>
                      </div>
                      <h5 className="fw-bold mb-2">{item.title}</h5>
                      <p style={{ color: 'var(--muted)', fontSize: '0.9rem', lineHeight: 1.6, marginBottom: 0 }}>
                        {item.detail}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Experience;
