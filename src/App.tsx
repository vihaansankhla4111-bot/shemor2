import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'motion/react';
import L from 'leaflet';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';

// Fix Leaflet icon issue
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

import { 
  Instagram, 
  MessageCircle, 
  MapPin, 
  Phone, 
  Clock, 
  ChevronRight, 
  Star, 
  Quote, 
  Play, 
  ArrowRight, 
  ArrowUp,
  Menu,
  X,
  Users,
  Store,
  Scissors,
  Gem
} from 'lucide-react';
import { 
  BRAND_NAME, 
  WHATSAPP_NUMBER, 
  INSTAGRAM_HANDLE,
  INSTAGRAM_URL, 
  ADDRESS, 
  COLLECTIONS, 
  REELS, 
  FEATURES, 
  TESTIMONIALS, 
  getWhatsAppLink,
  FAQS,
  IN_STORE_SERVICES
} from './constants';

// --- Components ---

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Story', href: '#story' },
    { name: 'Collections', href: '#collection' },
    { name: 'Instagram', href: '#instagram' },
    { name: 'Visit', href: '#visit' },
    { name: 'FAQs', href: '#faq' },
  ];

  return (
    <nav className={`fixed top-0 left-0 w-full z-[100] transition-all duration-1000 ${isScrolled ? 'bg-white/90 backdrop-blur-2xl py-4 border-b border-sand/10' : 'bg-transparent py-10'}`}>
      <div className="max-w-[1800px] mx-auto px-12 flex justify-between items-center">
        {/* Left Links */}
        <div className="hidden lg:flex items-center gap-12">
          {navLinks.slice(0, 2).map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              className={`text-[10px] uppercase tracking-[0.4em] font-bold transition-all duration-500 hover:text-sand ${isScrolled ? 'text-ink' : 'text-white'}`}
            >
              {link.name}
            </a>
          ))}
        </div>

        {/* Center Logo */}
        <a href="#" className="flex flex-col items-center group">
          <div className={`transition-all duration-1000 ${isScrolled ? 'w-12 h-12' : 'w-20 h-20'} rounded-full overflow-hidden border-2 border-sand/30 bg-white p-1 mb-2 group-hover:scale-110`}>
            <img src="https://storage.googleapis.com/static.aistudio.google.com/content/file-0-0.png" alt="Sheमोर" className="w-full h-full object-contain" />
          </div>
          <span className={`text-xl font-cinzel font-bold tracking-[0.3em] transition-all duration-1000 ${isScrolled ? 'text-ink opacity-100' : 'text-white opacity-0 -translate-y-4'}`}>
            Sheमोर
          </span>
        </a>

        {/* Right Links */}
        <div className="hidden lg:flex items-center gap-12">
          {navLinks.slice(2).map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              className={`text-[10px] uppercase tracking-[0.4em] font-bold transition-all duration-500 hover:text-sand ${isScrolled ? 'text-ink' : 'text-white'}`}
            >
              {link.name}
            </a>
          ))}
          <a 
            href={getWhatsAppLink("Hi Sheमोर, I'd like to book a consultation.")}
            target="_blank"
            className={`px-8 py-3 rounded-full text-[10px] uppercase tracking-[0.3em] font-bold transition-all duration-500 ${isScrolled ? 'bg-ink text-white hover:bg-sand' : 'bg-white/10 text-white backdrop-blur-md hover:bg-white hover:text-ink'}`}
          >
            Book Now
          </a>
        </div>

        {/* Mobile Menu Toggle */}
        <button 
          className="lg:hidden"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? (
            <X className={isScrolled ? 'text-peacock-blue' : 'text-white'} />
          ) : (
            <Menu className={isScrolled ? 'text-peacock-blue' : 'text-white'} />
          )}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: '-100%' }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: '-100%' }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 bg-peacock-blue z-[100] flex flex-col items-center justify-center gap-12"
          >
            {navLinks.map((link, i) => (
              <motion.a
                key={link.name}
                href={link.href}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 + i * 0.1 }}
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-4xl font-serif text-white hover:text-gold-luxury transition-colors"
              >
                {link.name}
              </motion.a>
            ))}
            <motion.a
              href={getWhatsAppLink("Hi Sheमोर, I'd like to book a consultation.")}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="px-12 py-4 bg-gold-luxury text-white rounded-full font-bold uppercase tracking-widest"
            >
              Book Now
            </motion.a>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const CustomCursor = () => {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (target.tagName === 'A' || target.tagName === 'BUTTON' || target.closest('button') || target.closest('a')) {
        setIsHovering(true);
      } else {
        setIsHovering(false);
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseover', handleMouseOver);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseover', handleMouseOver);
    };
  }, []);

  return (
    <>
      <div 
        className="custom-cursor"
        style={{ 
          transform: `translate(${position.x - 16}px, ${position.y - 16}px) scale(${isHovering ? 2.5 : 1})`,
        }}
      />
      <div 
        className="custom-cursor-dot"
        style={{ 
          transform: `translate(${position.x - 2}px, ${position.y - 2}px)`,
        }}
      />
    </>
  );
};

