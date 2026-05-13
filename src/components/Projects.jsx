import { motion } from 'framer-motion';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Navigation, Autoplay } from 'swiper/modules';
import { Tilt } from 'react-tilt';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';

import { PROJECTS } from '../data/constants';
import { fadeIn } from '../animations/variants';
import SectionHeading from './SectionHeading';
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';

const ProjectCard = ({ project }) => {
  return (
    <Tilt
      options={{
        max: 15,
        scale: 1.02,
        speed: 400,
        glare: true,
        "max-glare": 0.2,
      }}
      className="w-full h-full"
    >
      <div className="glass-card rounded-2xl p-5 h-full flex flex-col transition-all duration-300 hover:shadow-[0_0_25px_rgba(20,184,166,0.2)] border border-white/5">
        <div className="relative w-full h-[230px] rounded-xl overflow-hidden mb-5 group">
          <img
            src={project.image}
            alt={project.title}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4 backdrop-blur-sm">
            {/* <a
              href={project.github}
              target="_blank"
              rel="noreferrer"
              className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center hover:bg-primary transition-colors text-white"
            >
              <FaGithub size={22} />
            </a> */}
            <a
              href={project.live}
              target="_blank"
              rel="noreferrer"
              className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center hover:bg-primary transition-colors text-white"
            >
              <FaExternalLinkAlt size={20} />
            </a>
          </div>
        </div>

        <div className="flex-1 flex flex-col">
          <h3 className="text-2xl font-bold text-white mb-3">{project.title}</h3>
          <p className="text-gray-400 text-sm mb-4 flex-1 line-clamp-3">
            {project.description}
          </p>
          <div className="flex flex-wrap gap-2 mt-auto">
            {project.tech.map((tag, i) => (
              <span
                key={i}
                className="text-xs font-medium px-3 py-1 rounded-full bg-primary/10 text-primary border border-primary/20"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </Tilt>
  );
};

const Projects = () => {
  return (
    <section id="projects" className="py-20 w-full relative z-10 bg-[#0b0c10]">
      <div className="max-w-7xl mx-auto px-6 md:px-16">
        <SectionHeading title="My Work" subtitle="Featured Projects" />

        <motion.div
          variants={fadeIn('up', 0.3)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.1 }}
          className="w-full mt-12"
        >
          <Swiper
            modules={[Pagination, Navigation, Autoplay]}
            spaceBetween={30}
            slidesPerView={1}
            pagination={{ clickable: true, dynamicBullets: true }}
            autoplay={{ delay: 3500, disableOnInteraction: false }}
            breakpoints={{
              640: {
                slidesPerView: 1,
              },
              768: {
                slidesPerView: 2,
              },
              1024: {
                slidesPerView: 3,
              },
            }}
            className="pb-16 px-4"
          >
            {PROJECTS.map((project) => (
              <SwiperSlide key={project.id} className="h-auto">
                <ProjectCard project={project} />
              </SwiperSlide>
            ))}
          </Swiper>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;
