import React from 'react';
import { CartoonCard } from './CartoonCard';
import { BookOpen, Code, Cpu } from 'lucide-react';
import { motion } from 'framer-motion';

export const About: React.FC = () => {
  return (
    <section id="about" className="py-20 px-4 bg-white">
      <div className="max-w-6xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-pop-blue font-bold tracking-widest uppercase">My Background</span>
          <h2 className="text-4xl md:text-5xl font-black text-cartoon-dark mt-2">Who Am I?</h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          <CartoonCard className="bg-blue-50">
            <div className="w-12 h-12 bg-white rounded-xl border-2 border-cartoon-dark flex items-center justify-center mb-4 text-pop-blue">
              <BookOpen size={24} />
            </div>
            <h3 className="text-xl font-bold mb-2">TJKT Student</h3>
            <p className="text-slate-600">
              Grade 11 student specializing in Network Engineering. Learning the backbone of the internet, one packet at a time.
            </p>
          </CartoonCard>

          <CartoonCard className="bg-purple-50">
            <div className="w-12 h-12 bg-white rounded-xl border-2 border-cartoon-dark flex items-center justify-center mb-4 text-pop-purple">
              <Cpu size={24} />
            </div>
            <h3 className="text-xl font-bold mb-2">AI Enthusiast</h3>
            <p className="text-slate-600">
              Fascinated by Machine Learning and LLMs. Exploring how AI can automate tasks and solve real-world problems.
            </p>
          </CartoonCard>

          <CartoonCard className="bg-teal-50">
            <div className="w-12 h-12 bg-white rounded-xl border-2 border-cartoon-dark flex items-center justify-center mb-4 text-pop-teal">
              <Code size={24} />
            </div>
            <h3 className="text-xl font-bold mb-2">Aspiring Dev</h3>
            <p className="text-slate-600">
              Combining my network knowledge with coding skills (HTML, CSS, JS) to build interactive web experiences.
            </p>
          </CartoonCard>
        </div>
      </div>
    </section>
  );
};