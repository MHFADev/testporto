import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, Bot, BrainCircuit } from 'lucide-react';
import { Button } from './Button';

export const Hero: React.FC = () => {
  return (
    <section className="min-h-screen flex items-center justify-center pt-24 px-4 relative overflow-hidden bg-gradient-to-b from-blue-50 to-white">
      {/* Decorative blobs */}
      <div className="absolute top-20 left-10 w-32 h-32 bg-purple-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob"></div>
      <div className="absolute top-20 right-10 w-32 h-32 bg-yellow-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-2000"></div>
      <div className="absolute -bottom-8 left-20 w-32 h-32 bg-pink-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-4000"></div>

      <div className="max-w-6xl w-full grid grid-cols-1 md:grid-cols-2 gap-12 items-center z-10">
        
        {/* Text Content */}
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center md:text-left space-y-6"
        >
          <div className="inline-block px-4 py-2 bg-cartoon-purple border-2 border-cartoon-dark rounded-full font-bold text-pop-purple mb-2 transform -rotate-2">
            👋 Hello World!
          </div>
          
          <h1 className="text-4xl md:text-6xl font-black text-cartoon-dark leading-tight">
            I'm <span className="text-pop-blue relative inline-block">
              Hilmi
              <svg className="absolute w-full h-3 -bottom-1 left-0 text-yellow-300 -z-10" viewBox="0 0 100 10" preserveAspectRatio="none">
                <path d="M0 5 Q 50 10 100 5" stroke="currentColor" strokeWidth="8" fill="none" />
              </svg>
            </span>
            <br />
            AI Enthusiast
          </h1>
          
          <p className="text-xl md:text-2xl text-slate-600 font-medium">
            Student @ TJKT | Exploring the Future of Tech 🚀
          </p>

          <p className="text-slate-500 leading-relaxed max-w-lg mx-auto md:mx-0">
            Passionate about Artificial Intelligence, networking, and building cool stuff with code. 
            Currently studying Computer Network Engineering.
          </p>
          
          <div className="flex flex-wrap gap-4 justify-center md:justify-start pt-4">
            <Button onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}>
              View My Work
            </Button>
            <Button variant="outline" onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}>
              About Me
            </Button>
          </div>
        </motion.div>

        {/* Avatar / Illustration */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative flex justify-center"
        >
          <div className="relative w-72 h-72 md:w-96 md:h-96">
            <div className="absolute inset-0 bg-pop-teal rounded-full border-4 border-cartoon-dark transform translate-x-4 translate-y-4"></div>
            <div className="absolute inset-0 bg-white rounded-full border-4 border-cartoon-dark overflow-hidden flex items-center justify-center">
               <img 
                 src="https://picsum.photos/seed/hilmi/800" 
                 alt="Avatar" 
                 className="w-full h-full object-cover opacity-90 hover:scale-110 transition-transform duration-500"
               />
               {/* Overlay for tech vibe */}
               <div className="absolute bottom-0 inset-x-0 bg-cartoon-dark/80 p-4 text-white text-center">
                 <span className="flex items-center justify-center gap-2">
                   <BrainCircuit size={18} className="text-yellow-400" /> AI Learner
                 </span>
               </div>
            </div>
            
            {/* Floating Badges */}
            <motion.div 
              animate={{ y: [0, -10, 0] }}
              transition={{ repeat: Infinity, duration: 3 }}
              className="absolute -top-4 -right-4 bg-white p-3 rounded-2xl border-2 border-cartoon-dark shadow-cartoon"
            >
              <Bot className="text-pop-purple" size={32} />
            </motion.div>
            
            <motion.div 
              animate={{ y: [0, 10, 0] }}
              transition={{ repeat: Infinity, duration: 4, delay: 1 }}
              className="absolute bottom-10 -left-8 bg-white p-3 rounded-2xl border-2 border-cartoon-dark shadow-cartoon"
            >
              <span className="text-2xl">⚡</span>
            </motion.div>
          </div>
        </motion.div>
      </div>

      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce hidden md:block">
        <ArrowDown className="text-cartoon-dark opacity-50" size={32} />
      </div>
    </section>
  );
};