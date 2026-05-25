import { motion } from 'framer-motion';
import { config } from '../data/config';
import { ShieldCheck, Heart, Droplets } from 'lucide-react';
import AnimatedGrid from '../components/AnimatedGrid';
import ScrambleText from '../components/ScrambleText';
import SpotlightCard from '../components/SpotlightCard';
import Counter from '../components/Counter';
import MagneticButton from '../components/MagneticButton';
import { Link } from 'react-router-dom';

const fadeUp = { hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6 } } };
const stagger = { visible: { transition: { staggerChildren: 0.15 } } };

export default function About() {
  return (
    <div className="pt-32 pb-32 min-h-screen overflow-hidden relative bg-transparent text-textMain">
      <AnimatedGrid />
      
      {/* 1. Hero / History */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-10 relative z-10 mb-32">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger}>
            <motion.h2 variants={fadeUp} className="text-primary text-sm font-bold uppercase tracking-[0.2em] mb-4">The Legacy</motion.h2>
            <motion.h1 variants={fadeUp} className="text-5xl md:text-7xl font-serif text-white mb-8"><ScrambleText text="The Studio" speed={40} delay={100} /></motion.h1>
            <motion.p variants={fadeUp} className="text-xl text-textMuted mb-6 leading-relaxed">
              Established {config.business.established} ago, {config.business.name} is a sanctuary for self-expression. Voted highest in the region with an unshakeable <span className="text-white font-serif">{config.business.rating}</span> rating.
            </motion.p>
            <motion.p variants={fadeUp} className="text-lg text-textMuted mb-12 leading-relaxed font-light">
              Our award-winning artists combine traditional foundation with modern innovation, ensuring every client leaves with a piece they are proud to wear for life. From the moment you step in, you are greeted with a sterile, professional, and uncompromising environment.
            </motion.p>
            
            <motion.div variants={fadeUp} className="flex gap-12 mt-8">
              <div>
                <h4 className="text-4xl font-serif text-white mb-2"><Counter to={15} duration={2} />+</h4>
                <p className="text-xs uppercase tracking-widest text-textMuted font-bold">Years Active</p>
              </div>
              <div className="w-px h-16 bg-white/10" />
              <div>
                <h4 className="text-4xl font-serif text-white mb-2"><Counter to={50} duration={3} />k+</h4>
                <p className="text-xs uppercase tracking-widest text-textMuted font-bold">Tattoos Completed</p>
              </div>
            </motion.div>
          </motion.div>
          
          <motion.div initial={{ opacity: 0, x: 50 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }} className="relative h-[700px] border border-white/5 bg-surface rounded-sm overflow-hidden">
            <img src={config.images.about} alt="Studio interior" className="w-full h-full object-cover opacity-80" />
            <div className="absolute inset-0 bg-gradient-to-tr from-background/90 via-transparent to-transparent" />
            
            {/* Hovering Glass Stats */}
             <div className="absolute bottom-10 left-10 bg-background/50 backdrop-blur-md border border-white/10 p-8 flex flex-col items-center justify-center font-bold">
               <span className="text-5xl font-serif text-primary"><Counter to={Number(config.business.rating)} decimals={1} duration={2.5}/></span>
               <span className="uppercase tracking-[0.2em] text-[10px] mt-3 text-center text-white leading-tight opacity-70">Average<br/>Star Rating</span>
            </div>
          </motion.div>
        </div>
      </div>

      {/* 2. Visual Marquee Strip */}
      <div className="relative w-full py-6 mt-16 bg-surface/30 border-y border-white/5 overflow-hidden mb-32 z-10 flex flex-col items-center justify-center">
         <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-background to-transparent z-20 pointer-events-none" />
         <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-background to-transparent z-20 pointer-events-none" />
         
         <div className="flex animate-marquee hover:[animation-play-state:paused] space-x-6 min-w-full">
            {[...config.images.gallery, ...config.images.gallery, ...config.images.gallery].map((url, i) => (
               <img key={i} src={url} className="h-64 md:h-80 w-auto object-cover opacity-30 grayscale hover:grayscale-0 hover:opacity-100 transition-all duration-700 cursor-crosshair border border-white/5 shadow-xl" />
            ))}
         </div>
      </div>

      {/* 3. The Philosophy (Bento Spotlights) */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 mb-32">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-50px" }} variants={stagger} className="text-center mb-16">
          <motion.h2 variants={fadeUp} className="text-primary text-sm font-bold uppercase tracking-[0.2em] mb-4">Our Standards</motion.h2>
          <motion.h3 variants={fadeUp} className="text-4xl md:text-5xl font-serif text-white">The Core Philosophy</motion.h3>
        </motion.div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
           <SpotlightCard className="p-10 h-full flex flex-col justify-center">
              <ShieldCheck className="text-primary mb-6" size={40} strokeWidth={1.5} />
              <h4 className="text-2xl font-serif text-white mb-4">Surgical Precision</h4>
              <p className="text-textMuted font-light leading-relaxed">Operating above hospital-grade sterility. Your safety is our absolute baseline, everything else is secondary.</p>
           </SpotlightCard>
           <SpotlightCard className="p-10 h-full flex flex-col justify-center">
              <Droplets className="text-primary mb-6" size={40} strokeWidth={1.5} />
              <h4 className="text-2xl font-serif text-white mb-4">Premium Pigment</h4>
              <p className="text-textMuted font-light leading-relaxed">We source exclusively from carbon-based, highly saturated organic inks designed to bypass ultraviolet fading over decades.</p>
           </SpotlightCard>
           <SpotlightCard className="p-10 h-full flex flex-col justify-center">
              <Heart className="text-primary mb-6" size={40} strokeWidth={1.5} />
              <h4 className="text-2xl font-serif text-white mb-4">Inclusive Canvas</h4>
              <p className="text-textMuted font-light leading-relaxed">Art belongs to all skin types and tones. We cultivate a non-judgmental environment prioritizing physical and mental comfort.</p>
           </SpotlightCard>
        </div>
      </div>

      {/* 4. Meet the Artists */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center pb-20 mt-32">
         <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-50px" }} variants={stagger} className="mb-16">
          <motion.h2 variants={fadeUp} className="text-primary text-sm font-bold uppercase tracking-[0.2em] mb-4">The Talent</motion.h2>
          <motion.h3 variants={fadeUp} className="text-4xl md:text-5xl font-serif text-white">Resident Artists</motion.h3>
        </motion.div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {config.artists.map((artist, index) => (
              <motion.div 
                 initial={{ opacity: 0, scale: 0.95 }}
                 whileInView={{ opacity: 1, scale: 1 }}
                 viewport={{ once: true, margin: "-50px" }}
                 transition={{ delay: index * 0.2, duration: 0.5 }}
                 key={index} 
                 className="group cursor-pointer text-left"
              >
                <div className="relative overflow-hidden aspect-[3/4] border border-white/5 bg-surface mb-6">
                  <img src={artist.image} alt={artist.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 group-hover:opacity-75 grayscale group-hover:grayscale-0" />
                  <div className="absolute inset-0 border-4 border-transparent group-hover:border-primary/30 transition-colors pointer-events-none" />
                </div>
                <div>
                  <h4 className="text-3xl font-serif text-white mb-2 group-hover:text-primary transition-colors">{artist.name}</h4>
                  <p className="text-textMuted text-sm font-bold uppercase tracking-[0.2em] opacity-80">{artist.specialty}</p>
                </div>
              </motion.div>
            ))}
        </div>
        
        <div className="mt-20 flex justify-center">
           <MagneticButton>
              <Link to="/contact" className="block px-10 py-5 bg-primary text-background font-bold tracking-widest text-sm uppercase hover:bg-white transition-colors duration-300">
                Book a Consultation
              </Link>
            </MagneticButton>
        </div>
      </div>
    </div>
  );
}
