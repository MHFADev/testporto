import React from 'react';
import { CartoonCard } from './CartoonCard';
import { ExternalLink, Github } from 'lucide-react';
import { motion } from 'framer-motion';

const projects = [
  {
    title: "AI Chatbot Prototype",
    tag: "AI / NLP",
    color: "bg-purple-200",
    description: "A simple conversational bot built to understand basic student queries about school schedules.",
    link: "#"
  },
  {
    title: "Mini Portfolio V1",
    tag: "Web Dev",
    color: "bg-blue-200",
    description: "My first attempt at creating a personal website using HTML and CSS flexbox.",
    link: "#"
  },
  {
    title: "Network Lab Sim",
    tag: "TJKT / Networking",
    color: "bg-teal-200",
    description: "Documentation of a small home network lab setup using MikroTik routers.",
    link: "#"
  }
];

export const Projects: React.FC = () => {
  return (
    <section id="projects" className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-pop-teal font-bold tracking-widest uppercase">My Portfolio</span>
          <h2 className="text-4xl md:text-5xl font-black text-cartoon-dark mt-2">Cool Stuff I Made</h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
            >
              <CartoonCard className="h-full flex flex-col">
                <div className={`h-40 rounded-xl border-2 border-cartoon-dark mb-4 ${project.color} flex items-center justify-center relative overflow-hidden group`}>
                   <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
                   <span className="font-black text-4xl text-cartoon-dark/20">{project.tag.split('/')[0]}</span>
                </div>
                
                <div className="flex items-center gap-2 mb-2">
                  <span className="px-3 py-1 bg-cartoon-dark text-white text-xs font-bold rounded-full">{project.tag}</span>
                </div>

                <h3 className="text-2xl font-bold mb-2">{project.title}</h3>
                <p className="text-slate-600 mb-6 flex-grow">{project.description}</p>
                
                <div className="flex gap-3 mt-auto">
                  <button className="flex-1 py-2 rounded-xl border-2 border-cartoon-dark font-bold hover:bg-gray-100 transition-colors flex items-center justify-center gap-2">
                    <Github size={18} /> Code
                  </button>
                  <button className="flex-1 py-2 rounded-xl border-2 border-cartoon-dark bg-pop-blue text-white font-bold hover:bg-blue-600 transition-colors flex items-center justify-center gap-2 shadow-[2px_2px_0px_0px_rgba(30,41,59,1)] active:translate-y-[2px] active:shadow-none">
                    <ExternalLink size={18} /> Demo
                  </button>
                </div>
              </CartoonCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};