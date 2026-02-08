import React from 'react';
import { motion } from 'framer-motion';
import { Terminal, Database, Wifi, Monitor, MessageSquare, Zap } from 'lucide-react';

const SkillItem: React.FC<{ name: string; icon: React.ReactNode; color: string }> = ({ name, icon, color }) => (
  <motion.div 
    whileHover={{ scale: 1.1, rotate: 2 }}
    className={`bg-white border-2 border-cartoon-dark p-4 rounded-2xl shadow-cartoon flex flex-col items-center gap-3 ${color}`}
  >
    <div className="p-3 bg-white/50 rounded-full border-2 border-cartoon-dark backdrop-blur-sm">
      {icon}
    </div>
    <span className="font-bold text-cartoon-dark text-sm md:text-base">{name}</span>
  </motion.div>
);

export const Skills: React.FC = () => {
  return (
    <section id="skills" className="py-20 px-4 bg-cartoon-blue/30 border-y-2 border-cartoon-dark">
      <div className="max-w-5xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-pop-purple font-bold tracking-widest uppercase">My Toolkit</span>
          <h2 className="text-4xl md:text-5xl font-black text-cartoon-dark mt-2">What I Use</h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* AI Section */}
          <div className="space-y-4">
            <h3 className="text-2xl font-bold text-center mb-6 text-cartoon-dark border-b-4 border-pop-purple inline-block mx-auto pb-1">AI & Automation</h3>
            <div className="grid grid-cols-2 gap-4">
              <SkillItem name="Prompting" icon={<MessageSquare size={20} />} color="bg-purple-100" />
              <SkillItem name="AI Tools" icon={<Zap size={20} />} color="bg-purple-100" />
              <SkillItem name="LLMs" icon={<Database size={20} />} color="bg-purple-100" />
            </div>
          </div>

          {/* Web Dev Section */}
          <div className="space-y-4">
            <h3 className="text-2xl font-bold text-center mb-6 text-cartoon-dark border-b-4 border-pop-blue inline-block mx-auto pb-1">Development</h3>
            <div className="grid grid-cols-2 gap-4">
              <SkillItem name="HTML5" icon={<span className="font-bold">H5</span>} color="bg-blue-100" />
              <SkillItem name="CSS3" icon={<span className="font-bold">C3</span>} color="bg-blue-100" />
              <SkillItem name="JavaScript" icon={<span className="font-bold">JS</span>} color="bg-blue-100" />
            </div>
          </div>

          {/* TJKT Section */}
          <div className="space-y-4">
            <h3 className="text-2xl font-bold text-center mb-6 text-cartoon-dark border-b-4 border-pop-teal inline-block mx-auto pb-1">Networking (TJKT)</h3>
            <div className="grid grid-cols-2 gap-4">
              <SkillItem name="Cisco" icon={<Wifi size={20} />} color="bg-teal-100" />
              <SkillItem name="MikroTik" icon={<Terminal size={20} />} color="bg-teal-100" />
              <SkillItem name="Hardware" icon={<Monitor size={20} />} color="bg-teal-100" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};