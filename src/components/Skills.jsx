import { motion } from 'framer-motion';
import { SKILLS } from '../data/constants';
import { staggerContainer, zoomIn } from '../animations/variants';
import SectionHeading from './SectionHeading';
import { useState } from 'react';

const SkillCard = ({ skill, index }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      variants={zoomIn(index * 0.1, 0.5)}
      className="relative group cursor-pointer"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className={`absolute inset-0 rounded-2xl blur-lg transition-opacity duration-300 ${isHovered ? 'opacity-100 bg-primary/30' : 'opacity-0'}`}></div>
      <div className="relative glass-card p-6 flex flex-col items-center justify-center text-center h-full z-10 transition-transform duration-300 group-hover:-translate-y-2 group-hover:border-primary/50">
        <skill.icon className={`text-5xl mb-4 ${skill.color} filter drop-shadow-[0_0_10px_currentColor]`} />
        <h4 className="text-white font-semibold tracking-wide">{skill.name}</h4>
        
        {/* Progress Bar Container */}
        {/* <div className="w-full mt-4 bg-gray-700 rounded-full h-2 overflow-hidden">
          <motion.div
            className="bg-gradient-to-r from-teal-400 to-emerald-500 h-2 rounded-full"
            initial={{ width: 0 }}
            whileInView={{ width: `${skill.level}%` }}
            transition={{ duration: 1.5, delay: 0.5, ease: "easeOut" }}
            viewport={{ once: true }}
          />
        </div> */}
        {/* <div className="w-full text-right mt-1">
          <span className="text-xs text-primary font-bold">{skill.level}%</span>
        </div> */}
      </div>
    </motion.div>
  );
};

const Skills = () => {
  return (
    <section id="skills" className="py-20 w-full relative z-10 bg-[#0b0c10]">
      <div className="max-w-7xl mx-auto px-6 md:px-16">
        <SectionHeading title="My Skills" subtitle="What I Bring to the Table" />

        <motion.div
          variants={staggerContainer(0.1, 0.2)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 md:gap-8"
        >
          {SKILLS.map((skill, index) => (
            <SkillCard key={skill.name} skill={skill} index={index} />
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
