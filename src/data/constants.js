import { FaHtml5, FaCss3Alt, FaReact, FaGithub, FaBootstrap, FaCode, FaLaptopCode, FaMobileAlt, FaServer } from "react-icons/fa";
import { SiJavascript, SiTailwindcss, SiRedux } from "react-icons/si";
import gulfoasis  from "../assets/image/gulf_oasis.png"
import carental from "../assets/image/car_rental.png"
import emart from "../assets/image/elemart.png"
import health_1 from "../assets/image/mycare.png"
import mbill from "../assets/image/mbill.png"

export const PERSONAL_INFO = {
  name: "Mirando Lewis",
  roles: [
    "Frontend Developer",
    "React.js Developer",
    "UI Developer",
  ],
  summary: "Frontend Developer with hands-on experience in building responsive and user-friendly web applications using React.js, JavaScript, HTML5, CSS3, and Tailwind CSS. Experienced in API integration, UI optimization, and performance improvements.",
  phone: "+91 8903943685",
  email: "lewismerindo800@gmail.com",
  location: "Marthandam, India",
  socials: {
    github: "https://github.com/mirandolewis1996",
    linkedin: "https://www.linkedin.com/in/lewis-merindo-4124b33b7/",
    twitter: "https://twitter.com/"
  }
};

export const STATS = [
  { id: 1, label: "Years Experience", value: 3 },
  { id: 2, label: "Projects Completed", value: 15 },
  { id: 3, label: "Technologies Known", value: 12 },
];

export const SKILLS = [
  { name: "HTML5", icon: FaHtml5, color: "text-orange-500", level: 90 },
  { name: "CSS3", icon: FaCss3Alt, color: "text-blue-500", level: 85 },
  { name: "JavaScript ES6+", icon: SiJavascript, color: "text-yellow-400", level: 80 },
  { name: "Bootstrap", icon: FaBootstrap, color: "text-purple-500", level: 80 },
  { name: "Tailwind CSS", icon: SiTailwindcss, color: "text-teal-400", level: 90 },
  { name: "React.js", icon: FaReact, color: "text-cyan-400", level: 85 },
  { name: "Redux Toolkit", icon: SiRedux, color: "text-purple-400", level: 75 },
  { name: "REST API Integration", icon: FaServer, color: "text-green-400", level: 80 },
  { name: "Git & GitHub", icon: FaGithub, color: "text-white", level: 85 },
];

export const EXPERIENCE = [
  {
    id: 1,
    company: "Entegation Technology USA",
    role: "React.js Developer",
    duration: "2025",
    description: "Developing scalable React applications, integrating RESTful APIs, and implementing complex UI requirements.",
  },
  {
    id: 2,
    company: "Itrobes Technology",
    role: "UI Developer",
    duration: "2024 - 2025",
    description: "Built responsive and dynamic user interfaces for web applications, collaborating closely with backend teams.",
  },
  {
    id: 3,
    company: "Clovion Tech Solution",
    role: "UI Developer Intern",
    duration: "2023 - 2024",
    description: "Assisted in frontend development tasks, learned industry best practices, and developed UI components.",
  },
  {
    id: 4,
    company: "Mashupstack Institute",
    role: "Frontend Trainee",
    duration: "2022 - 2023",
    description: "Completed intensive training in web technologies including HTML, CSS, JavaScript, and React.",
  },
];

export const PROJECTS = [

  {
    id: 1,
    title: "Car Rental",
    description: "A premium car rental booking platform with date selection and vehicle management.",
    image: carental,
    tech: ["HTML5", "CSS3", "BootStrap","Js"],
    github: "#",
    live: "https://carental.com/"
  },
  {
    id: 2,
    title: "ElevatorMart",
    description: "An e-commerce platform specifically tailored for elevator parts and services.",
    image: emart,
    tech: ["React.js", "Tailwind CSS" ,"Bootstrap" , ],
    github: "#",
    live: "https://elevatormart.com/"
  },
  {
    id: 3,
    title: "Gulf Oasis",
    description: "Corporate website for a rent-a-car service based in the Gulf region.",
    image: gulfoasis,
    tech: ["HTML5", "Tailwind CSS", "JS"],
    github: "#",
    live: "https://www.gulfoasisrac.com/"
  },
  {
    id: 4,
    title: "Televisit Healthcare",
    description: "A telemedicine application allowing patients to consult doctors virtually.",
    image: health_1,
    tech: ["React.js", "REST API"],
    github: "#",
    live: "https://drsitedemo.com/"
  },
  {
    id: 5,
    title: "Medical Billing Platform",
    description: "A robust dashboard for managing medical billing and patient records securely.",
    image: mbill,
    tech: ["React.js", "Tailwind CSS", "REST API"],
    github: "#",
    live: "https://trymedicalbilling.com/"
  }
];

export const SERVICES = [
  {
    id: 1,
    title: "Frontend Development",
    description: "Building fast, interactive, and modern web applications tailored to your needs.",
    icon: FaCode
  },
  {
    id: 2,
    title: "React.js Development",
    description: "Specialized in creating scalable single-page applications using React ecosystem.",
    icon: FaReact
  },
  {
    id: 3,
    title: "Responsive Web Design",
    description: "Ensuring your website looks perfectly stunning on mobile, tablet, and desktop.",
    icon: FaMobileAlt
  },
  {
    id: 4,
    title: "UI/UX Development",
    description: "Translating design prototypes into pixel-perfect, interactive code.",
    icon: FaLaptopCode
  },
  {
    id: 5,
    title: "API Integration",
    description: "Seamlessly connecting front-end applications with third-party and custom backend APIs.",
    icon: FaServer
  }
];

export const TESTIMONIALS = [
  {
    id: 1,
    name: "John Doe",
    role: "CTO at TechCorp",
    content: "Mirando is an exceptional frontend developer. His attention to detail and ability to craft beautiful UIs is unmatched.",
    avatar: "https://i.pravatar.cc/150?img=11"
  },
  {
    id: 2,
    name: "Jane Smith",
    role: "Product Manager",
    content: "Working with Mirando was a breeze. He delivered our project on time with pixel-perfect accuracy and smooth animations.",
    avatar: "https://i.pravatar.cc/150?img=5"
  },
  {
    id: 3,
    name: "Michael Johnson",
    role: "Lead Designer",
    content: "Mirando perfectly brought my designs to life. He truly understands modern web aesthetics and user experience.",
    avatar: "https://i.pravatar.cc/150?img=12"
  }
];
