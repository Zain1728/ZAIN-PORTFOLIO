import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiMail, FiPhone, FiMapPin, FiCheck } from 'react-icons/fi';
import { sendContactMessage } from '../services/api';

const contactInfo = [
  { icon: FiMail, label: 'Email', value: 'muhammadzain9892@gmail.com', href: 'mailto:muhammadzain9892@gmail.com' },
  { icon: FiPhone, label: 'Phone', value: '+92 317 4975103', href: 'tel:+923174975103' },
  { icon: FiMapPin, label: 'Location', value: 'Pakistan' },
];

function Contact() {
  const [form, setForm] = useState({ firstName: '', lastName: '', phone: '', email: '', message: '' });
  const [status, setStatus] = useState({ loading: false, success: null, message: '' });

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setStatus({ loading: true, success: null, message: '' });

    try {
      const payload = {
        name: `${form.firstName.trim()} ${form.lastName.trim()}`.trim(),
        email: form.email,
        subject: `Contact from ${form.firstName} ${form.lastName}`,
        message: `Phone: ${form.phone}\n\n${form.message}`,
      };
      await sendContactMessage(payload);
      setStatus({ loading: false, success: true, message: 'Message sent successfully!' });
      setForm({ firstName: '', lastName: '', phone: '', email: '', message: '' });

      setTimeout(() => setStatus({ loading: false, success: null, message: '' }), 5000);
    } catch (error) {
      setStatus({
        loading: false,
        success: false,
        message: error?.response?.data?.message || 'Failed to send. Please try again.',
      });
    }
  };

  return (
    <section id="contact" className="contact-section">
      <div className="container">
        <div className="text-center mb-5">
          <p className="section-title">Get In Touch</p>
          <h2 className="fw-bold">Let&apos;s work together</h2>
        </div>
        <div className="row g-4 justify-content-center">
          <div className="col-lg-4">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <h5 className="fw-bold mb-4">Contact Information</h5>
              <p style={{ color: 'var(--muted)', lineHeight: 1.7, fontSize: '0.95rem' }}>
                Have a project in mind? Let&apos;s discuss how we can bring your vision to life.
                I&apos;m always open to new opportunities.
              </p>
              <div className="mt-4">
                {contactInfo.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div className="contact-info-item" key={item.label}>
                      <div className="contact-info-icon">
                        <Icon size={20} className="text-gold" />
                      </div>
                      <div>
                        <div style={{ fontSize: '0.78rem', color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '0.05em', fontWeight: 500 }}>
                          {item.label}
                        </div>
                        <div style={{ fontWeight: 600, fontSize: '0.95rem' }}>
                          {item.href ? (
                            <a href={item.href} style={{ color: 'var(--text)', textDecoration: 'none' }}>
                              {item.value}
                            </a>
                          ) : (
                            item.value
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          </div>

          <div className="col-lg-7">
            <motion.div
              className="contact-card"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.1 }}
            >
              <form onSubmit={handleSubmit}>
                <div className="row g-3 mb-3">
                  <div className="col-md-6">
                    <input
                      type="text"
                      name="firstName"
                      className="form-control"
                      placeholder="First Name"
                      value={form.firstName}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div className="col-md-6">
                    <input
                      type="text"
                      name="lastName"
                      className="form-control"
                      placeholder="Last Name"
                      value={form.lastName}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div className="col-md-6">
                    <input
                      type="tel"
                      name="phone"
                      className="form-control"
                      placeholder="Phone Number"
                      value={form.phone}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div className="col-md-6">
                    <input
                      type="email"
                      name="email"
                      className="form-control"
                      placeholder="Email Address"
                      value={form.email}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div className="col-12">
                    <textarea
                      name="message"
                      className="form-control"
                      placeholder="Tell me about your project..."
                      value={form.message}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>

                <div className="d-flex flex-column flex-md-row align-items-center justify-content-between gap-3">
                  <button
                    type="submit"
                    className="btn btn-gold btn-submit"
                    disabled={status.loading}
                  >
                    {status.loading ? (
                      <span className="d-flex align-items-center gap-2">
                        <span className="spinner-border spinner-border-sm" />
                        Sending...
                      </span>
                    ) : (
                      'Send Message'
                    )}
                  </button>

                  <AnimatePresence>
                    {status.success !== null && (
                      <motion.div
                        initial={{ opacity: 0, x: 10 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -10 }}
                        className={`d-flex align-items-center gap-2 ${
                          status.success ? 'text-success' : 'text-danger'
                        }`}
                        style={{ fontSize: '0.9rem', fontWeight: 500 }}
                      >
                        {status.success && (
                          <span className="success-checkmark" style={{ width: 28, height: 28, fontSize: '0.8rem' }}>
                            <FiCheck />
                          </span>
                        )}
                        {status.message}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </form>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