const Hero = () => {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, 200]);
  const textY = useTransform(scrollY, [0, 500], [0, -150]);
  const opacity = useTransform(scrollY, [0, 400], [1, 0]);
  
  const [currentIndex, setCurrentIndex] = useState(0);
  const models = [
    {
      id: 1,
      image: "https://storage.googleapis.com/static.aistudio.google.com/content/file-1-0.png",
      title: "Royal Purple",
      accent: "text-purple-400"
    },
    {
      id: 2,
      image: "https://storage.googleapis.com/static.aistudio.google.com/content/file-1-1.png",
      title: "Majestic Blue",
      accent: "text-blue-400"
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % models.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [models.length]);

  return (
    <section className="relative h-screen w-full overflow-hidden flex items-center bg-[#0a0a0a]">
      {/* Cinematic Background */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-r from-[#0a0a0a] via-[#1a1a1a] to-[#0a0a0a] opacity-50" />
        <motion.div 
          style={{ y: y1 }}
          className="absolute inset-0 opacity-20"
        >
          <div className="absolute top-[-10%] left-[-10%] w-[120%] h-[120%] bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-sand/20 via-transparent to-transparent blur-3xl" />
        </motion.div>
      </div>

      {/* Floating Light Particles */}
      <div className="absolute inset-0 pointer-events-none z-10">
        {[...Array(25)].map((_, i) => (
          <motion.div
            key={i}
            initial={{ 
              opacity: 0, 
              y: Math.random() * 1000,
              x: Math.random() * 1000
            }}
            animate={{ 
              opacity: [0, 0.3, 0], 
              y: [null, Math.random() * -500],
              x: [null, (Math.random() - 0.5) * 500],
            }}
            transition={{ 
              duration: 20 + Math.random() * 20, 
              repeat: Infinity,
              ease: "linear"
            }}
            className="absolute bg-sand/20 rounded-full"
            style={{ 
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              width: `${Math.random() * 8 + 4}px`,
              height: `${Math.random() * 8 + 4}px`,
              filter: `blur(${Math.random() * 4 + 2}px)`,
            }}
          />
        ))}
      </div>

      <div className="relative z-20 w-full max-w-[1400px] mx-auto px-8 grid lg:grid-cols-2 items-center gap-12">
        {/* Text Content */}
        <motion.div
          style={{ y: textY, opacity }}
          className="flex flex-col items-start text-left order-2 lg:order-1"
        >
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
            className="mb-8"
          >
            <img 
              src="https://storage.googleapis.com/static.aistudio.google.com/content/file-0-0.png" 
              alt="Sheमोर Logo" 
              className="w-40 md:w-56 h-auto object-contain brightness-0 invert opacity-80"
              referrerPolicy="no-referrer"
            />
          </motion.div>

          <div className="overflow-hidden mb-6">
            <motion.h1 
              key={currentIndex}
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
              className="text-editorial-bold text-white text-[clamp(2.5rem,6vw,6rem)] leading-[1] tracking-tighter"
            >
              Elegance <br />
              <span className="editorial-text italic text-sand">Redefined</span>.
            </motion.h1>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.6 }}
            className="max-w-xl"
          >
            <p className="text-white/60 font-sans text-[clamp(0.875rem,1.5vw,1.125rem)] tracking-[0.2em] mb-12 uppercase font-medium">
              A Symphony of Heritage & Modernity
            </p>
            
            <div className="flex flex-wrap gap-6 items-center">
              <a
                href={getWhatsAppLink("Hi Sheमोर, I'm interested in your exclusive collection.")}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-sand px-10 py-4 shadow-2xl"
              >
                <span className="relative z-10 flex items-center gap-4">
                  Explore Collection
                </span>
              </a>
              
              <div className="flex gap-4">
                {models.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setCurrentIndex(idx)}
                    className={`w-12 h-1 transition-all duration-500 ${currentIndex === idx ? 'bg-sand w-20' : 'bg-white/20 hover:bg-white/40'}`}
                  />
                ))}
              </div>
            </div>
          </motion.div>
        </motion.div>

        {/* Model Cutout Slider */}
        <div className="relative h-[60vh] lg:h-[85vh] flex items-center justify-center order-1 lg:order-2">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, x: 100, scale: 0.9 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: -100, scale: 0.9 }}
              transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
              className="relative w-full h-full flex items-center justify-center"
            >
              {/* Glow behind model */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] h-[80%] bg-sand/10 blur-[120px] rounded-full" />
              
              <img 
                src={models[currentIndex].image}
                alt={models[currentIndex].title}
                className="h-full w-auto object-contain drop-shadow-[0_20px_50px_rgba(0,0,0,0.5)] relative z-10"
                referrerPolicy="no-referrer"
              />
              
              {/* Decorative Elements */}
              <motion.div
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.5, duration: 1 }}
                className="absolute -bottom-4 -right-4 lg:bottom-12 lg:right-12 z-20"
              >
                <div className="bg-white/5 backdrop-blur-xl border border-white/10 p-6 rounded-2xl shadow-2xl">
                  <p className="text-sand font-cinzel text-[10px] tracking-[0.3em] uppercase mb-1">Exclusive</p>
                  <p className="text-white font-serif text-xl">{models[currentIndex].title}</p>
                </div>
              </motion.div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div 
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 3, repeat: Infinity }}
        className="absolute bottom-8 left-8 z-20 hidden lg:block"
      >
        <div className="flex items-center gap-4">
          <div className="w-12 h-[1px] bg-sand" />
          <span className="text-sand font-sans text-[10px] tracking-[0.4em] uppercase font-bold">Scroll</span>
        </div>
      </motion.div>
    </section>
  );
};

