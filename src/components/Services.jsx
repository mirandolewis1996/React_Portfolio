import { motion } from 'framer-motion';
import { SERVICES } from '../data/constants';
import { fadeIn, staggerContainer } from '../animations/variants';
import SectionHeading from './SectionHeading';

const ServiceCard = ({ service, index }) => {
  return (
    <motion.div
      variants={fadeIn('up', index * 0.1)}
      className="glass-card p-8 rounded-2xl flex flex-col items-center text-center group transition-all duration-300 hover:-translate-y-3 hover:shadow-[0_10px_30px_rgba(20,184,166,0.2)] hover:border-primary/50 relative overflow-hidden"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
      
      <div className="w-20 h-20 rounded-full bg-white/5 border border-white/10 flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-primary/20 transition-all duration-300 relative z-10">
        <service.icon className="text-4xl text-primary drop-shadow-[0_0_8px_rgba(20,184,166,0.8)]" />
      </div>
      
      <h3 className="text-xl font-bold text-white mb-4 relative z-10">{service.title}</h3>
      <p className="text-gray-400 text-sm leading-relaxed relative z-10">
        {service.description}
      </p>
    </motion.div>
  );
};

const Services = () => {
  return (
    <section id="services" className="py-20 w-full relative z-10 bg-dark-surface">
      <div className="max-w-7xl mx-auto px-6 md:px-16">
        <SectionHeading title="What I Do" subtitle="My Services" />

        <motion.div
          variants={staggerContainer(0.1, 0.2)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.1 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12"
        >
          {SERVICES.map((service, index) => (
            <ServiceCard key={service.id} service={service} index={index} />
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Services;
