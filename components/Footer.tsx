import React from 'react';
import { Heart, Instagram, Linkedin, Mail } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer id="footer" className="bg-cartoon-dark text-white pt-20 pb-10 px-4 rounded-t-[3rem] mt-10">
      <div className="max-w-4xl mx-auto text-center space-y-8">
        
        <div>
          <h2 className="text-3xl font-black mb-2">Muhammad Hilmi Firjatullah Adi</h2>
          <p className="text-slate-400 font-medium text-lg">Student @ TJKT • AI Enthusiast</p>
        </div>

        <div className="bg-white/10 backdrop-blur-md p-6 rounded-2xl border-2 border-white/20 max-w-lg mx-auto transform rotate-1 hover:rotate-0 transition-transform">
          <p className="font-bold text-xl italic">
            "Technology is best when it brings people together."
          </p>
        </div>

        <div className="flex justify-center gap-6">
          <a href="#" className="p-3 bg-white text-cartoon-dark rounded-full hover:bg-pop-blue hover:text-white transition-colors">
            <Instagram size={24} />
          </a>
          <a href="#" className="p-3 bg-white text-cartoon-dark rounded-full hover:bg-pop-blue hover:text-white transition-colors">
            <Linkedin size={24} />
          </a>
          <a href="#" className="p-3 bg-white text-cartoon-dark rounded-full hover:bg-pop-blue hover:text-white transition-colors">
            <Mail size={24} />
          </a>
        </div>

        <div className="border-t border-slate-700 pt-8 mt-12 flex flex-col md:flex-row items-center justify-center gap-2 text-sm text-slate-400">
          <span>&copy; {new Date().getFullYear()} Hilmi. All rights reserved.</span>
          <span className="hidden md:inline">•</span>
          <span className="flex items-center gap-1">
            Made with <Heart size={14} className="text-red-500 fill-current" /> and React.
          </span>
        </div>
      </div>
    </footer>
  );
};