const SectionDivider = () => (
  <div className="gold-divider my-0"></div>
);

const PRODUCTS = [
  { id: 1, name: "Royal Bridal Lehenga", category: "Bridal", img: "https://picsum.photos/seed/p1/800/1000" },
  { id: 2, name: "Designer Party Wear", category: "Party", img: "https://picsum.photos/seed/p2/800/1000" },
  { id: 3, name: "Cotton Cord Set", category: "Casual", img: "https://picsum.photos/seed/p3/800/1000" },
  { id: 4, name: "Ready Made Suit", category: "Ready to Wear", img: "https://picsum.photos/seed/p4/800/1000" },
  { id: 5, name: "Silk Saree", category: "Saree", img: "https://picsum.photos/seed/p5/800/1000" },
  { id: 6, name: "Evening Gown", category: "Gown", img: "https://picsum.photos/seed/p6/800/1000" },
];

const ProductGrid = () => {
  return (
    <section id="products" className="py-32 bg-white">
      <div className="max-w-[1400px] mx-auto px-8">
        <div className="text-center mb-20">
          <span className="text-gold-luxury font-cinzel text-[10px] tracking-[0.3em] mb-4 block font-bold uppercase">Our Collection</span>
          <h2 className="text-5xl md:text-7xl font-serif text-peacock-blue leading-tight">
            The <span className="editorial-text italic">Lookbook</span>
          </h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12">
          {PRODUCTS.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group cursor-pointer"
            >
              <div className="aspect-[4/5] overflow-hidden rounded-2xl mb-6 relative">
                <img 
                  src={product.img} 
                  alt={product.name} 
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-peacock-blue/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
                  <button className="px-8 py-3 bg-white text-peacock-blue rounded-full text-[10px] font-bold uppercase tracking-widest">View Details</button>
                </div>
              </div>
              <p className="text-gold-luxury font-cinzel text-[10px] tracking-widest uppercase mb-2">{product.category}</p>
              <h3 className="text-2xl font-serif text-peacock-blue group-hover:text-gold-luxury transition-colors">{product.name}</h3>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const ReelModal = ({ reelId, onClose }: { reelId: string | null; onClose: () => void }) => {
  if (!reelId) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[200] flex items-center justify-center p-4 md:p-8"
      >
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="absolute inset-0 bg-peacock-blue/90 backdrop-blur-xl" 
          onClick={onClose} 
        />
        
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.9, opacity: 0 }}
          className="relative w-full max-w-[450px] aspect-[9/16] bg-black rounded-3xl overflow-hidden shadow-2xl z-10"
        >
          <button 
            onClick={onClose}
            className="absolute top-6 right-6 z-20 w-10 h-10 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center text-white hover:bg-white/20 transition-all"
          >
            <X size={20} />
          </button>
          
          <iframe
            src={`https://www.instagram.com/reel/${reelId}/embed`}
            className="w-full h-full border-0"
            allowFullScreen
          />
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

interface ReelCardProps {
  reel: { id: string; cover: string };
  index: number;
  onOpen: (id: string) => void;
}

const ReelCard: React.FC<ReelCardProps> = ({ reel, index, onOpen }) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ delay: index * 0.05, duration: 0.8 }}
      className="group relative aspect-[9/16] rounded-2xl overflow-hidden cursor-pointer bg-peacock-blue/10 shadow-lg hover:shadow-2xl transition-all duration-500 gpu-accelerate w-[280px] md:w-[320px] shrink-0"
      onClick={() => onOpen(reel.id)}
    >
      <img
        src={reel.cover}
        alt="Instagram Reel"
        loading="lazy"
        className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
        referrerPolicy="no-referrer"
      />
      
      <div className="absolute inset-0 bg-gradient-to-t from-peacock-blue/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 flex flex-col justify-end p-6 md:p-8">
        <div className="flex items-center gap-3 mb-2">
          <motion.div 
            whileHover={{ scale: 1.1 }}
            className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center border border-white/30 shadow-xl"
          >
            <Play size={20} className="text-white fill-current ml-1" />
          </motion.div>
          <div>
            <span className="text-[10px] uppercase tracking-widest font-bold text-white block">Watch Reel</span>
            <span className="text-[9px] text-white/60 uppercase tracking-widest">@{INSTAGRAM_HANDLE}</span>
          </div>
        </div>
      </div>
      <div className="absolute top-4 right-4 md:top-6 md:right-6 opacity-0 group-hover:opacity-100 transition-opacity">
        <Instagram size={20} className="text-white" />
      </div>
    </motion.div>
  );
};

