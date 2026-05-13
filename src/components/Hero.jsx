import { motion } from 'framer-motion';
import { TypeAnimation } from 'react-type-animation';
import { PERSONAL_INFO } from '../data/constants';
import ParticlesBackground from './ParticlesBackground';
import { slideIn, textVariant } from '../animations/variants';
import { FaDownload, FaEye } from 'react-icons/fa';

const Hero = () => {
  return (
    <section id="home" className="relative w-full h-screen mx-auto overflow-hidden flex items-center justify-center">
      {/* Background with Glow and Particles */}
      <div className="absolute inset-0 bg-hero-glow z-0"></div>
      <ParticlesBackground />

      <div className="max-w-7xl mx-auto px-6 md:px-16 flex flex-col justify-center items-center text-center z-10">
        <motion.div
          initial="hidden"
          animate="show"
          variants={textVariant(0.2)}
          className="flex flex-col items-center"
        >
          <p className="text-primary font-medium tracking-widest uppercase mb-4">
            Welcome to my world
          </p>
          <h1 className="text-5xl md:text-7xl font-extrabold text-white mb-4 leading-tight">
            Hi, I'm <span className="text-gradient">{PERSONAL_INFO.name}</span>
          </h1>

          <div className="text-2xl md:text-4xl font-bold text-gray-300 mb-8 h-[40px] md:h-[50px]">
            <TypeAnimation
              sequence={[
                PERSONAL_INFO.roles[0],
                2000,
                PERSONAL_INFO.roles[1],
                2000,
                PERSONAL_INFO.roles[2],
                2000,
              ]}
              wrapper="span"
              speed={50}
              repeat={Infinity}
            />
          </div>

          <p className="text-gray-400 max-w-2xl text-lg md:text-xl mb-10 leading-relaxed">
            I craft visually stunning, highly interactive, and performant web experiences.
          </p>

          
        </motion.div>
      </div>

      {/* Floating animation element */}
      <motion.div
        animate={{
          y: [0, 24, 0],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          repeatType: "loop",
        }}
        className="absolute bottom-10 flex justify-center items-center w-full z-10"
      >
        <a href="#about" className="flex justify-center items-center">
          <div className="w-[35px] h-[64px] rounded-3xl border-4 border-gray-400 flex justify-center items-start p-2 hover:border-primary transition-colors cursor-pointer">
            <motion.div
              animate={{
                y: [0, 24, 0],
              }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
                repeatType: "loop",
              }}
              className="w-3 h-3 rounded-full bg-primary mb-1"
            />
          </div>
        </a>
      </motion.div>
    </section>
  );
};

export default Hero;
