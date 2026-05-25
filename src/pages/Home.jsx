import { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform, useInView, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { config } from '../data/config';
import { Star, ChevronRight, Award, Sparkles, Image as ImageIcon, ArrowRight } from 'lucide-react';
import SpotlightCard from '../components/SpotlightCard';
import MagneticButton from '../components/MagneticButton';
import ScrambleText from '../components/ScrambleText';

const fadeUp = { hidden: { opacity: 0, y: 40 }, visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } } };
const stagger = { visible: { transition: { staggerChildren: 0.2 } } };

// ===== 21st.dev Patterns =====

// Component 1: Animated Counter Layer
const Counter = ({ from = 0, to, duration = 2, decimals = 0 }) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -100px 0px" });
  const [displayValue, setDisplayValue] = useState(from);

  useEffect(() => {
    if (inView) {
      let startTimestamp = null;
      const step = (timestamp) => {
        if (!startTimestamp) startTimestamp = timestamp;
        const progress = Math.min((timestamp - startTimestamp) / (duration * 1000), 1);
        const ease = 1 - Math.pow(1 - progress, 4); // easeOutQuart
        setDisplayValue(from + ease * (to - from));
        if (progress < 1) window.requestAnimationFrame(step);
      };
      window.requestAnimationFrame(step);
    }
  }, [inView, from, to, duration]);

  return <span ref={ref}>{decimals ? displayValue.toFixed(decimals) : Math.floor(displayValue).toLocaleString()}</span>;
};

// Video Parallax Logic
const FRAME_COUNT = 151;
const getFramePath = (index) => `/frames/ezgif-frame-${index.toString().padStart(3, '0')}.jpg`;

function preloadImages(frameCount, getPath) {
  const images = [];
  for (let i = 1; i <= frameCount; i++) {
    const img = new Image();
    img.src = getPath(i);
    images.push(img);
  }
  return images;
}

function drawCover(ctx, img, cw, ch) {
  if (!img) return;
  const iRatio = img.width / img.height;
  const cRatio = cw / ch;
  let w, h, x, y;
  if (cRatio > iRatio) {
      w = cw;
      h = w / iRatio;
  } else {
      h = ch;
      w = h * iRatio;
  }
  x = (cw - w) / 2;
  y = (ch - h) / 2;
  ctx.drawImage(img, x, y, w, h);
}

