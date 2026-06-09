import { motion } from 'framer-motion';

function LoadingScreen() {
  return (
    <motion.div
      className="loading-screen"
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
      >
        <div className="loading-ring">
          <span
            style={{
              color: '#fff',
              letterSpacing: '0.3em',
              fontWeight: 700,
              fontSize: '1.4rem',
              fontFamily: 'Outfit, sans-serif',
            }}
          >
            Z
          </span>
        </div>
      </motion.div>

      <div className="loading-bar">
        <div className="loading-bar-fill" />
      </div>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.5 }}
        transition={{ delay: 0.5, duration: 0.6 }}
        style={{
          color: 'rgba(255,255,255,0.4)',
          marginTop: '1.25rem',
          fontSize: '0.75rem',
          letterSpacing: '0.25em',
          textTransform: 'uppercase',
          fontFamily: 'Outfit, sans-serif',
        }}
      >
        Loading Experience
      </motion.p>
    </motion.div>
  );
}

export default LoadingScreen;
