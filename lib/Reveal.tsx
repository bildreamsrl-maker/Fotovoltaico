import React from 'react';
import { motion, Variants } from 'motion/react';

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  direction?: 'up' | 'left' | 'right' | 'none';
}

const Reveal: React.FC<RevealProps> = ({ children, className = '', delay = 0, y = 32, direction = 'up' }) => {
  const offset =
    direction === 'left' ? { x: -y, y: 0 } :
    direction === 'right' ? { x: y, y: 0 } :
    direction === 'none' ? { x: 0, y: 0 } :
    { x: 0, y };

  const variants: Variants = {
    hidden: { opacity: 0, ...offset },
    visible: {
      opacity: 1,
      x: 0,
      y: 0,
      transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] },
    },
  };

  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.25 }}
      variants={variants}
    >
      {children}
    </motion.div>
  );
};

export default Reveal;
