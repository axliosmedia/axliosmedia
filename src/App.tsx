import React, { useState, useEffect, useRef, useMemo } from 'react';
import { motion, useScroll, useTransform, useInView, AnimatePresence, useSpring } from 'motion/react';
import { 
  ArrowRight, 
  Menu, 
  X, 
  Globe, 
  Zap, 
  Smartphone, 
  Code, 
  Layout, 
  RefreshCw, 
  MessageCircle, 
  Mail, 
  Instagram, 
  Linkedin,
  Twitter,
  ArrowDown
} from 'lucide-react';

// --- Components ---

const WhatsAppIcon = ({ size = 24 }: { size?: number }) => (
  <svg 
    width={size} 
    height={size} 
    viewBox="0 0 24 24" 
    fill="currentColor" 
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
  </svg>
);

const Noise = () => <div className="noise-overlay" />;

const CursorGlow = () => {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div 
      className="fixed pointer-events-none z-0 w-[600px] h-[600px] rounded-full blur-[120px] opacity-20 transition-transform duration-300 ease-out"
      style={{
        background: 'radial-gradient(circle, #00F5FF 0%, #7B2FFF 50%, transparent 100%)',
        transform: `translate(${mousePos.x - 300}px, ${mousePos.y - 300}px)`,
      }}
    />
  );
};

const MagneticButton = ({ children, className = "", variant = "primary" }: { children: React.ReactNode, className?: string, variant?: "primary" | "outline" | "ghost" }) => {
  const ref = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const handleMouse = (e: React.MouseEvent) => {
    if (!ref.current) return;
    const { clientX, clientY } = e;
    const { left, top, width, height } = ref.current.getBoundingClientRect();
    const x = clientX - (left + width / 2);
    const y = clientY - (top + height / 2);
    setPosition({ x: x * 0.3, y: y * 0.3 });
  };

  const reset = () => setPosition({ x: 0, y: 0 });

  const variants = {
    primary: "bg-neon-cyan text-matte-black font-bold hover:shadow-[0_0_20px_rgba(0,245,255,0.5)]",
    outline: "border border-neon-cyan text-neon-cyan hover:bg-neon-cyan hover:text-matte-black",
    ghost: "text-white/60 hover:text-white"
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouse}
      onMouseLeave={reset}
      animate={{ x: position.x, y: position.y }}
      transition={{ type: "spring", stiffness: 150, damping: 15, mass: 0.1 }}
      className={`relative inline-flex items-center justify-center gap-2 cursor-pointer px-8 py-3 rounded-full transition-all duration-300 font-heading tracking-tight ${variants[variant]} ${className}`}
    >
      {children}
    </motion.div>
  );
};

const Counter = ({ value, suffix = "" }: { value: number, suffix?: string }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const springValue = useSpring(0, { stiffness: 50, damping: 30 });
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    if (isInView) {
      springValue.set(value);
    }
  }, [isInView, value, springValue]);

  useEffect(() => {
    return springValue.on("change", (latest) => {
      setDisplayValue(Math.floor(latest));
    });
  }, [springValue]);

  return <span ref={ref}>{displayValue}{suffix}</span>;
};

const Marquee = () => {
  return (
    <div className="py-4 lg:py-12 bg-matte-black border-y border-white/5 overflow-hidden whitespace-nowrap relative z-10">
      <motion.div 
        initial={{ x: 0 }}
        animate={{ x: "-50%" }}
        transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
        className="inline-block"
      >
        <span className="text-2xl md:text-6xl font-display text-neon-cyan/20 uppercase tracking-widest mx-4">
          WEB DESIGN · DEVELOPMENT · UI/UX · AXLIOS MEDIA · WEBSITES THAT WIN · WEB DESIGN · DEVELOPMENT · UI/UX · AXLIOS MEDIA · WEBSITES THAT WIN · 
        </span>
        <span className="text-2xl md:text-6xl font-display text-neon-cyan/20 uppercase tracking-widest mx-4">
          WEB DESIGN · DEVELOPMENT · UI/UX · AXLIOS MEDIA · WEBSITES THAT WIN · WEB DESIGN · DEVELOPMENT · UI/UX · AXLIOS MEDIA · WEBSITES THAT WIN · 
        </span>
      </motion.div>
    </div>
  );
};