const ParallaxHero = () => {
  const containerRef = useRef(null);
  const canvasRef = useRef(null);
  const [images, setImages] = useState([]);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  useEffect(() => {
    const imgs = preloadImages(FRAME_COUNT, getFramePath);
    setImages(imgs);
    
    imgs[0].onload = () => {
      const canvas = canvasRef.current;
      if (canvas && imgs[0]) {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
        drawCover(canvas.getContext('2d'), imgs[0], canvas.width, canvas.height);
      }
    };

    const handleResize = () => {
      const canvas = canvasRef.current;
      if (canvas && imgs[0]) {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Block 1
  const text1Display = useTransform(scrollYProgress, (val) => val > 0.2 ? "none" : "flex");
  const text1Opacity = useTransform(scrollYProgress, [0, 0.1, 0.18, 0.2], [1, 1, 0, 0]);
  const text1Y = useTransform(scrollYProgress, [0, 0.2], [0, -150]);
  
  // Block 2
  const text2Display = useTransform(scrollYProgress, (val) => (val > 0.2 && val < 0.6) ? "flex" : "none");
  const text2Opacity = useTransform(scrollYProgress, [0.2, 0.3, 0.5, 0.6], [0, 1, 1, 0]);
  const text2Y = useTransform(scrollYProgress, [0.2, 0.4, 0.5, 0.6], [150, 0, 0, -150]);
  
  // Block 3
  const text3Display = useTransform(scrollYProgress, (val) => val > 0.6 ? "flex" : "none");
  const text3Opacity = useTransform(scrollYProgress, [0.6, 0.75, 1], [0, 1, 1]);
  const text3Y = useTransform(scrollYProgress, [0.6, 0.75, 1], [150, 0, 0]);

  // Update canvas on scroll
  useEffect(() => {
    return scrollYProgress.onChange((latest) => {
      const idx = Math.min(FRAME_COUNT - 1, Math.floor(latest * FRAME_COUNT));
      const canvas = canvasRef.current;
      if (canvas && images[idx]) {
        drawCover(canvas.getContext('2d'), images[idx], canvas.width, canvas.height);
      }
    });
  }, [scrollYProgress, images]);

  return (
    <div ref={containerRef} className="relative h-[600vh] bg-background">
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        {/* Canvas displaying frames */}
        <canvas ref={canvasRef} className="w-full h-full object-cover opacity-60 block"></canvas>
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-background/30" />
        
        {/* Scroll-Triggered Typography layers */}
        <div className="absolute inset-0 flex flex-col items-center justify-center p-8 text-center pointer-events-none">
          
          <motion.div style={{ display: text1Display, opacity: text1Opacity, y: text1Y }} className="absolute flex-col items-center">
            <h1 className="text-4xl md:text-7xl font-serif text-white uppercase tracking-widest leading-tight mb-6">
              {config.business.name.split(' ')[0]} <span className="text-primary">{config.business.name.split(' ').slice(1).join(' ')}</span>
            </h1>
            <p className="text-textMuted tracking-[0.3em] uppercase text-sm border-b border-primary/30 pb-2">Experience The Process</p>
          </motion.div>
          
          <motion.div style={{ display: text2Display, opacity: text2Opacity, y: text2Y }} className="absolute flex-col items-center">
             <h2 className="text-3xl md:text-5xl font-serif text-white tracking-widest max-w-3xl font-light leading-relaxed">
               Every detail calculated.<br/><span className="italic text-primary">Every shadow refined.</span>
             </h2>
          </motion.div>
          
          <motion.div style={{ display: text3Display, opacity: text3Opacity, y: text3Y }} className="absolute flex-col items-center pointer-events-auto">
             <h2 className="text-4xl md:text-6xl font-serif text-white tracking-wider max-w-3xl leading-tight mb-10">Elite Artistry.<br/>Permanent Legacy.</h2>
             <div className="flex space-x-6">
              <MagneticButton>
                <Link to="/contact" className="block px-10 py-4 bg-primary text-background font-bold uppercase tracking-widest text-xs hover:bg-white transition-all shadow-[0_0_20px_rgba(245,158,11,0.3)]">
                  Book Session
                </Link>
              </MagneticButton>
            </div>
          </motion.div>

        </div>
      </div>
    </div>
  );
};

const FAQAccordion = ({ faq, index }) => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <motion.div 
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ delay: index * 0.1 }}
      className="bg-background border border-white/5 p-8 hover:border-primary/30 transition-colors group cursor-pointer"
      onClick={() => setIsOpen(!isOpen)}
    >
      <div className="flex justify-between items-center">
         <h4 className="text-xl font-serif text-white flex items-center group-hover:text-primary transition-colors">
            <span className="text-primary mr-4 opacity-50 text-sm font-sans tracking-widest">0{index+1}</span>
            {faq.question}
         </h4>
         <div className="text-primary mr-2">
            <ChevronRight size={24} className={`transition-transform duration-300 ${isOpen ? "rotate-90" : "rotate-0"}`} />
         </div>
      </div>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden"
          >
             <p className="text-textMuted leading-relaxed pl-[42px] font-light mt-4 pt-4 border-t border-white/5">{faq.answer}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default function Home() {
  return (
    <div>
      <ParallaxHero />

      {/* Component 1 Integration: Stats / Counter Bar */}
      <section className="py-16 border-y border-white/5 bg-surface/50 relative z-10 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-center items-center md:space-x-32 space-y-12 md:space-y-0">
          <div className="flex items-center space-x-6">
            <div className="flex text-primary">
              <Star size={32} fill="currentColor" />
            </div>
            <div>
              <p className="text-4xl font-serif text-white flex items-center">
                <Counter from={0} to={Number(config.business.rating)} decimals={1} duration={2.5} />
                <span className="text-2xl text-primary ml-1">/</span><span className="text-2xl text-textMuted">5</span>
              </p>
              <p className="text-sm text-textMuted tracking-[0.2em] uppercase mt-1">Based on <Counter from={0} to={parseFloat(config.business.reviewCount.replace(/,/g, ''))} duration={3} /> Reviews</p>
            </div>
          </div>
          <div className="hidden md:block w-px h-20 bg-gradient-to-b from-transparent via-white/20 to-transparent" />
          <div className="flex items-center space-x-6">
            <Award size={48} className="text-primary" strokeWidth={1} />
            <div>
              <p className="text-4xl font-serif text-white">{config.business.established}</p>
              <p className="text-sm text-textMuted tracking-[0.2em] uppercase mt-1">Experience & Excellence</p>
            </div>
          </div>
        </div>
      </section>

      {/* Component 2 Integration: Featured Services via Spotlight Cards */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 bg-background relative z-10">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={stagger} className="text-center mb-16">
          <motion.h2 variants={fadeUp} className="text-primary text-sm font-bold uppercase tracking-[0.2em] mb-4">Masterful Artistry</motion.h2>
          <motion.h3 variants={fadeUp} className="text-4xl md:text-6xl font-serif text-white"><ScrambleText text="Our Specialties" /></motion.h3>
        </motion.div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {config.services.slice(0, 3).map((service, index) => (
            <motion.div 
               initial={{ opacity: 0, y: 30 }} 
               whileInView={{ opacity: 1, y: 0 }} 
               viewport={{ once: true, margin: "-50px" }} 
               transition={{ delay: index * 0.2 }}
               key={index} 
               className="h-full"
            >
              <SpotlightCard className="h-full p-12">
                <h4 className="text-2xl font-serif text-white mb-4 group-hover:text-primary transition-colors">{service}</h4>
                <p className="text-textMuted mb-8 leading-relaxed font-light">Expert execution with impeccable detail. Focused entirely on translating your narrative into premium art.</p>
                <Link to="/services" className="text-xs font-bold text-white tracking-[0.2em] uppercase flex items-center hover:text-primary transition-colors w-max">
                  Discover More <ChevronRight size={14} className="ml-2 transition-transform group-hover:translate-x-1" />
                </Link>
              </SpotlightCard>
            </motion.div>
          ))}
        </div>
        
        <div className="text-center mt-16">
          <Link to="/services" className="inline-block border-b border-primary text-primary pb-2 font-bold uppercase tracking-widest text-xs hover:text-white hover:border-white transition-colors">
            View Complete Directory
          </Link>
        </div>
      </section>

      {/* AI Virtual Try-On Section */}
      <section className="py-24 border-t border-white/5 bg-background relative z-10 overflow-hidden">
        {/* Decorative background glow */}
        <div className="absolute right-0 top-1/2 -translate-y-1/2 w-96 h-96 bg-primary/5 rounded-full filter blur-[120px] pointer-events-none" />
        <div className="absolute left-10 bottom-10 w-64 h-64 bg-primary/5 rounded-full filter blur-[100px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
            
            {/* Text Content Column */}
            <div className="lg:col-span-6 space-y-8">
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-50px" }}
                variants={stagger}
              >
                <motion.span variants={fadeUp} className="text-primary text-sm font-bold uppercase tracking-[0.2em] mb-4 block">Next-Gen Visualization</motion.span>
                <motion.h2 variants={fadeUp} className="text-4xl md:text-5xl font-serif text-white mb-6 uppercase tracking-wider leading-tight">
                  AI Virtual <br />
                  <span className="text-primary">Try-On Experience</span>
                </motion.h2>
                <motion.p variants={fadeUp} className="text-textMuted text-lg font-light leading-relaxed mb-6">
                  Visualize your custom ink on your body before booking your session. Our advanced neural rendering engine maps designs perfectly to your skin.
                </motion.p>
              </motion.div>

              <div className="space-y-4">
                <motion.div
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  variants={stagger}
                >
                  <motion.div variants={fadeUp} className="flex items-start space-x-4 mb-6">
                    <div className="p-2 bg-white/5 border border-white/10 text-primary mt-1">
                      <Sparkles size={16} />
                    </div>
                    <div>
                      <h4 className="text-white font-serif text-lg font-semibold mb-1">Curation & Topology Mapping</h4>
                      <p className="text-textMuted text-sm font-light leading-relaxed">
                        Conforms the tattoo curves automatically to match your body part's exact structure, shadows, and contours.
                      </p>
                    </div>
                  </motion.div>

                  <motion.div variants={fadeUp} className="flex items-start space-x-4">
                    <div className="p-2 bg-white/5 border border-white/10 text-primary mt-1">
                      <ImageIcon size={16} />
                    </div>
                    <div>
                      <h4 className="text-white font-serif text-lg font-semibold mb-1">Precision Design Isolation</h4>
                      <p className="text-textMuted text-sm font-light leading-relaxed">
                        Intelligently extracts tattoo designs from any image background or existing photo of ink.
                      </p>
                    </div>
                  </motion.div>
                </motion.div>
              </div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4 }}
                className="pt-4"
              >
                <MagneticButton>
                  <Link
                    to="/virtual-try-on"
                    className="inline-flex items-center px-10 py-5 bg-primary text-background font-bold uppercase tracking-widest text-xs hover:bg-white transition-all shadow-[0_0_20px_rgba(245,158,11,0.2)]"
                  >
                    Try On Your Design <ArrowRight size={14} className="ml-3" />
                  </Link>
                </MagneticButton>
              </motion.div>
            </div>

            {/* Interactive Visual Graphic Column */}
            <div className="lg:col-span-6 relative">
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 1 }}
                className="relative mx-auto max-w-[450px]"
              >
                {/* Visual Canvas Representation */}
                <div className="border border-white/10 bg-surface/50 p-6 aspect-[4/5] relative flex flex-col justify-between overflow-hidden shadow-2xl group">
                  <div className="absolute inset-0 bg-gradient-to-tr from-primary/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
                  
                  {/* Grid Lines */}
                  <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:30px_30px]" />
                  
                  {/* Glowing Box Corners */}
                  <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-primary/40" />
                  <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-primary/40" />
                  <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-primary/40" />
                  <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-primary/40" />
                  
                  {/* Mock Before / After Demo Elements */}
                  <div className="relative z-10 flex justify-between items-center text-white/50 text-[10px] tracking-widest uppercase">
                    <span>Try-on Engine v3.1</span>
                    <span className="flex items-center gap-1"><span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping" /> Real-time</span>
                  </div>

                  <div className="relative z-10 my-auto flex flex-col items-center justify-center space-y-6 w-full px-4">
                    <div className="flex gap-4 items-center justify-center w-full">
                      {/* Left: Canvas Image Box */}
                      <div className="w-32 h-32 border border-white/10 bg-background/80 overflow-hidden relative group/item">
                        <img 
                          src="/try_on_example/BodyPart.jpeg" 
                          alt="Skin Canvas" 
                          className="w-full h-full object-cover transition-all duration-500" 
                        />
                        <div className="absolute bottom-2 left-1/2 -translate-x-1/2 bg-background/90 px-2 py-0.5 text-[8px] text-white uppercase tracking-wider border border-white/10 whitespace-nowrap">
                          01. Skin Canvas
                        </div>
                      </div>

                      {/* Plus icon */}
                      <span className="text-primary text-xl font-light">+</span>

                      {/* Right: Tattoo Image Box */}
                      <div className="w-32 h-32 border border-white/10 bg-background/80 overflow-hidden relative group/item">
                        <img 
                          src="/try_on_example/InkDesign.jpg" 
                          alt="Tattoo Design" 
                          className="w-full h-full object-cover bg-white p-1" 
                        />
                        <div className="absolute bottom-2 left-1/2 -translate-x-1/2 bg-background/90 px-2 py-0.5 text-[8px] text-white uppercase tracking-wider border border-white/10 whitespace-nowrap">
                          02. Tattoo Design
                        </div>
                      </div>
                    </div>

                    {/* Arrow down */}
                    <div className="text-primary animate-bounce">↓</div>

                    {/* Composite result preview */}
                    <div className="w-full max-w-[360px] aspect-[4/3] border border-primary/30 bg-background flex flex-col items-center justify-center relative overflow-hidden group-hover:border-primary transition-colors shadow-[0_0_30px_rgba(245,158,11,0.15)]">
                      <img 
                        src="/try_on_example/output.png" 
                        alt="Blended Result" 
                        className="w-full h-full object-cover" 
                      />
                      
                      {/* Overlay text */}
                      <div className="absolute top-3 left-3 bg-background/80 backdrop-blur-sm border border-primary/30 px-2 py-1 text-[8px] text-primary uppercase tracking-widest font-semibold flex items-center gap-1">
                        <Sparkles size={10} /> AI Blend Complete
                      </div>
                      
                      {/* Scanning line effect */}
                      <div className="absolute top-0 left-0 w-full h-0.5 bg-gradient-to-r from-transparent via-primary/50 to-transparent animate-scan" />
                    </div>
                  </div>

                  <div className="relative z-10 flex justify-between items-center text-[9px] text-textMuted tracking-wider uppercase">
                    <span>Gemini 3.1 Flash Image</span>
                    <span className="text-primary font-semibold">Neural Blend</span>
                  </div>
                </div>
              </motion.div>
            </div>

          </div>
        </div>
      </section>

      {/* Component 3 Integration: Infinite Scrolling Marquee */}
      <section className="pt-24 pb-32 bg-surface text-center relative z-10 overflow-hidden">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-16">
          <h2 className="text-primary text-sm font-bold uppercase tracking-[0.2em] mb-4">Client Expressions</h2>
          <h3 className="text-4xl md:text-5xl font-serif text-white"><ScrambleText text="The Reputation" /></h3>
        </div>

        {/* Marquee Wrapper */}
        <div className="relative flex overflow-x-hidden group">
          {/* Edge gradients to mask entry/exit */}
          <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-surface to-transparent z-20 pointer-events-none" />
          <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-surface to-transparent z-20 pointer-events-none" />
          
          {/* Animated Track Container */}
          <div className="flex animate-marquee hover:[animation-play-state:paused] whitespace-nowrap min-w-full z-10 space-x-8 pr-8">
             {/* Duplicate Array logic so it perfectly seamlessly loops */}
             {[...config.reviews, ...config.reviews, ...config.reviews].map((rev, index) => (
              <div 
                key={index} 
                className="p-10 w-[450px] bg-background border border-white/5 inline-flex flex-col items-center justify-center relative cursor-pointer hover:border-white/20 transition-colors"
                style={{ whiteSpace: 'normal' }}
              >
                <div className="flex justify-center text-primary mb-6">
                  {[...Array(5)].map((_, i) => <Star key={i} size={14} fill="currentColor" />)}
                </div>
                <p className="text-white relative z-10 italic text-lg leading-relaxed font-light">"{rev.text}"</p>
                <p className="text-textMuted text-xs mt-6 uppercase tracking-[0.2em] font-semibold">— {rev.author}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Component 4 Integration: Meet The Artists */}
      <section className="py-24 border-y border-white/5 bg-background relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={stagger} className="text-center mb-16">
            <motion.h2 variants={fadeUp} className="text-primary text-sm font-bold uppercase tracking-[0.2em] mb-4">The Talent</motion.h2>
            <motion.h3 variants={fadeUp} className="text-4xl md:text-5xl font-serif text-white"><ScrambleText text="Meet Our Artists" /></motion.h3>
          </motion.div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8">
            {config.artists.map((artist, index) => (
              <motion.div 
                 initial={{ opacity: 0, scale: 0.95 }}
                 whileInView={{ opacity: 1, scale: 1 }}
                 viewport={{ once: true, margin: "-50px" }}
                 transition={{ delay: index * 0.2, duration: 0.5 }}
                 key={index} 
                 className="group cursor-pointer"
              >
                <div className="relative overflow-hidden aspect-[3/4] border border-white/5 bg-surface mb-6">
                  <img src={artist.image} alt={artist.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 group-hover:opacity-75" />
                  <div className="absolute inset-0 border-4 border-transparent group-hover:border-primary/20 transition-colors pointer-events-none" />
                </div>
                <div className="text-center">
                  <h4 className="text-2xl font-serif text-white mb-2 group-hover:text-primary transition-colors">{artist.name}</h4>
                  <p className="text-textMuted text-xs font-bold uppercase tracking-[0.2em]">{artist.specialty}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Component 5 Integration: FAQ */}
      <section className="py-24 bg-surface text-center relative z-10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-left">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="text-center mb-16">
            <motion.h2 variants={fadeUp} className="text-primary text-sm font-bold uppercase tracking-[0.2em] mb-4">Need to Know</motion.h2>
            <motion.h3 variants={fadeUp} className="text-4xl md:text-5xl font-serif text-white"><ScrambleText text="Frequently Asked" /></motion.h3>
          </motion.div>
          
          <div className="space-y-4">
            {config.faqs.map((faq, index) => (
              <FAQAccordion key={index} faq={faq} index={index} />
            ))}
          </div>
        </div>
      </section>

    </div>
  );
}
