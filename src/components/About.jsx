import { motion } from 'framer-motion';
import CountUp from 'react-countup';
import { useInView } from 'react-intersection-observer';
import { PERSONAL_INFO, STATS } from '../data/constants';
import { fadeIn, staggerContainer } from '../animations/variants';
import SectionHeading from './SectionHeading';

const About = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.3,
  });

  return (
    <section id="about" className="py-20 w-full relative z-10 bg-dark-bg">
      <div className="max-w-7xl mx-auto px-6 md:px-16">
        <SectionHeading title="About Me" subtitle="Get to know me" />

        <motion.div
          variants={staggerContainer()}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          className="flex flex-col lg:flex-row gap-12 items-center"
        >
          {/* Image/Visual Side */}
          <motion.div 
            variants={fadeIn('right', 0.3)}
            className="w-full lg:w-1/2 flex justify-center"
          >
            <div className="relative w-[300px] h-[300px] md:w-[400px] md:h-[400px]">
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-tr from-teal-400 to-emerald-600 blur-md md:blur-xl opacity-30 md:opacity-50 animate-pulse"></div>
              <div className="absolute inset-2 glass-card rounded-2xl flex items-center justify-center p-8 text-center border-t border-l border-white/20">
                <h3 className="text-3xl font-bold text-white leading-relaxed">
                  Building <br/>
                  <span className="text-gradient">Digital</span> <br/>
                  Experiences
                </h3>
              </div>
            </div>
          </motion.div>

          {/* Content Side */}
          <motion.div 
            variants={fadeIn('left', 0.5)}
            className="w-full lg:w-1/2 flex flex-col justify-center"
          >
            <p className="text-gray-300 text-lg leading-relaxed mb-8">
              {PERSONAL_INFO.summary}
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6" ref={ref}>
              {STATS.map((stat, index) => (
                <motion.div
                  key={stat.id}
                  variants={fadeIn('up', 0.6 + index * 0.1)}
                  className="glass-card p-6 flex flex-col items-center justify-center text-center transform transition-transform hover:-translate-y-2 hover:shadow-[0_0_20px_rgba(20,184,166,0.3)]"
                >
                  <h4 className="text-4xl font-bold text-primary mb-2">
                    {inView ? (
                      <CountUp start={0} end={stat.value} duration={2.5} suffix="+" />
                    ) : (
                      "0+"
                    )}
                  </h4>
                  <p className="text-gray-400 text-sm font-medium uppercase tracking-wider">
                    {stat.label}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
