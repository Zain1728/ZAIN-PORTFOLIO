export default function useScrollReveal(delay = 0) {
  return {
    initial: { opacity: 0, y: 30 },
    whileInView: { opacity: 1, y: 0 },
    transition: { duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94], delay },
    viewport: { once: true, amount: 0.2 },
  };
}
