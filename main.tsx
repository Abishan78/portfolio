import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ArrowUpRight, 
  Github, 
  Instagram, 
  Twitter, 
  Mail, 
  Menu, 
  X, 
  ChevronRight,
  ExternalLink,
  Layers,
  Palette,
  Type,
  Monitor
} from 'lucide-react';

// --- Types ---
interface Project {
  id: number;
  title: string;
  category: string;
  image: string;
  description: string;
}

// --- Mock Data ---
const PROJECTS: Project[] = [
  {
    id: 1,
    title: "NEON VORTEX",
    category: "Branding",
    image: "https://picsum.photos/seed/neon/800/600",
    description: "Visual identity for a futuristic electronic music festival."
  },
  {
    id: 2,
    title: "MINIMALIST MANIFESTO",
    category: "Editorial",
    image: "https://picsum.photos/seed/minimal/800/600",
    description: "A 200-page exploration of Swiss design principles."
  },
  {
    id: 3,
    title: "KINETIC TYPE",
    category: "Motion Graphics",
    image: "https://picsum.photos/seed/type/800/600",
    description: "Experimental typography that reacts to sound frequencies."
  },
  {
    id: 4,
    title: "URBAN ECHO",
    category: "Poster Design",
    image: "https://picsum.photos/seed/urban/800/600",
    description: "Street art inspired posters for a local gallery exhibition."
  },
  {
    id: 5,
    title: "DIGITAL DUST",
    category: "Web Design",
    image: "https://picsum.photos/seed/digital/800/600",
    description: "Immersive e-commerce experience for a luxury streetwear brand."
  },
  {
    id: 6,
    title: "RED LINE",
    category: "Identity",
    image: "https://picsum.photos/seed/red/800/600",
    description: "Corporate rebranding for a global logistics company."
  }
];

const SERVICES = [
  { icon: <Palette className="w-8 h-8" />, title: "BRANDING", desc: "Crafting unique visual identities that stand out." },
  { icon: <Type className="w-8 h-8" />, title: "TYPOGRAPHY", desc: "Custom lettering and editorial layout design." },
  { icon: <Monitor className="w-8 h-8" />, title: "WEB DESIGN", desc: "User-centric interfaces with a bold aesthetic." },
  { icon: <Layers className="w-8 h-8" />, title: "PRINT", desc: "High-quality posters, magazines, and packaging." }
];

// --- Components ---

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-brand-white border-b-2 border-brand-black">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <a href="#" className="font-display text-3xl tracking-tighter hover:text-brand-red transition-colors">
          DESIGN<span className="text-brand-red">THEORY</span>
        </a>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center space-x-8 font-mono text-sm font-bold">
          <a href="#work" className="hover:text-brand-red">01. WORK</a>
          <a href="#about" className="hover:text-brand-red">02. ABOUT</a>
          <a href="#services" className="hover:text-brand-red">03. SERVICES</a>
          <a href="#contact" className="px-4 py-2 bg-brand-black text-brand-white hover:bg-brand-red transition-colors">
            LET'S TALK
          </a>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-20 left-0 w-full bg-brand-white border-b-2 border-brand-black md:hidden p-6 flex flex-col space-y-4 font-display text-4xl"
          >
            <a href="#work" onClick={() => setIsOpen(false)}>WORK</a>
            <a href="#about" onClick={() => setIsOpen(false)}>ABOUT</a>
            <a href="#services" onClick={() => setIsOpen(false)}>SERVICES</a>
            <a href="#contact" onClick={() => setIsOpen(false)} className="text-brand-red">CONTACT</a>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Marquee = () => (
  <div className="marquee-container border-y-2 border-brand-black">
    <div className="marquee-content">
      {[...Array(10)].map((_, i) => (
        <span key={i} className="font-display text-2xl mx-8 tracking-widest">
          CREATIVE DIRECTION • VISUAL IDENTITY • BRAND STRATEGY • MOTION DESIGN • 
        </span>
      ))}
    </div>
  </div>
);

const Hero = () => (
  <section className="pt-32 pb-20 px-6 max-w-7xl mx-auto min-h-[80vh] flex flex-col justify-center">
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
      <div>
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="font-mono text-brand-red font-bold mb-4">BASED IN TOKYO / LONDON</h2>
          <h1 className="font-display text-7xl md:text-9xl leading-[0.85] mb-8 uppercase">
            Visual <br />
            <span className="text-brand-red">Alchemist</span> <br />
            & Designer
          </h1>
          <p className="text-xl max-w-md mb-10 text-brand-black/70">
            Pushing the boundaries of visual communication through bold typography and minimal aesthetics.
          </p>
          <div className="flex space-x-4">
            <a href="#work" className="brutalist-border bg-brand-black text-brand-white px-8 py-4 font-bold flex items-center group">
              VIEW PROJECTS <ArrowUpRight className="ml-2 group-hover:rotate-45 transition-transform" />
            </a>
          </div>
        </motion.div>
      </div>
      <div className="relative">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="relative z-10"
        >
          <div className="brutalist-border overflow-hidden bg-brand-red aspect-[4/5]">
            <img 
              src="https://picsum.photos/seed/designer/800/1000" 
              alt="Designer" 
              className="w-full h-full object-cover grayscale mix-blend-multiply"
              referrerPolicy="no-referrer"
            />
          </div>
          {/* Decorative elements */}
          <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-brand-black -z-10" />
          <div className="absolute -top-6 -left-6 w-32 h-32 border-2 border-brand-red -z-10" />
        </motion.div>
      </div>
    </div>
  </section>
);

