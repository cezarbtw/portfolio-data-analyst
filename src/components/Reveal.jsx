import { motion, useReducedMotion } from 'motion/react';

export default function Reveal({ children, className = '', delay = 0 }) {
  const reducedMotion = useReducedMotion();
  return (
    <motion.div className={`scroll-reveal ${className}`}
      initial={reducedMotion ? false : { opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.08, margin: '0px 0px -32px 0px' }}
      transition={{ duration: reducedMotion ? 0 : 0.64, delay: reducedMotion ? 0 : delay / 1000, ease: [0.2, 0.75, 0.2, 1] }}>
      {children}
    </motion.div>
  );
}
