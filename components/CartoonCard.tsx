import React from 'react';
import { motion } from 'framer-motion';

interface CartoonCardProps {
  children: React.ReactNode;
  className?: string;
  hoverEffect?: boolean;
}

export const CartoonCard: React.FC<CartoonCardProps> = ({ children, className = '', hoverEffect = true }) => {
  return (
    <motion.div
      whileHover={hoverEffect ? { y: -4, x: -2, boxShadow: '6px 6px 0px 0px rgba(30, 41, 59, 1)' } : {}}
      className={`bg-white border-2 border-cartoon-dark rounded-3xl p-6 shadow-cartoon transition-colors ${className}`}
    >
      {children}
    </motion.div>
  );
};