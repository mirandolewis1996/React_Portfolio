import { motion } from 'framer-motion';
import { PERSONAL_INFO } from '../data/constants';
import { FaGithub, FaLinkedin, FaArrowUp } from 'react-icons/fa';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <footer className="w-full bg-[#0b0c10] border-t border-white/10 py-10 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-16 flex flex-col md:flex-row justify-between items-left md:items-center gap-6 relative z-10">
        
        <div className="flex flex-col items-start gap-2">
          <p className="text-white text-2xl font-bold">
            {PERSONAL_INFO.name.split(' ')[0]}<span className="text-primary">.</span>
          </p>
          <p className="text-gray-400 text-sm text-center md:text-left">
            &copy; {currentYear} All rights reserved.
          </p>
        </div>

        <div className="flex gap-4">
          <a href={PERSONAL_INFO.socials.github} target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:text-primary hover:bg-white/10 transition-all border border-white/10">
            <FaGithub size={20} />
          </a>
          <a href={PERSONAL_INFO.socials.linkedin} target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:text-primary hover:bg-white/10 transition-all border border-white/10">
            <FaLinkedin size={20} />
          </a>
        </div>

        <button 
          onClick={scrollToTop}
          className="w-10 h-10 rounded-full bg-primary/20 text-primary flex items-center justify-center hover:bg-primary hover:text-white transition-all neon-shadow"
        >
          <FaArrowUp />
        </button>
      </div>

      <div className="hidden md:block absolute bottom-[-100px] left-1/2 -translate-x-1/2 w-[300px] h-[300px] bg-primary/20 rounded-full blur-[120px] z-0"></div>
    </footer>
  );
};

export default Footer;
