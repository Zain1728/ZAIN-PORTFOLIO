import { motion } from 'framer-motion';
import { FaCode, FaPaintBrush, FaRocket, FaServer } from 'react-icons/fa';
import useScrollReveal from '../hooks/useScrollReveal';

const services = [
  {
    title: 'Web Development',
    description: 'Custom full-stack applications built with React, Node.js, and MongoDB for scalable, modern solutions.',
    icon: FaCode,
    cta: 'Start a Project',
  },
  {
    title: 'UI/UX Design',
    description: 'Stunning interfaces with intuitive user flows, animation systems, and premium visual aesthetics.',
    icon: FaPaintBrush,
    cta: 'Discuss Design',
  },
  {
    title: 'API Development',
    description: 'Robust RESTful APIs with authentication, validation, rate limiting, and comprehensive documentation.',
    icon: FaServer,
    cta: 'Learn More',
  },
  {
    title: 'Performance Optimization',
    description: 'Speed audits, bundle optimization, lazy loading, and caching strategies for peak performance.',
    icon: FaRocket,
    cta: 'Get Audit',
  },
];

function Services() {
  return (
    <section id="services">
      <div className="container">
        <div className="text-center mb-5">
          <p className="section-title">Services</p>
          <h2 className="fw-bold">What I offer</h2>
        </div>
        <div className="row g-4 justify-content-center">
          {services.map((item, i) => {
            const Icon = item.icon;
            const reveal = useScrollReveal(i * 0.1);
            return (
              <motion.div className="col-lg-3 col-md-6" key={item.title} {...reveal}>
                <div className="services-card p-4 rounded-4 h-100 text-center" style={{ position: 'relative', zIndex: 1 }}>
                  <div className="icon-wrapper mb-4">
                    <Icon size={32} className="text-dark" />
                  </div>
                  <h5 className="fw-bold mb-3">{item.title}</h5>
                  <p style={{ fontSize: '0.9rem' }}>{item.description}</p>
                  <a href="#contact" className="btn btn-click mt-3" style={{ fontSize: '0.85rem' }}>
                    {item.cta}
                  </a>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Services;
