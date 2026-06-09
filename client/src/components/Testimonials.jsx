import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaStar } from 'react-icons/fa';
import useScrollReveal from '../hooks/useScrollReveal';

const testimonials = [
  {
    name: 'Ayesha Khan',
    company: 'Creative Brand Studio',
    feedback: 'Zain delivered a stunning portfolio with flawless animations and a premium feel. Communication was responsive and the experience was seamless from start to finish.',
    initials: 'AK',
    rating: 5,
  },
  {
    name: 'Omar Riaz',
    company: 'Startup Founder',
    feedback: 'The website exceeded all expectations — polished UI, lightning-fast performance, and a robust backend workflow. Highly recommend for any serious project.',
    initials: 'OR',
    rating: 5,
  },
  {
    name: 'Sara Malik',
    company: 'Marketing Director',
    feedback: 'A beautiful site with thoughtful details and an elegant luxury aesthetic. The attention to micro-interactions sets this apart from anything else.',
    initials: 'SM',
    rating: 5,
  },
];

function Testimonials() {
  const [active, setActive] = useState(0);
  const reveal = useScrollReveal();

  useEffect(() => {
    const interval = setInterval(
      () => setActive((prev) => (prev + 1) % testimonials.length),
      5000
    );
    return () => clearInterval(interval);
  }, []);

  const current = testimonials[active];

  return (
    <section id="testimonials">
      <div className="container">
        <div className="text-center mb-5">
          <p className="section-title">Testimonials</p>
          <h2 className="fw-bold">What clients say</h2>
        </div>
        <motion.div {...reveal}>
          <div
            className="glass-card p-5 rounded-4 mx-auto testimonial-card"
            style={{ maxWidth: 720 }}
          >
            <div className="testimonial-quote">&ldquo;</div>

            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.4 }}
              >
                <div className="testimonial-stars mb-3">
                  {Array.from({ length: current.rating }, (_, i) => (
                    <FaStar key={i} />
                  ))}
                </div>

                <p
                  className="mb-4"
                  style={{
                    color: 'var(--text-secondary)',
                    fontSize: '1.05rem',
                    lineHeight: 1.8,
                    fontStyle: 'italic',
                  }}
                >
                  {current.feedback}
                </p>

                <div className="d-flex align-items-center gap-3">
                  <div className="testimonial-avatar">{current.initials}</div>
                  <div>
                    <h6 className="fw-bold mb-0">{current.name}</h6>
                    <span style={{ color: 'var(--gold)', fontSize: '0.85rem' }}>
                      {current.company}
                    </span>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            <div className="d-flex gap-2 mt-4 justify-content-center testimonial-dots">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  type="button"
                  onClick={() => setActive(index)}
                  className={active === index ? 'active' : 'inactive'}
                  aria-label={`Testimonial ${index + 1}`}
                />
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default Testimonials;
