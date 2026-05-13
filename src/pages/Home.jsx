import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import About from '../components/About';
import Skills from '../components/Skills';
import Experience from '../components/Experience';
import Projects from '../components/Projects';
import Services from '../components/Services';
import Testimonials from '../components/Testimonials';
import Contact from '../components/Contact';
import Footer from '../components/Footer';
import RotatingArrowButton from "../components/RotatingArrowButton"

const Home = () => {
  return (
    <div className="bg-dark-bg min-h-screen">
      <Navbar />
      <Hero />
      <RotatingArrowButton/>
      <Skills />
      <Experience />
      <Projects />
      <Services />
      {/* <Testimonials /> */}
      <Contact />
      <Footer />
    </div>
  );
};

export default Home;