const ServiceCard = ({ number, title, description, tags }: { number: string, title: string, description: string, tags?: string[] }) => {
  return (
    <motion.div 
      whileHover={{ y: -10 }}
      className="group p-8 bg-surface border border-white/5 rounded-3xl relative overflow-hidden"
    >
      <div className="absolute top-0 left-0 w-1 h-0 bg-neon-cyan group-hover:h-full transition-all duration-500" />
      <span className="font-mono text-neon-cyan text-sm mb-4 block">{number}</span>
      <h3 className="text-3xl font-heading font-bold mb-4">{title}</h3>
      <p className="text-white/60 mb-6 leading-relaxed">{description}</p>
      <div className="flex flex-wrap gap-2">
        {tags?.map(tag => (
          <span key={tag} className="px-3 py-1 bg-white/5 rounded-full text-[10px] font-mono uppercase tracking-wider text-white/40 group-hover:text-neon-cyan transition-colors">
            {tag}
          </span>
        ))}
      </div>
    </motion.div>
  );
};

const BentoBox = ({ children, className = "", delay = 0 }: { children: React.ReactNode, className?: string, delay?: number }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay }}
      className={`bg-surface border border-white/5 rounded-[2rem] p-8 hover:border-neon-cyan/30 transition-all duration-500 group relative overflow-hidden ${className}`}
    >
      <div className="absolute inset-0 bg-gradient-to-br from-neon-cyan/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      {children}
    </motion.div>
  );
};

const ProjectCard = ({ title, category, location }: { title: string, category: string, location: string }) => {
  return (
    <motion.div 
      whileHover={{ scale: 1.02 }}
      className="group cursor-pointer"
    >
      <div className="aspect-[16/10] bg-gradient-to-br from-surface to-[#1a1a25] rounded-3xl mb-6 relative overflow-hidden border border-white/5">
        <div className="absolute inset-0 bg-neon-cyan/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        <div className="absolute bottom-6 left-6 flex items-center gap-2 text-neon-cyan opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-500">
          <span className="font-heading font-bold">View Project</span>
          <ArrowRight size={18} />
        </div>
      </div>
      <div className="flex justify-between items-end">
        <div>
          <span className="font-mono text-[10px] uppercase tracking-widest text-white/40 mb-1 block">{category} · {location}</span>
          <h4 className="text-2xl font-heading font-bold">{title}</h4>
        </div>
      </div>
    </motion.div>
  );
};

