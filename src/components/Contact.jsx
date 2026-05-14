import { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import emailjs from '@emailjs/browser';
import { PERSONAL_INFO } from '../data/constants';
import { fadeIn, staggerContainer } from '../animations/variants';
import SectionHeading from './SectionHeading';
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt, FaPaperPlane } from 'react-icons/fa';

const ContactInfoCard = ({ icon: Icon, title, content, delay }) => (
  <motion.div
    variants={fadeIn('right', delay)}
    className="flex items-center gap-6 p-6 glass-card rounded-2xl hover:border-primary/50 transition-colors group"
  >
    <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all duration-300">
      <Icon size={24} />
    </div>
    <div>
      <h4 className="text-white font-semibold text-lg">{title}</h4>
      <p className="text-gray-400">{content}</p>
    </div>
  </motion.div>
);

const Contact = () => {
  const formRef = useRef();
  const [form, setForm] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState({ type: '', message: '' });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus({ type: '', message: '' });

    // Note: You need to replace these with your actual EmailJS IDs
    // Service ID, Template ID, Public Key
    emailjs.send(
      'service_2hglase', 
      'template_4izghsq',
      {
        from_name: form.name,
        to_name: PERSONAL_INFO.name,
        from_email: form.email,
        to_email: PERSONAL_INFO.email,
        message: form.message,
      },
      'swHz5Su7UFydGr_M2'
    )
    .then(() => {
      setLoading(false);
      setStatus({ type: 'success', message: 'Thank you. I will get back to you as soon as possible.' });
      setForm({
        name: '',
        email: '',
        message: '',
      });
      setTimeout(() => setStatus({ type: '', message: '' }), 5000);
    })
    .catch((error) => {
      setLoading(false);
      console.log(error);
      setStatus({ type: 'error', message: 'Something went wrong. Please try again.' });
    });
  };

  return (
    <section id="contact" className="py-20 w-full relative z-10 bg-dark-bg">
      <div className="max-w-7xl mx-auto px-6 md:px-16">
        <SectionHeading title="Get In Touch" subtitle="Contact Me" />

        <motion.div
          variants={staggerContainer()}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.1 }}
          className="flex flex-col lg:flex-row gap-12 mt-12"
        >
          {/* Contact Information */}
          <div className="w-full lg:w-5/12 flex flex-col gap-6">
            <h3 className="text-3xl font-bold text-white mb-2">Let's connect</h3>
            <p className="text-gray-400 mb-6">
              I'm currently available for freelance work and full-time opportunities. 
              If you have a project that you want to get started, think you need my help with something, 
              then get in touch.
            </p>
            
            <div className="flex flex-col gap-4">
              <ContactInfoCard icon={FaPhoneAlt} title="Phone" content={PERSONAL_INFO.phone} delay={0.2} />
              <ContactInfoCard icon={FaEnvelope} title="Email" content={PERSONAL_INFO.email} delay={0.3} />
              <ContactInfoCard icon={FaMapMarkerAlt} title="Location" content={PERSONAL_INFO.location} delay={0.4} />
            </div>
          </div>

          {/* Contact Form */}
          <motion.div 
            variants={fadeIn('left', 0.5)}
            className="w-full lg:w-7/12"
          >
            <div className="glass-card p-8 md:p-10 rounded-3xl relative overflow-hidden">
              {/* Decorative elements */}
              <div className="hidden md:block absolute top-0 right-0 w-32 h-32 bg-primary/20 rounded-full blur-3xl transform translate-x-1/2 -translate-y-1/2"></div>
              
              <h3 className="text-2xl font-bold text-white mb-8 relative z-10">Send me a message</h3>
              
              <form ref={formRef} onSubmit={handleSubmit} className="flex flex-col gap-6 relative z-10">
                <div className="flex flex-col md:flex-row gap-6">
                  <div className="flex flex-col w-full">
                    <label className="text-white text-sm font-medium mb-2">Your Name</label>
                    <input
                      type="text"
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      placeholder="John Doe"
                      required
                      className="bg-[#0b0c10]/50 border border-white/10 py-3 px-4 text-white rounded-lg outline-none focus:border-primary transition-colors"
                    />
                  </div>
                  <div className="flex flex-col w-full">
                    <label className="text-white text-sm font-medium mb-2">Your Email</label>
                    <input
                      type="email"
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder="john@example.com"
                      required
                      className="bg-[#0b0c10]/50 border border-white/10 py-3 px-4 text-white rounded-lg outline-none focus:border-primary transition-colors"
                    />
                  </div>
                </div>
                
                <div className="flex flex-col">
                  <label className="text-white text-sm font-medium mb-2">Your Message</label>
                  <textarea
                    rows={6}
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Tell me about your project..."
                    required
                    className="bg-[#0b0c10]/50 border border-white/10 py-3 px-4 text-white rounded-lg outline-none focus:border-primary transition-colors resize-none"
                  />
                </div>

                {status.message && (
                  <p className={`text-sm ${status.type === 'success' ? 'text-green-400' : 'text-red-400'}`}>
                    {status.message}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={loading}
                  className="bg-primary hover:bg-primary-dark text-white font-bold py-3 px-8 rounded-full outline-none w-max flex items-center gap-2 transition-all duration-300 neon-shadow disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {loading ? 'Sending...' : 'Send Message'}
                  {!loading && <FaPaperPlane />}
                </button>
              </form>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
