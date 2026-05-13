import { motion } from 'framer-motion';
import { textVariant } from '../animations/variants';

const SectionHeading = ({ title, subtitle }) => {
  return (
    <motion.div 
      variants={textVariant(0.1)}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.2 }}
      className="text-center mb-16"
    >
      <p className="text-primary font-semibold tracking-wider uppercase text-sm md:text-base mb-2">
        {subtitle}
      </p>
      <h2 className="text-4xl md:text-5xl font-bold text-white relative inline-block">
        {title}
        <div className="absolute -bottom-4 left-1/2 transform -translate-x-1/2 w-16 h-1 bg-gradient-to-r from-teal-400 to-emerald-500 rounded-full"></div>
      </h2>
    </motion.div>
  );
};

export default SectionHeading;
