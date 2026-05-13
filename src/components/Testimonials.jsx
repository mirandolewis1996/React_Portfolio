import { motion } from 'framer-motion';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';

import { TESTIMONIALS } from '../data/constants';
import { fadeIn } from '../animations/variants';
import SectionHeading from './SectionHeading';
import { FaQuoteLeft } from 'react-icons/fa';

const Testimonials = () => {
  return (
    <section id="testimonials" className="py-20 w-full relative z-10 bg-[#0b0c10]">
      <div className="max-w-7xl mx-auto px-6 md:px-16">
        <SectionHeading title="Testimonials" subtitle="What People Say" />

        <motion.div
          variants={fadeIn('up', 0.2)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.1 }}
          className="max-w-4xl mx-auto mt-12"
        >
          <Swiper
            modules={[Pagination, Autoplay]}
            spaceBetween={30}
            slidesPerView={1}
            pagination={{ clickable: true }}
            autoplay={{ delay: 4000, disableOnInteraction: false }}
            className="pb-16"
          >
            {TESTIMONIALS.map((testimonial) => (
              <SwiperSlide key={testimonial.id}>
                <div className="glass-card p-8 md:p-12 text-center rounded-3xl border border-white/10 relative mx-4 mt-8">
                  {/* Avatar overlapping border */}
                  <div className="absolute -top-10 left-1/2 -translate-x-1/2 w-20 h-20 rounded-full overflow-hidden border-4 border-dark-bg">
                    <img 
                      src={testimonial.avatar} 
                      alt={testimonial.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  
                  <FaQuoteLeft className="text-4xl text-primary/30 mx-auto mt-6 mb-4" />
                  
                  <p className="text-gray-300 text-lg md:text-xl italic mb-8 leading-relaxed">
                    "{testimonial.content}"
                  </p>
                  
                  <div>
                    <h4 className="text-white font-bold text-xl">{testimonial.name}</h4>
                    <p className="text-primary text-sm font-medium mt-1">{testimonial.role}</p>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </motion.div>
      </div>
    </section>
  );
};

export default Testimonials;