const InstagramSection = () => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [activeReel, setActiveReel] = useState<string | null>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const { scrollLeft, clientWidth } = scrollRef.current;
      const scrollTo = direction === 'left' ? scrollLeft - clientWidth : scrollLeft + clientWidth;
      scrollRef.current.scrollTo({ left: scrollTo, behavior: 'smooth' });
    }
  };

  return (
    <section id="instagram" className="py-32 bg-white overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
          <div className="max-w-xl">
            <span className="text-gold-luxury font-cinzel text-[10px] tracking-[0.3em] mb-4 block font-bold uppercase">CURATED FEED</span>
            <h2 className="text-5xl md:text-7xl font-serif text-peacock-blue leading-tight">
              As Seen On <br />
              <span className="editorial-text italic">Instagram</span>
            </h2>
          </div>
          <div className="flex items-center gap-6">
            <div className="flex gap-2">
              <button 
                onClick={() => scroll('left')}
                className="w-12 h-12 rounded-full border border-peacock-blue/10 flex items-center justify-center hover:bg-peacock-blue hover:text-white transition-all"
              >
                <ChevronRight size={20} className="rotate-180" />
              </button>
              <button 
                onClick={() => scroll('right')}
                className="w-12 h-12 rounded-full border border-peacock-blue/10 flex items-center justify-center hover:bg-peacock-blue hover:text-white transition-all"
              >
                <ChevronRight size={20} />
              </button>
            </div>
            <a 
              href={INSTAGRAM_URL} 
              target="_blank" 
              rel="noopener noreferrer"
              className="group flex items-center gap-4 text-peacock-blue font-bold text-[11px] uppercase tracking-[0.2em]"
            >
              Follow @{INSTAGRAM_HANDLE}
              <div className="w-10 h-10 rounded-full border border-peacock-blue/10 flex items-center justify-center group-hover:bg-peacock-blue group-hover:text-white transition-all">
                <ArrowRight size={16} />
              </div>
            </a>
          </div>
        </div>

        {/* Carousel Layout */}
        <div 
          ref={scrollRef}
          className="flex gap-6 md:gap-8 overflow-x-auto pb-12 no-scrollbar snap-x snap-mandatory"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {REELS.map((reel, index) => (
            <div key={reel.id} className="snap-start">
              <ReelCard reel={reel} index={index} onOpen={setActiveReel} />
            </div>
          ))}
        </div>
      </div>
      
      <ReelModal reelId={activeReel} onClose={() => setActiveReel(null)} />
    </section>
  );
};

