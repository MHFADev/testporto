import React from 'react';
import { motion } from 'framer-motion';

interface ButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  variant?: 'primary' | 'secondary' | 'outline';
  className?: string;
}

export const Button: React.FC<ButtonProps> = ({ children, onClick, variant = 'primary', className = '' }) => {
  const baseStyle = "px-6 py-3 font-bold rounded-2xl border-2 border-cartoon-dark shadow-cartoon flex items-center justify-center gap-2";
  
  const variants = {
    primary: "bg-pop-blue text-white hover:bg-blue-600",
    secondary: "bg-pop-purple text-white hover:bg-purple-600",
    outline: "bg-white text-cartoon-dark hover:bg-gray-50",
  };

  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95, boxShadow: '2px 2px 0px 0px rgba(30, 41, 59, 1)', translate: '2px 2px' }}
      className={`${baseStyle} ${variants[variant]} ${className}`}
      onClick={onClick}
    >
      {children}
    </motion.button>
  );
};