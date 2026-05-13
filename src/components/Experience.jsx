import { motion } from 'framer-motion';
import { EXPERIENCE } from '../data/constants';
import { slideIn, staggerContainer } from '../animations/variants';
import SectionHeading from './SectionHeading';
import { FaBriefcase } from 'react-icons/fa';

const ExperienceCard = ({ experience, index }) => {
  const isLeft = index % 2 === 0;

  return (
    <div className={`mb-12 flex justify-between items-center w-full ${isLeft ? 'flex-row-reverse left-timeline' : 'right-timeline'}`}>
      <div className="order-1 w-5/12 hidden md:block"></div>
      
      {/* Timeline Icon */}
      <motion.div 
        initial={{ scale: 0 }}
        whileInView={{ scale: 1 }}
        transition={{ type: "spring", stiffness: 260, damping: 20, delay: 0.2 }}
        viewport={{ once: true }}
        className="z-20 flex items-center order-1 bg-primary shadow-[0_0_15px_rgba(20,184,166,0.6)] w-12 h-12 rounded-full exp"
      >
        <h1 className="mx-auto font-semibold text-lg text-white"><FaBriefcase /></h1>
      </motion.div>
      
      {/* Card Content */}
      <motion.div 
        variants={slideIn(isLeft ? 'right' : 'left', 'tween', 0.2, 0.5)}
        className="order-1 glass-card rounded-lg w-full md:w-5/12 px-6 py-6 border-t-4 border-t-primary"
      >
        <h3 className="mb-1 font-bold text-white text-xl">{experience.role}</h3>
        <h4 className="text-primary font-medium text-lg mb-2">{experience.company}</h4>
        <p className="text-sm font-medium text-gray-400 mb-4 bg-white/5 inline-block px-3 py-1 rounded-full">
          {experience.duration}
        </p>
        <p className="text-sm leading-snug tracking-wide text-gray-300 text-opacity-100">
          {experience.description}
        </p>
      </motion.div>
    </div>
  );
};

const Experience = () => {
  return (
    <section id="experience" className="py-20 w-full relative z-10 bg-dark-surface">
      <div className="max-w-7xl mx-auto px-6 md:px-16">
        <SectionHeading title="My Journey" subtitle="Experience Timeline" />

        <motion.div 
          variants={staggerContainer(0.2, 0.1)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.1 }}
          className="container mx-auto w-full h-full relative"
        >
          {/* Vertical Line */}
          <div className="absolute border-opacity-20 border-white h-full border left-[24px] md:left-1/2 -translate-x-1/2 exp"></div>
          
          <div className="relative wrap overflow-hidden p-0 h-full pl-0 ">
            {EXPERIENCE.map((exp, index) => (
              <ExperienceCard key={exp.id} experience={exp} index={index} />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Experience;
