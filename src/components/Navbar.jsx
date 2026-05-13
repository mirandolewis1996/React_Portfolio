import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HiMenuAlt3, HiX } from 'react-icons/hi';
import { PERSONAL_INFO } from '../data/constants';
  // { id: 'about', title: 'About' },
const navLinks = [
  { id: 'home', title: 'Home' },
  { id: 'skills', title: 'Skills' },
  { id: 'experience', title: 'Experience' },
  { id: 'projects', title: 'Projects' },
  { id: 'services', title: 'Services' },
  { id: 'contact', title: 'Contact' },
];

const Navbar = () => {
  const [active, setActive] = useState('home');
  const [toggle, setToggle] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      if (scrollTop > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }

      // Update active section based on scroll
      const sections = document.querySelectorAll('section');
      let currentId = 'home';
      sections.forEach((section) => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (scrollTop >= sectionTop - sectionHeight / 3) {
          currentId = section.getAttribute('id');
        }
      });
      setActive(currentId || 'home');
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      className={`fixed w-full flex items-center py-4 px-6 md:px-16 top-0 z-50 transition-all duration-300 ${
        scrolled ? 'glass py-3' : 'bg-transparent'
      }`}
    >
      <div className="w-full flex justify-between items-center max-w-7xl mx-auto">
        <a
          href="#home"
          className="flex items-center gap-2"
          onClick={() => {
            setActive('home');
            window.scrollTo(0, 0);
          }}
        >
          <p className="text-white text-2xl font-bold cursor-pointer flex">
            {PERSONAL_INFO.name.split(' ')[0]}
            <span className="text-primary">.</span>
          </p>
        </a>

        {/* Desktop Nav */}
        <ul className="list-none hidden md:flex flex-row gap-8">
          {navLinks.map((nav) => (
            <li
              key={nav.id}
              className={`hover:text-primary text-[16px] font-medium cursor-pointer transition-colors ${
                active === nav.id ? 'text-primary' : 'text-gray-300'
              }`}
              onClick={() => setActive(nav.id)}
            >
              <a href={`#${nav.id}`}>{nav.title}</a>
            </li>
          ))}
        </ul>
        
        {/* Mobile Nav */}
        <div className="md:hidden flex flex-1 justify-end items-center">
          <button
            className="text-white text-3xl focus:outline-none"
            onClick={() => setToggle(!toggle)}
          >
            {toggle ? <HiX /> : <HiMenuAlt3 />}
          </button>

          <AnimatePresence>
            {toggle && (
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: -20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: -20 }}
                className="p-6 glass-card absolute top-16 right-0 mx-4 my-2 min-w-[200px] z-50 flex flex-col items-center gap-4"
              >
                <ul className="list-none flex justify-end items-center flex-col gap-4">
                  {navLinks.map((nav) => (
                    <li
                      key={nav.id}
                      className={`font-medium cursor-pointer text-[16px] ${
                        active === nav.id ? 'text-primary' : 'text-gray-200'
                      }`}
                      onClick={() => {
                        setToggle(false);
                        setActive(nav.id);
                      }}
                    >
                      <a href={`#${nav.id}`}>{nav.title}</a>
                    </li>
                  ))}
                </ul>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