const LogoGraphic = () => {
  return (
    <div className="relative w-full h-full min-h-[300px] md:min-h-[450px] flex items-center justify-center">
      {/* Background Glow */}
      <div className="absolute inset-0 bg-gradient-to-tr from-neon-cyan/10 via-transparent to-purple-500/5 blur-[120px] rounded-full" />
      
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
        className="relative z-10 w-full max-w-[450px]"
      >
        <svg
          viewBox="0 0 500 400"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-auto drop-shadow-[0_0_40px_rgba(0,245,255,0.2)]"
        >
          {/* Symmetric Logo Structure */}
          
          {/* Left Sweeping Arc */}
          <motion.path
            d="M150 150 C100 150 60 200 60 300 L110 330 C110 250 130 200 180 180"
            stroke="url(#logo-grad-darker)"
            strokeWidth="25"
            strokeLinecap="butt"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 2, ease: "easeInOut" }}
          />
          <motion.path
            d="M150 150 C100 150 60 200 60 300 L110 330 C110 250 130 200 180 180"
            stroke="#00F5FF"
            strokeWidth="2"
            strokeDasharray="10 20"
            animate={{ strokeDashoffset: [0, -100] }}
            transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
          />

          {/* Right Sweeping Arc (Mirrored) */}
          <motion.path
            d="M350 150 C400 150 440 200 440 300 L390 330 C390 250 370 200 320 180"
            stroke="url(#logo-grad-darker)"
            strokeWidth="25"
            strokeLinecap="butt"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 2, ease: "easeInOut" }}
          />
          <motion.path
            d="M350 150 C400 150 440 200 440 300 L390 330 C390 250 370 200 320 180"
            stroke="#00F5FF"
            strokeWidth="2"
            strokeDasharray="10 20"
            animate={{ strokeDashoffset: [0, 100] }}
            transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
          />

          {/* Central Peak Structure */}
          <motion.path
            d="M250 50 L100 330 L160 330 L250 140 L340 330 L400 330 L250 50Z"
            fill="url(#logo-grad-main)"
            initial={{ opacity: 0 }}
            animate={{ opacity: [0.8, 1, 0.8] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          />

          {/* Symmetrical Parallel Bars (Left) */}
          <motion.path
            d="M160 220 L90 330"
            stroke="#00F5FF"
            strokeWidth="20"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: [0.4, 0.8, 0.4] }}
            transition={{ 
              pathLength: { duration: 1.2, delay: 1.5 },
              opacity: { duration: 3, repeat: Infinity, ease: "easeInOut" }
            }}
          />
          <motion.path
            d="M100 220 L30 330"
            stroke="#00F5FF"
            strokeWidth="20"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: [0.2, 0.4, 0.2] }}
            transition={{ 
              pathLength: { duration: 1.2, delay: 1.7 },
              opacity: { duration: 3, repeat: Infinity, ease: "easeInOut", delay: 0.5 }
            }}
          />

          {/* Symmetrical Parallel Bars (Right) */}
          <motion.path
            d="M340 220 L410 330"
            stroke="#00F5FF"
            strokeWidth="20"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: [0.4, 0.8, 0.4] }}
            transition={{ 
              pathLength: { duration: 1.2, delay: 1.5 },
              opacity: { duration: 3, repeat: Infinity, ease: "easeInOut" }
            }}
          />
          <motion.path
            d="M400 220 L470 330"
            stroke="#00F5FF"
            strokeWidth="20"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: [0.2, 0.4, 0.2] }}
            transition={{ 
              pathLength: { duration: 1.2, delay: 1.7 },
              opacity: { duration: 3, repeat: Infinity, ease: "easeInOut", delay: 0.5 }
            }}
          />

          <defs>
            <linearGradient id="logo-grad-main" x1="250" y1="50" x2="250" y2="330" gradientUnits="userSpaceOnUse">
              <stop stopColor="#00F5FF" />
              <stop offset="1" stopColor="#004C99" />
            </linearGradient>
            <linearGradient id="logo-grad-darker" x1="250" y1="50" x2="250" y2="330" gradientUnits="userSpaceOnUse">
              <stop stopColor="#003366" />
              <stop offset="1" stopColor="#001A33" />
            </linearGradient>
          </defs>
        </svg>

        {/* Continuous Glow Pulse */}
        <motion.div
          animate={{
            opacity: [0.3, 0.6, 0.3],
            scale: [1, 1.1, 1],
          }}
          transition={{
            duration: 5,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute inset-0 bg-neon-cyan/10 blur-[100px] rounded-full pointer-events-none"
        />
      </motion.div>

      {/* Ambient Data Particles (Continuous) */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(15)].map((_, i) => (
          <motion.div
            key={i}
            animate={{
              y: [0, -60, 0],
              x: [0, 30, 0],
              opacity: [0, 0.6, 0],
              scale: [0.5, 1.2, 0.5]
            }}
            transition={{
              duration: 3 + Math.random() * 5,
              repeat: Infinity,
              delay: Math.random() * 5,
              ease: "easeInOut"
            }}
            className="absolute w-1 h-1 bg-neon-cyan/60 rounded-full"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              boxShadow: '0 0 8px #00F5FF'
            }}
          />
        ))}
      </div>
    </div>
  );
};