const ProjectCard = ({ project }: { project: Project }) => (
  <motion.div 
    whileHover={{ y: -10 }}
    className="group"
  >
    <div className="brutalist-border bg-brand-white overflow-hidden mb-4 relative">
      <img 
        src={project.image} 
        alt={project.title} 
        className="w-full aspect-square object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
        referrerPolicy="no-referrer"
      />
      <div className="absolute inset-0 bg-brand-red/0 group-hover:bg-brand-red/20 transition-colors duration-300" />
      <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
        <div className="bg-brand-black text-brand-white p-2">
          <ArrowUpRight />
        </div>
      </div>
    </div>
    <div className="flex justify-between items-start">
      <div>
        <h3 className="font-display text-2xl uppercase">{project.title}</h3>
        <p className="font-mono text-xs text-brand-red font-bold">{project.category}</p>
      </div>
      <span className="font-mono text-sm opacity-30">0{project.id}</span>
    </div>
  </motion.div>
);

const Work = () => (
  <section id="work" className="py-20 px-6 max-w-7xl mx-auto">
    <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
      <h2 className="font-display text-6xl md:text-8xl uppercase leading-none">
        Selected <br /> <span className="text-brand-red">Works</span>
      </h2>
      <p className="max-w-xs font-mono text-sm text-brand-black/60">
        A collection of projects ranging from brand identities to experimental digital experiences.
      </p>
    </div>
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
      {PROJECTS.map((project) => (
        <div key={project.id}>
          <ProjectCard project={project} />
        </div>
      ))}
    </div>
  </section>
);

const Services = () => (
  <section id="services" className="py-20 bg-brand-black text-brand-white">
    <div className="max-w-7xl mx-auto px-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
        <div>
          <h2 className="font-display text-6xl md:text-8xl uppercase mb-8">
            What I <br /> <span className="text-brand-red">Do</span>
          </h2>
          <p className="text-xl text-brand-white/60 mb-12">
            I help brands find their voice through strategic design and visual storytelling. My approach is rooted in simplicity and impact.
          </p>
          <div className="space-y-6">
            <div className="flex items-center space-x-4 border-b border-brand-white/20 pb-4">
              <span className="font-display text-4xl text-brand-red">99%</span>
              <span className="font-mono text-sm">CLIENT SATISFACTION</span>
            </div>
            <div className="flex items-center space-x-4 border-b border-brand-white/20 pb-4">
              <span className="font-display text-4xl text-brand-red">10+</span>
              <span className="font-mono text-sm">YEARS EXPERIENCE</span>
            </div>
            <div className="flex items-center space-x-4 border-b border-brand-white/20 pb-4">
              <span className="font-display text-4xl text-brand-red">50+</span>
              <span className="font-mono text-sm">PROJECTS COMPLETED</span>
            </div>
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
          {SERVICES.map((service, i) => (
            <div key={i} className="p-8 border-2 border-brand-white/10 hover:border-brand-red transition-colors group">
              <div className="text-brand-red mb-6 group-hover:scale-110 transition-transform origin-left">
                {service.icon}
              </div>
              <h3 className="font-display text-2xl mb-4">{service.title}</h3>
              <p className="text-brand-white/50 text-sm leading-relaxed">
                {service.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  </section>
);

const Contact = () => (
  <section id="contact" className="py-20 px-6 max-w-7xl mx-auto text-center">
    <div className="brutalist-border bg-brand-red p-12 md:p-24 text-brand-white">
      <h2 className="font-display text-5xl md:text-8xl uppercase mb-8">
        Have a project <br /> in mind?
      </h2>
      <p className="text-xl mb-12 max-w-2xl mx-auto opacity-90">
        I'm always open to new collaborations and exciting challenges. Let's create something extraordinary together.
      </p>
      <a 
        href="mailto:hello@designtheory.com" 
        className="inline-flex items-center bg-brand-black text-brand-white px-12 py-6 font-display text-2xl hover:bg-brand-white hover:text-brand-black transition-all brutalist-border"
      >
        SAY HELLO <Mail className="ml-4" />
      </a>
    </div>
  </section>
);

const Footer = () => (
  <footer className="py-12 px-6 border-t-2 border-brand-black">
    <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
      <div className="font-display text-2xl">
        DESIGN<span className="text-brand-red">THEORY</span>
      </div>
      
      <div className="flex space-x-6">
        <a href="#" className="hover:text-brand-red transition-colors"><Twitter /></a>
        <a href="#" className="hover:text-brand-red transition-colors"><Instagram /></a>
        <a href="#" className="hover:text-brand-red transition-colors"><Github /></a>
      </div>

      <div className="font-mono text-xs opacity-50">
        © 2026 DESIGN THEORY. ALL RIGHTS RESERVED.
      </div>
    </div>
  </footer>
);

export default function App() {
  return (
    <div className="min-h-screen bg-brand-white selection:bg-brand-red selection:text-brand-white">
      <Navbar />
      <main>
        <Hero />
        <Marquee />
        <Work />
        <Services />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
