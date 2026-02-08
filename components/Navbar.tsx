import React, { useState } from 'react';
import { Menu, X, Terminal } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  const links = [
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Contact', href: '#footer' },
  ];

  return (
    <nav className="fixed top-4 left-0 right-0 z-50 px-4 md:px-8 max-w-7xl mx-auto">
      <div className="bg-white/90 backdrop-blur-md border-2 border-cartoon-dark rounded-full px-6 py-3 flex justify-between items-center shadow-cartoon">
        <div className="flex items-center gap-2 font-bold text-xl">
          <div className="bg-pop-blue p-1.5 rounded-lg border-2 border-cartoon-dark text-white">
            <Terminal size={20} />
          </div>
          <span className="hidden sm:inline">Hilmi.Tech</span>
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex gap-8 font-semibold text-cartoon-dark">
          {links.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              className="hover:text-pop-blue transition-colors hover:underline decoration-wavy decoration-2"
            >
              {link.name}
            </a>
          ))}
        </div>

        {/* Mobile Menu Button */}
        <button 
          className="md:hidden p-2 text-cartoon-dark"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-20 left-4 right-4 bg-white border-2 border-cartoon-dark rounded-3xl p-6 shadow-cartoon md:hidden"
          >
            <div className="flex flex-col gap-4 text-center font-bold text-lg">
              {links.map((link) => (
                <a 
                  key={link.name} 
                  href={link.href} 
                  className="py-2 hover:bg-cartoon-blue rounded-xl transition-colors"
                  onClick={() => setIsOpen(false)}
                >
                  {link.name}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};