// --- Main App ---

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#' },
    { name: 'Work', href: '#work' },
    { name: 'Services', href: '#services' },
    { name: 'About', href: '#about' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <div className="relative selection:bg-neon-cyan selection:text-matte-black">
      <Noise />
      <CursorGlow />

      {/* Navigation */}
      <nav className={`fixed top-0 left-0 w-full z-[100] transition-all duration-500 ${scrolled ? 'glass-nav py-4' : 'py-8'}`}>
        <div className="container mx-auto px-6 flex justify-between items-center">
          <div className="flex flex-col">
            <span className="font-display text-3xl tracking-tighter leading-none">AXLIOS</span>
            <span className="font-mono text-[10px] tracking-[0.3em] text-neon-cyan ml-0.5">MEDIA</span>
          </div>

          <div className="hidden md:flex items-center gap-12">
            {navLinks.map(link => (
              <a 
                key={link.name} 
                href={link.href} 
                className="font-heading text-sm tracking-widest uppercase text-white/60 hover:text-neon-cyan transition-colors"
              >
                {link.name}
              </a>
            ))}
            <a href="#contact">
              <MagneticButton variant="outline" className="!px-6 !py-2.5 text-xs">
                Start a Project →
              </MagneticButton>
            </a>
          </div>

          <button 
            className="md:hidden text-white p-2 relative z-[201]"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={32} /> : <Menu size={32} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <>
            {/* Backdrop */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMenuOpen(false)}
              className="fixed inset-0 z-[199] bg-black/60 backdrop-blur-sm md:hidden"
            />
            
            {/* Menu Drawer */}
            <motion.div 
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 30, stiffness: 300 }}
              className="fixed top-0 right-0 h-full w-[80%] max-w-[320px] z-[200] bg-matte-black border-l border-white/10 flex flex-col p-8 md:hidden"
            >
              <div className="flex flex-col gap-6 mt-20">
                {navLinks.map((link, i) => (
                  <motion.a
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 + i * 0.05 }}
                    key={link.name}
                    href={link.href}
                    onClick={() => setIsMenuOpen(false)}
                    className="text-3xl font-display uppercase tracking-tighter hover:text-neon-cyan transition-colors"
                  >
                    {link.name}
                  </motion.a>
                ))}
              </div>
              <div className="mt-auto pb-8">
                <a href="#contact" onClick={() => setIsMenuOpen(false)}>
                  <MagneticButton className="w-full text-center py-4 text-lg">
                    Start a Project →
                  </MagneticButton>
                </a>
                <div className="mt-8 pt-8 border-t border-white/5 flex gap-4">
                  <a href="#" className="text-white/40 hover:text-neon-cyan transition-colors"><Instagram size={20} /></a>
                  <a href="#" className="text-white/40 hover:text-neon-cyan transition-colors"><Twitter size={20} /></a>
                  <a href="#" className="text-white/40 hover:text-neon-cyan transition-colors"><Linkedin size={20} /></a>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Hero Section */}
      <section className="relative min-h-screen flex flex-col justify-center pt-36 lg:pt-22 pb-0 lg:pb-12 overflow-hidden">
        <div className="container mx-auto px-6 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-[1.3fr_0.7fr] gap-8 items-center">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1 }}
              className="min-h-[70vh] lg:min-h-0 flex flex-col justify-center"
            >
              <h1 className="text-[20vw] md:text-[12vw] lg:text-[8vw] xl:text-[9vw] font-display leading-[0.8] uppercase mb-6 lg:mb-0 tracking-tighter">
                <motion.span 
                  initial={{ y: 100, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.2, duration: 0.8 }}
                  className="block"
                >
                  WE BUILD
                </motion.span>
                <motion.span 
                  initial={{ y: 100, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.4, duration: 0.8 }}
                  className="block"
                >
                  WEBSITES
                </motion.span>
                <motion.span 
                  initial={{ y: 100, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.6, duration: 0.8 }}
                  className="block text-neon-cyan text-glow"
                >
                  THAT WIN.
                </motion.span>
              </h1>

              <motion.p 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1, duration: 0.8 }}
                className="text-lg md:text-xl text-white/60 max-w-2xl mb-6 lg:mb-1 leading-relaxed"
              >
                Axlios Media crafts high-performance, jaw-dropping websites for businesses that refuse to be invisible.
              </motion.p>

              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.2, duration: 0.8 }}
                className="flex flex-wrap gap-4 items-center"
              >
                <a href="#contact">
                  <MagneticButton className="text-lg">
                    Start a Project →
                  </MagneticButton>
                </a>
                <a href="#work">
                  <MagneticButton variant="outline" className="flex items-center gap-2 group">
                    See Our Work <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                  </MagneticButton>
                </a>
              </motion.div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.8, duration: 1.2 }}
              className="w-full max-w-sm mx-auto lg:max-w-full mt-12 lg:mt-0"
            >
              <LogoGraphic />
            </motion.div>
          </div>
        </div>
      </section>

      <Marquee />

      {/* Services Section */}
      <section id="services" className="py-16 lg:py-32 relative">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 lg:mb-20 gap-8">
            <div className="max-w-2xl">
              <span className="font-mono text-neon-cyan text-sm tracking-widest uppercase mb-4 block">Our Expertise</span>
              <h2 className="text-6xl md:text-8xl font-display uppercase leading-none">What We Do</h2>
              <p className="text-xl text-white/60 mt-6">One craft. Done exceptionally well.</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <ServiceCard 
              number="01"
              title="Web Design"
              description="Pixel-perfect, mobile-first designs that make visitors stop scrolling and start engaging."
              tags={['UI/UX', 'Figma', 'Prototyping']}
            />
            <ServiceCard 
              number="02"
              title="Web Development"
              description="Fast, clean, production-ready code. No bloat. No excuses. Optimized for speed and SEO."
              tags={['React', 'Next.js', 'Tailwind']}
            />
            <ServiceCard 
              number="03"
              title="Landing Pages"
              description="High-converting single pages built to turn visitors into customers. Perfect for ads and launches."
              tags={['Conversion', 'Copywriting', 'A/B Testing']}
            />
            <ServiceCard 
              number="04"
              title="Business Websites"
              description="Complete multi-page websites for clinics, restaurants, shops, and SMEs."
              tags={['CMS', 'Multi-page', 'Scalable']}
            />
            <ServiceCard 
              number="05"
              title="Website Redesigns"
              description="We take your outdated website and make it something you're genuinely proud to share."
              tags={['Modernization', 'Audit', 'Refresh']}
            />
            <div className="p-8 border border-dashed border-white/10 rounded-3xl flex flex-col justify-center items-center text-center group hover:border-neon-cyan/30 transition-colors">
              <Zap size={48} className="text-neon-cyan mb-6 group-hover:scale-110 transition-transform" />
              <h3 className="text-2xl font-heading font-bold mb-2">Need something else?</h3>
              <p className="text-white/40 mb-6">We love unique challenges. Let's talk.</p>
              <a href="#contact" className="text-neon-cyan font-mono text-sm uppercase tracking-widest hover:underline">Get in touch →</a>
            </div>
          </div>
        </div>
      </section>

      {/* Why Axlios / Bento Stats */}
      <section id="about" className="py-32 bg-[#0a0a0f]">
        <div className="container mx-auto px-6">
          <div className="max-w-3xl mb-20">
            <h2 className="text-6xl md:text-8xl font-display uppercase leading-none mb-8">Why Axlios?</h2>
            <p className="text-xl text-white/60 leading-relaxed">
              We're Axlios Media — a web design studio that believes businesses deserve world-class websites. 
              We don't do bloated agencies, account managers, and 3-month timelines. You get fast, direct, and genuinely great work.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <BentoBox className="md:col-span-2 md:row-span-2 flex flex-col justify-between">
              <div>
                <Globe className="text-neon-cyan mb-8" size={40} />
                <h3 className="text-4xl font-heading font-bold mb-4">20+ Websites Delivered</h3>
                <p className="text-white/60">From local cafes to specialized clinics, we've helped businesses go digital.</p>
              </div>
              <div className="mt-12 text-8xl font-display text-neon-cyan/10 absolute -bottom-4 -right-4">20+</div>
            </BentoBox>

            <BentoBox className="md:col-span-2">
              <div className="flex items-center gap-6">
                <div className="w-16 h-16 rounded-2xl bg-neon-cyan/10 flex items-center justify-center text-neon-cyan">
                  <Zap size={32} />
                </div>
                <div>
                  <h3 className="text-2xl font-heading font-bold">48hr Turnaround</h3>
                  <p className="text-white/60">Initial demos delivered in record time.</p>
                </div>
              </div>
            </BentoBox>

            <BentoBox className="md:col-span-2">
              <Smartphone className="text-neon-cyan mb-4" size={24} />
              <h3 className="text-xl font-heading font-bold mb-2">100% Mobile-First</h3>
              <p className="text-sm text-white/40">Every single pixel optimized for the device in your hand.</p>
            </BentoBox>

            <BentoBox className="md:col-span-3 bg-neon-cyan/5 border-neon-cyan/20">
              <blockquote className="text-3xl md:text-4xl font-heading font-bold leading-tight italic">
                "We don't do average. Average doesn't get clients. We build tools that generate revenue."
              </blockquote>
              <div className="mt-8 flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-neon-cyan" />
                <div>
                  <p className="font-bold">Axlios Team</p>
                  <p className="text-xs text-white/40 font-mono uppercase">Founded in 2026</p>
                </div>
              </div>
            </BentoBox>

            <BentoBox className="md:col-span-1 flex flex-col justify-center items-center text-center border-acid-lime/20">
              <div className="flex gap-1 text-acid-lime mb-2">
                {[1,2,3,4,5].map(i => <span key={i}>⭐</span>)}
              </div>
              <p className="text-2xl font-heading font-bold">5.0 Rating</p>
              <p className="text-xs text-white/40 font-mono uppercase">Client Satisfaction</p>
            </BentoBox>
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-32 relative overflow-hidden">
        <div className="container mx-auto px-6">
          <div className="text-center mb-24">
            <span className="font-mono text-neon-cyan text-sm tracking-widest uppercase mb-4 block">The Roadmap</span>
            <h2 className="text-6xl md:text-8xl font-display uppercase">How We Work</h2>
          </div>

          <div className="relative">
            {/* Connection Line */}
            <div className="hidden lg:block absolute top-1/2 left-0 w-full h-px bg-white/10 -translate-y-1/2 z-0" />
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 relative z-10">
              {[
                { step: '01', title: 'Discovery', desc: 'We learn your business, goals, and audience to build a strategy.' },
                { step: '02', title: 'Design', desc: 'We craft the visual identity and layout that speaks to your brand.' },
                { step: '03', title: 'Build', desc: 'We develop it clean, fast, and pixel-perfect using modern tech.' },
                { step: '04', title: 'Launch', desc: 'We go live and ensure everything is optimized for success.' },
              ].map((item, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.2 }}
                  className="flex flex-col items-center text-center group"
                >
                  <div className="w-20 h-20 rounded-full bg-surface border border-white/10 flex items-center justify-center text-3xl font-display text-white mb-8 group-hover:border-neon-cyan group-hover:text-neon-cyan transition-all duration-500 relative">
                    <div className="absolute inset-0 rounded-full bg-neon-cyan/20 blur-xl opacity-0 group-hover:opacity-100 transition-opacity" />
                    <span className="relative z-10">{item.step}</span>
                  </div>
                  <h3 className="text-2xl font-heading font-bold mb-4">{item.title}</h3>
                  <p className="text-white/40 leading-relaxed">{item.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Portfolio Section */}
      <section id="work" className="py-32 bg-[#0a0a0f]">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
            <div className="max-w-2xl">
              <span className="font-mono text-neon-cyan text-sm tracking-widest uppercase mb-4 block">Our Portfolio</span>
              <h2 className="text-6xl md:text-8xl font-display uppercase leading-none">Recent Work</h2>
              <p className="text-xl text-white/60 mt-6">Real websites. Real clients. Real results.</p>
            </div>
            <MagneticButton variant="outline">View All Work →</MagneticButton>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
            <ProjectCard title="Ace Dentistry" category="Medical" location="Clinic" />
            <ProjectCard title="Spice Garden" category="Restaurant" location="Dining" />
            <ProjectCard title="Vista Stays" category="Boutique Hotel" location="Hospitality" />
          </div>

          <div className="mt-20 text-center">
            <p className="text-white/20 font-mono uppercase tracking-widest">More coming soon — we're busy building 🔨</p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section id="contact" className="py-40 relative overflow-hidden">
        {/* Background Glows */}
        <div className="absolute top-1/2 left-1/4 w-[500px] h-[500px] bg-neon-cyan/10 rounded-full blur-[120px] -translate-y-1/2" />
        <div className="absolute top-1/2 right-1/4 w-[500px] h-[500px] bg-[#7B2FFF]/10 rounded-full blur-[120px] -translate-y-1/2" />

        <div className="container mx-auto px-6 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-7xl md:text-[10vw] font-display uppercase leading-[0.85] mb-8">
              READY TO BUILD <br />
              <span className="text-neon-cyan">SOMETHING GREAT?</span>
            </h2>
            <p className="text-xl md:text-2xl text-white/60 max-w-2xl mx-auto mb-16">
              Tell us about your project. We'll get back to you within 24 hours with a plan that wins.
            </p>

            <div className="flex flex-col md:flex-row gap-6 justify-center items-center">
              <a href="https://wa.me/910000000000" target="_blank" rel="noreferrer">
                <MagneticButton className="!bg-[#25D366] !text-white text-xl px-12 py-6 whitespace-nowrap">
                  <WhatsAppIcon size={24} /> WhatsApp Us →
                </MagneticButton>
              </a>
              <a href="mailto:axliosmedia@gmail.com">
                <MagneticButton variant="outline" className="text-xl px-12 py-6 whitespace-nowrap">
                  <Mail size={24} /> Send an Email →
                </MagneticButton>
              </a>
            </div>

            <div className="mt-16 flex flex-col gap-2">
              <a href="mailto:axliosmedia@gmail.com" className="text-white/40 hover:text-neon-cyan transition-colors font-mono tracking-widest">axliosmedia@gmail.com</a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-20 border-t border-white/5 bg-matte-black relative z-10">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-20">
            <div className="md:col-span-2">
              <div className="flex flex-col mb-6">
                <span className="font-display text-4xl tracking-tighter leading-none">AXLIOS</span>
                <span className="font-mono text-[12px] tracking-[0.3em] text-neon-cyan ml-0.5">MEDIA</span>
              </div>
              <p className="text-white/40 max-w-sm leading-relaxed">
                Building the web, one site at a time. A premier agency for businesses that deserve better than average.
              </p>
            </div>
            
            <div>
              <h4 className="font-heading font-bold mb-6 uppercase tracking-widest text-sm text-white/60">Quick Links</h4>
              <ul className="flex flex-col gap-4">
                {navLinks.map(link => (
                  <li key={link.name}>
                    <a href={link.href} className="text-white/40 hover:text-neon-cyan transition-colors">{link.name}</a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-heading font-bold mb-6 uppercase tracking-widest text-sm text-white/60">Follow Us</h4>
              <div className="flex gap-6">
                <a href="#" className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center hover:border-neon-cyan hover:text-neon-cyan transition-all">
                  <Instagram size={20} />
                </a>
                <a href="#" className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center hover:border-neon-cyan hover:text-neon-cyan transition-all">
                  <Linkedin size={20} />
                </a>
                <a href="#" className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center hover:border-neon-cyan hover:text-neon-cyan transition-all">
                  <MessageCircle size={20} />
                </a>
              </div>
            </div>
          </div>

          <div className="flex flex-col md:flex-row justify-between items-center gap-6 pt-12 border-t border-white/5">
            <p className="text-white/20 text-sm font-mono">© 2025 Axlios Media</p>
            <p className="text-white/20 text-sm font-mono flex items-center gap-2">
              Crafted with <span className="text-neon-cyan">🔥</span>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