const FashionEditorial = () => {
  return (
    <section id="collection" className="py-32 bg-champagne relative overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-8">
        <div className="grid lg:grid-cols-2 gap-24 items-center">
          {/* Visual Left */}
          <div className="relative">
            <motion.div 
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative z-10 aspect-[4/5] rounded-2xl overflow-hidden shadow-2xl"
            >
              <img 
                src="https://picsum.photos/seed/editorial-suit/1000/1250" 
                alt="Ready Made Suits"
                className="w-full h-full object-cover"
                loading="lazy"
                referrerPolicy="no-referrer"
              />
            </motion.div>
            {/* Layered Elements */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="absolute -bottom-12 -right-12 w-2/3 aspect-square bg-peacock-blue rounded-2xl -z-0"
            ></motion.div>
          </div>

          {/* Text Right */}
          <div className="relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <span className="text-gold-luxury font-cinzel text-[10px] tracking-[0.3em] mb-6 block font-bold">THE COLLECTION</span>
              <h2 className="text-5xl md:text-7xl font-serif text-peacock-blue mb-8 leading-tight">
                Ready Made <br />
                <span className="editorial-text italic">Suits & Cord Sets</span>
              </h2>
              <p className="text-peacock-blue/70 text-lg mb-12 leading-relaxed max-w-lg">
                Experience the perfect blend of comfort and style with our premium cotton cord sets and elegantly tailored ready-made suits.
              </p>
              <div className="space-y-8 mb-12">
                {['Ready Made Suits', 'Cotton Cord Sets', 'Designer Ensembles'].map((item, i) => (
                  <motion.div 
                    key={item} 
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: i * 0.1 }}
                    className="flex items-center gap-6 group cursor-pointer"
                  >
                    <div className="w-12 h-[1px] bg-gold-luxury/30 group-hover:w-20 transition-all duration-500"></div>
                    <span className="text-peacock-blue font-serif text-2xl group-hover:text-gold-luxury transition-colors duration-500">{item}</span>
                  </motion.div>
                ))}
              </div>
              <a
                href={getWhatsAppLink("I'd like to see your latest Ready Made Suits and Cotton Cord Sets.")}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-4 text-peacock-blue font-bold text-[11px] uppercase tracking-[0.2em] group transition-all duration-500"
              >
                Shop the Look
                <div className="w-12 h-12 rounded-full border border-peacock-blue/10 flex items-center justify-center group-hover:bg-peacock-blue group-hover:text-white transition-all duration-500">
                  <ChevronRight size={18} />
                </div>
              </a>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

const SocialProof = () => {
  return (
    <section className="py-32 bg-peacock-blue text-white relative overflow-hidden">
      <div className="absolute inset-0 peacock-pattern-overlay opacity-10"></div>
      <div className="max-w-[1400px] mx-auto px-8 relative z-10">
        <div className="grid lg:grid-cols-3 gap-16 items-center">
          <div className="lg:col-span-1">
            <div className="flex items-center gap-4 mb-8">
              <div className="w-16 h-16 rounded-full bg-gold-luxury/20 flex items-center justify-center text-gold-luxury">
                <Users size={32} />
              </div>
              <div>
                <h3 className="text-4xl font-serif">10K+</h3>
                <p className="text-[10px] uppercase tracking-widest text-cream/50">Followers on IG</p>
              </div>
            </div>
            <h2 className="text-4xl font-serif mb-6 leading-tight">
              Trusted by <br />
              <span className="editorial-text text-gold-luxury italic">Thousands</span>
            </h2>
            <p className="text-cream/60 leading-relaxed">
              Our clients are our biggest ambassadors. Join the Sheमोर family and experience royal elegance.
            </p>
          </div>

          <div className="lg:col-span-2 grid md:grid-cols-2 gap-8">
            {TESTIMONIALS.slice(0, 2).map((t, i) => (
              <div key={i} className="glass-panel p-12 rounded-2xl relative">
                <Quote className="absolute top-8 right-8 text-gold-luxury/10" size={60} />
                <div className="flex gap-1 text-gold-luxury mb-6">
                  {[...Array(5)].map((_, i) => <Star key={i} size={14} fill="currentColor" />)}
                </div>
                <p className="text-xl font-serif italic mb-8 leading-relaxed">
                  "{t.text}"
                </p>
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-gold-luxury/20 flex items-center justify-center font-bold text-gold-luxury">
                    {t.name[0]}
                  </div>
                  <span className="text-[10px] uppercase tracking-widest font-bold">{t.name}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer id="visit" className="bg-white text-peacock-blue pt-32 pb-12">
      <div className="max-w-[1400px] mx-auto px-8">
        <div className="grid lg:grid-cols-4 gap-16 mb-24">
          <div className="lg:col-span-1">
            <h2 className="text-3xl font-cinzel font-bold tracking-[0.2em] mb-8">Sheमोर</h2>
            <p className="text-peacock-blue/60 leading-relaxed mb-8">
              Premium ethnic wear boutique in Kota. Rent or own designer lehengas, sarees, and occasion wear.
            </p>
            <div className="flex gap-4">
              <a href={INSTAGRAM_URL} className="w-10 h-10 rounded-full border border-peacock-blue/10 flex items-center justify-center hover:bg-peacock-blue hover:text-white transition-all">
                <Instagram size={18} />
              </a>
              <a href={getWhatsAppLink("Hello")} className="w-10 h-10 rounded-full border border-peacock-blue/10 flex items-center justify-center hover:bg-peacock-blue hover:text-white transition-all">
                <MessageCircle size={18} />
              </a>
            </div>
          </div>

          <div className="lg:col-span-1">
            <h4 className="text-[11px] uppercase tracking-[0.2em] font-bold mb-8">Visit Us</h4>
            <div className="space-y-4 text-sm text-peacock-blue/60">
              <div className="flex gap-3">
                <MapPin size={16} className="shrink-0 text-gold-luxury" />
                <p>{ADDRESS}</p>
              </div>
              <div className="flex gap-3">
                <Phone size={16} className="shrink-0 text-gold-luxury" />
                <p>+91 {WHATSAPP_NUMBER.slice(2)}</p>
              </div>
              <div className="flex gap-3">
                <Clock size={16} className="shrink-0 text-gold-luxury" />
                <p>Mon - Sat: 11 AM - 8 PM</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-2">
            <h4 className="text-[11px] uppercase tracking-[0.2em] font-bold mb-8">Instagram Feed</h4>
            <div className="grid grid-cols-3 md:grid-cols-6 gap-2">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="aspect-square rounded-lg overflow-hidden bg-cream group cursor-pointer">
                  <img 
                    src={`https://picsum.photos/seed/footer-${i}/300/300`} 
                    alt="IG Post" 
                    className="w-full h-full object-cover transition-transform group-hover:scale-110"
                    loading="lazy"
                    referrerPolicy="no-referrer"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-peacock-blue/5 pt-12 flex flex-col md:flex-row justify-between items-center gap-6 text-[10px] uppercase tracking-widest text-peacock-blue/40 font-bold">
          <p>© {new Date().getFullYear()} Sheमोर Luxury. All Rights Reserved.</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-gold-luxury transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-gold-luxury transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

const FloatingActions = () => {
  const [showScroll, setShowScroll] = useState(false);

  useEffect(() => {
    const handleScroll = () => setShowScroll(window.scrollY > 400);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <a
        href={getWhatsAppLink("Hi Sheमोर, I'd like to enquire about an outfit.")}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-8 right-8 z-50 bg-[#25D366] text-white p-4 rounded-full shadow-2xl hover:scale-110 transition-transform flex items-center justify-center group"
      >
        <MessageCircle size={28} fill="currentColor" />
        <span className="absolute right-full mr-4 bg-white text-peacock-blue px-4 py-2 rounded-lg text-xs font-bold shadow-xl opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
          Enquire on WhatsApp
        </span>
      </a>

      <AnimatePresence>
        {showScroll && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="fixed bottom-28 right-10 z-50 bg-peacock-blue text-white p-2 rounded-full shadow-xl hover:bg-gold-luxury transition-all"
          >
            <ArrowUp size={20} />
          </motion.button>
        )}
      </AnimatePresence>
    </>
  );
};

const BrandStory = () => {
  const { scrollYProgress } = useScroll();
  const x1 = useTransform(scrollYProgress, [0, 0.3], [0, -200]);
  const x2 = useTransform(scrollYProgress, [0, 0.3], [0, 200]);

  return (
    <section id="story" className="py-48 bg-white relative overflow-hidden">
      {/* Parallax Background Text */}
      <div className="absolute inset-0 pointer-events-none flex flex-col justify-center gap-32 opacity-[0.03] select-none">
        <motion.h2 style={{ x: x1 }} className="text-[20vw] font-cinzel whitespace-nowrap leading-none">PEACOCK ROYALTY</motion.h2>
        <motion.h2 style={{ x: x2 }} className="text-[20vw] font-cinzel whitespace-nowrap leading-none self-end">KOTA HERITAGE</motion.h2>
      </div>

      <div className="max-w-[1400px] mx-auto px-8 relative z-10">
        <div className="grid lg:grid-cols-12 gap-24 items-center">
          <motion.div
            initial={{ opacity: 0, y: 100 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="lg:col-span-7"
          >
            <span className="text-gold-luxury font-cinzel text-xs tracking-[0.5em] mb-8 block font-bold uppercase">The Legacy</span>
            <h2 className="text-6xl md:text-9xl font-serif text-peacock-blue mb-12 leading-[0.85] tracking-tighter">
              Crafting <br />
              <span className="editorial-text italic text-gold-luxury">Eternity</span>
            </h2>
            <div className="grid md:grid-cols-2 gap-16">
              <p className="text-peacock-blue/70 text-xl leading-relaxed">
                Born in the heart of Kota, Sheमोर is a sanctuary of style where tradition is reimagined for the modern queen. Every piece is a testament to our heritage, woven with grace and royal ambition.
              </p>
              <p className="text-peacock-blue/70 text-xl leading-relaxed">
                We don't just dress you; we crown you. From our signature ready-made suits to bespoke bridal masterpieces, we ensure every stitch resonates with the majestic spirit of the peacock.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2 }}
            className="lg:col-span-5 relative"
          >
            <div className="aspect-[3/4] rounded-[4rem] overflow-hidden shadow-[0_50px_100px_-20px_rgba(15,48,87,0.3)] relative z-10">
              <img 
                src="https://picsum.photos/seed/shemor-story-new/1000/1333" 
                alt="Sheमोर Heritage" 
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </div>
            {/* Floating Decorative Card */}
            <motion.div 
              animate={{ y: [0, -20, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -bottom-12 -left-12 glass-card p-10 rounded-3xl z-20 max-w-[280px]"
            >
              <h4 className="text-3xl font-serif text-gold-luxury mb-2">5000+</h4>
              <p className="text-[10px] uppercase tracking-widest text-peacock-blue/60 font-bold">Royal Clients Served Across India</p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const FAQSection = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section id="faq" className="py-32 bg-champagne relative overflow-hidden">
      <div className="max-w-4xl mx-auto px-8">
        <div className="text-center mb-20">
          <span className="text-gold-luxury font-cinzel text-[10px] tracking-[0.3em] mb-4 block font-bold uppercase">Assistance</span>
          <h2 className="text-5xl md:text-6xl font-serif text-peacock-blue leading-tight">
            Frequently Asked <br />
            <span className="editorial-text italic">Questions</span>
          </h2>
        </div>
        <div className="space-y-4">
          {FAQS.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-2xl overflow-hidden shadow-sm border border-peacock-blue/5"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full p-8 text-left flex justify-between items-center group"
              >
                <span className="text-lg font-serif text-peacock-blue group-hover:text-gold-luxury transition-colors">{faq.question}</span>
                <div className={`w-8 h-8 rounded-full border border-peacock-blue/10 flex items-center justify-center transition-transform duration-500 ${openIndex === index ? 'rotate-180 bg-peacock-blue text-white' : ''}`}>
                  <ChevronRight size={16} className="rotate-90" />
                </div>
              </button>
              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <div className="px-8 pb-8 text-peacock-blue/60 leading-relaxed">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const InStoreServices = () => {
  const iconMap: Record<string, any> = {
    Store: Store,
    Scissors: Scissors,
    Gem: Gem,
  };

  return (
    <section className="py-32 bg-peacock-blue text-white relative overflow-hidden">
      <div className="absolute inset-0 peacock-pattern-overlay opacity-10"></div>
      <div className="max-w-[1400px] mx-auto px-8 relative z-10">
        <div className="text-center mb-20">
          <span className="text-gold-luxury font-cinzel text-[10px] tracking-[0.3em] mb-4 block font-bold uppercase">Boutique Experience</span>
          <h2 className="text-5xl md:text-6xl font-serif mb-6 leading-tight">
            Premium In-Store <br />
            <span className="editorial-text text-gold-luxury italic">Services</span>
          </h2>
          <p className="text-cream/60 max-w-2xl mx-auto">
            Experience the luxury of personalized styling and perfect fits at our Kota boutique.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-12">
          {IN_STORE_SERVICES.map((service, index) => {
            const Icon = iconMap[service.icon];
            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="glass-panel p-12 rounded-3xl text-center group hover:bg-white/10 transition-all duration-500"
              >
                <div className="w-20 h-20 mx-auto mb-8 rounded-full border border-gold-luxury/30 flex items-center justify-center text-gold-luxury group-hover:scale-110 transition-transform duration-500">
                  <Icon size={32} />
                </div>
                <h3 className="text-2xl font-serif mb-4">{service.title}</h3>
                <p className="text-cream/60 leading-relaxed text-sm">
                  {service.desc}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

const BentoCollections = () => {
  const [filter, setFilter] = useState('All');

  const collections = [
    {
      id: 1,
      type: 'Bridal Masterpieces',
      title: 'Bridal Masterpieces',
      desc: 'Handcrafted lehengas that define royalty for your most special day.',
      img: 'https://picsum.photos/seed/bento1/1200/1200',
      size: 'large',
      cta: 'Explore Bridal'
    },
    {
      id: 2,
      type: 'Cotton Cord Sets',
      title: 'Cotton Cord Sets',
      desc: 'Effortless elegance for every day.',
      img: 'https://picsum.photos/seed/bento2/600/1200',
      size: 'tall'
    },
    {
      id: 3,
      type: 'Ready Made Suits',
      title: 'Ready Made Suits',
      img: 'https://picsum.photos/seed/bento3/600/600',
      size: 'small'
    },
    {
      id: 4,
      type: 'Party Ensembles',
      title: 'Party Ensembles',
      img: 'https://picsum.photos/seed/bento4/600/600',
      size: 'small'
    }
  ];

  const filterOptions = ['All', 'Bridal Masterpieces', 'Cotton Cord Sets', 'Ready Made Suits'];

  const filteredItems = filter === 'All' 
    ? collections 
    : collections.filter(item => item.type === filter);

  return (
    <section id="collection" className="py-32 bg-cream overflow-hidden relative">
      {/* Peacock Pattern Background */}
      <div className="absolute inset-0 opacity-[0.02] pointer-events-none">
        <svg width="100%" height="100%">
          <pattern id="peacock-pattern" x="0" y="0" width="100" height="100" patternUnits="userSpaceOnUse">
            <circle cx="50" cy="50" r="40" fill="none" stroke="#0A192F" strokeWidth="1" />
            <circle cx="50" cy="40" r="15" fill="#008080" />
            <circle cx="50" cy="40" r="5" fill="#D4AF37" />
          </pattern>
          <rect width="100%" height="100%" fill="url(#peacock-pattern)" />
        </svg>
      </div>

      <div className="max-w-[1400px] mx-auto px-8 relative z-10">
        <div className="mb-20 flex flex-col md:flex-row md:items-end justify-between gap-8">
          <div>
            <span className="text-gold-luxury font-cinzel text-[10px] tracking-[0.3em] mb-4 block font-bold uppercase">The Gallery</span>
            <h2 className="text-5xl md:text-8xl font-serif text-peacock-blue leading-tight">
              Royal <span className="editorial-text italic">Curations</span>
            </h2>
          </div>
          
          {/* Filter Options */}
          <div className="flex flex-wrap gap-4">
            {filterOptions.map((option) => (
              <button
                key={option}
                onClick={() => setFilter(option)}
                className={`px-6 py-2 rounded-full text-[10px] uppercase tracking-widest font-bold transition-all duration-300 border ${
                  filter === option 
                    ? 'bg-peacock-blue text-white border-peacock-blue' 
                    : 'bg-transparent text-peacock-blue border-peacock-blue/20 hover:border-peacock-blue'
                }`}
              >
                {option}
              </button>
            ))}
          </div>
        </div>

        <motion.div 
          layout
          className="bento-grid"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item, index) => (
              <motion.div 
                key={item.id}
                layout
                initial={{ opacity: 0, y: 40, scale: 0.9 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, margin: "-50px" }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ 
                  duration: 0.8, 
                  delay: index * 0.1,
                  ease: [0.22, 1, 0.36, 1]
                }}
                className={`bento-item group ${
                  item.size === 'large' ? 'md:col-span-2 md:row-span-2 h-[400px] md:h-auto' : 
                  item.size === 'tall' ? 'md:col-span-1 md:row-span-2 h-[400px] md:h-auto' : 
                  'col-span-1 row-span-1 h-[300px] md:h-auto'
                }`}
              >
                <img 
                  src={item.img} 
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" 
                  loading="lazy" 
                  referrerPolicy="no-referrer"
                />
                
                {item.size === 'large' || item.size === 'tall' ? (
                  <div className="absolute inset-0 bg-gradient-to-t from-peacock-blue/80 via-transparent to-transparent flex flex-col justify-end p-8 md:p-12">
                    <h3 className={`${item.size === 'large' ? 'text-4xl' : 'text-2xl'} text-white font-serif mb-4`}>{item.title}</h3>
                    {item.desc && <p className="text-white/60 mb-8 max-w-md text-sm md:text-base">{item.desc}</p>}
                    {item.cta && <button className="w-fit px-8 py-3 bg-gold-luxury text-white rounded-full text-xs font-bold uppercase tracking-widest transition-transform hover:scale-105 active:scale-95">{item.cta}</button>}
                  </div>
                ) : (
                  <div className="absolute inset-0 bg-peacock-blue/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center p-4 text-center">
                    <span className="text-white font-cinzel text-xs tracking-widest uppercase font-bold">{item.title}</span>
                  </div>
                )}
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};

const VisitUs = () => {
  const position: [number, number] = [25.213, 75.865]; // Bhimganj Mandi, Kota coordinates

  return (
    <section id="visit" className="py-32 bg-white overflow-hidden relative">
      <div className="max-w-[1400px] mx-auto px-8">
        <div className="grid lg:grid-cols-2 gap-24 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
          >
            <span className="text-gold-luxury font-cinzel text-[10px] tracking-[0.3em] mb-6 block font-bold uppercase">Our Flagship</span>
            <h2 className="text-5xl md:text-7xl font-serif text-peacock-blue mb-8 leading-tight">
              Experience <br />
              <span className="editorial-text italic">The Royalty</span>
            </h2>
            <div className="space-y-8 mb-12">
              <div className="flex gap-6">
                <div className="w-12 h-12 rounded-full bg-peacock-blue/5 flex items-center justify-center shrink-0">
                  <MapPin size={20} className="text-gold-luxury" />
                </div>
                <div>
                  <h4 className="text-lg font-bold text-peacock-blue mb-1">Location</h4>
                  <p className="text-peacock-blue/60">SheMor Rentals | Best Lehenga Rental Collection, Mangal Bhawan Complex, Haat Rd, near bal Mandir School, Bhimganj Mandi, Kota, Rajasthan 324001</p>
                </div>
              </div>
              <div className="flex gap-6">
                <div className="w-12 h-12 rounded-full bg-peacock-blue/5 flex items-center justify-center shrink-0">
                  <Clock size={20} className="text-gold-luxury" />
                </div>
                <div>
                  <h4 className="text-lg font-bold text-peacock-blue mb-1">Hours</h4>
                  <p className="text-peacock-blue/60">Mon - Sat: 11:00 AM - 8:30 PM<br />Sunday: By Appointment Only</p>
                </div>
              </div>
            </div>
            <a 
              href="https://share.google/P8557RbggYbAzGpA3" 
              target="_blank" 
              className="inline-flex items-center gap-4 px-10 py-4 bg-peacock-blue text-white rounded-full font-bold uppercase tracking-widest transition-transform hover:scale-105"
            >
              Get Directions
              <ArrowRight size={18} />
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="relative"
          >
            <div className="aspect-square md:aspect-video rounded-3xl overflow-hidden shadow-2xl relative z-10 bg-peacock-blue/5 border border-sand/20 grayscale contrast-125 opacity-80 hover:opacity-100 transition-opacity duration-700">
              <MapContainer center={position} zoom={16} scrollWheelZoom={false} style={{ height: '100%', width: '100%' }}>
                <TileLayer
                  attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                  url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />
                <Marker position={position}>
                  <Popup>
                    <div className="font-serif p-2">
                      <h4 className="font-bold text-peacock-blue text-sm">SheMor Rentals</h4>
                      <p className="text-[10px] leading-tight mt-1">Best Lehenga Rental Collection | Indo Western | Suits</p>
                      <p className="text-[10px] text-peacock-blue/60 mt-1">Bhimganj Mandi, Kota</p>
                      <a href="https://share.google/P8557RbggYbAzGpA3" target="_blank" className="text-gold-luxury text-[10px] font-bold uppercase mt-3 block border-t border-gold-luxury/20 pt-2">Get Directions</a>
                    </div>
                  </Popup>
                </Marker>
              </MapContainer>
            </div>
            <div className="absolute -top-12 -right-12 w-1/2 h-1/2 border-2 border-gold-luxury/20 rounded-3xl -z-0"></div>
            <div className="absolute -bottom-8 -left-8 w-1/3 h-1/3 bg-sand/10 rounded-full blur-3xl -z-0"></div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const InstagramCTA = () => {
  return (
    <section className="py-32 bg-peacock-blue overflow-hidden relative">
      <div className="absolute inset-0 opacity-10">
        <svg width="100%" height="100%" className="text-white">
          <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="0.5"/>
          </pattern>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>
      
      <div className="max-w-4xl mx-auto px-8 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
        >
          <span className="text-gold-luxury font-cinzel text-[10px] tracking-[0.4em] mb-6 block font-bold uppercase">Stay Connected</span>
          <h2 className="text-4xl md:text-6xl font-serif text-white mb-8 leading-tight">
            Follow Our <span className="editorial-text italic text-gold-luxury">Journey</span>
          </h2>
          <p className="text-white/60 text-lg mb-12 max-w-2xl mx-auto">
            Follow us on Instagram for the latest collection drops, behind-the-scenes looks, and exclusive updates.
          </p>
          <a 
            href={INSTAGRAM_URL} 
            target="_blank"
            className="inline-flex items-center gap-4 px-12 py-5 bg-gold-luxury text-white rounded-full font-bold uppercase tracking-widest transition-transform hover:scale-105 active:scale-95 shadow-2xl"
          >
            <Instagram size={24} />
            Follow @{INSTAGRAM_HANDLE}
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default function App() {
  const [isHeroInView, setIsHeroInView] = useState(true);
  const heroRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => setIsHeroInView(entry.isIntersecting),
      { threshold: 0.5 }
    );
    if (heroRef.current) observer.observe(heroRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div className={`bg-cream ${isHeroInView ? 'letterbox-active' : ''}`}>
      <CustomCursor />
      <Navbar />
      <div ref={heroRef}>
        <Hero />
      </div>
      <SectionDivider />
      <BrandStory />
      <SectionDivider />
      <ProductGrid />
      <SectionDivider />
      <BentoCollections />
      <SectionDivider />
      <InStoreServices />
      <SectionDivider />
      <InstagramSection />
      <SectionDivider />
      <VisitUs />
      <SectionDivider />
      <SocialProof />
      <SectionDivider />
      <FAQSection />
      <SectionDivider />
      <InstagramCTA />
      <SectionDivider />
      <Footer />
      <FloatingActions />
    </div>
  );
}
