import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { config } from '../data/config';
import { Sparkles, ArrowUpRight } from 'lucide-react';
import SpotlightCard from '../components/SpotlightCard';
import AnimatedGrid from '../components/AnimatedGrid';

const fadeUp = { hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6 } } };

export default function Services() {
  const [hoveredIndex, setHoveredIndex] = useState(null);

  return (
    <div className="pt-20 pb-32 relative text-textMain min-h-screen">
      <AnimatedGrid />
      {/* Hero Auroral Header */}
      <div className="relative bg-surface border-b border-white/5 mb-16 overflow-hidden min-h-[40vh] flex items-center justify-center">
        
        {/* Animated Aurora Background */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden mix-blend-screen opacity-60">
          <motion.div 
            animate={{ rotate: 360, scale: [1, 1.1, 1] }} 
            transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
            className="absolute -top-[50%] -left-[10%] w-[100vw] sm:w-[60vw] h-[100vw] sm:h-[60vw] rounded-full bg-primary/10 blur-[100px] md:blur-[140px]" 
          />
          <motion.div 
            animate={{ x: [0, 50, 0], y: [0, -50, 0] }} 
            transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -bottom-[20%] -right-[10%] w-[80vw] sm:w-[50vw] h-[80vw] sm:h-[50vw] rounded-full bg-orange-600/10 blur-[90px] md:blur-[120px]" 
          />
        </div>

        <motion.div initial="hidden" animate="visible" variants={{ visible: { transition: { staggerChildren: 0.1 } } }} className="max-w-7xl mx-auto relative z-10 px-4 text-center py-20">
          <motion.p variants={fadeUp} className="text-primary text-sm font-bold uppercase tracking-[0.3em] mb-4">Complete Directory</motion.p>
          <motion.h1 variants={fadeUp} className="text-5xl md:text-7xl lg:text-8xl font-serif text-white mb-6 uppercase tracking-wider">Our <span className="italic">Services</span></motion.h1>
          <motion.p variants={fadeUp} className="text-xl text-textMuted max-w-2xl mx-auto font-light leading-relaxed">
            From hyper-realism to intricate minimalism, we provide elite custom body art tailored precisely to your anatomy.
          </motion.p>
        </motion.div>
      </div>

      {/* Modern Bento Grid Layout */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-[250px]">
          {config.services.map((service, index) => {
            // Logic to make every nth item span thicker columns for a beautiful Bento look
            const isWide = index === 0 || index === 5 || index === 8 || index === 13;
            const isTall = index === 3 || index === 10;
            
            return (
              <motion.div 
                 initial={{ opacity: 0, y: 30 }}
                 whileInView={{ opacity: 1, y: 0 }}
                 viewport={{ once: true, margin: "-50px" }}
                 transition={{ delay: (index % 6) * 0.1 }}
                 key={index} 
                 className={`${isWide ? "md:col-span-2" : "col-span-1"} ${isTall ? "row-span-2" : "row-span-1"}`}
                 onMouseEnter={() => setHoveredIndex(index)}
                 onMouseLeave={() => setHoveredIndex(null)}
              >
                <SpotlightCard className="h-full w-full p-8 flex flex-col justify-end group transition-all" spotlightColor="rgba(245,158,11,0.12)">
                  
                  {/* Decorative Icon */}
                  <div className="mb-auto w-max bg-background/50 border border-white/10 p-3 rounded-full group-hover:bg-primary/20 group-hover:border-primary/50 transition-colors duration-500">
                     <Sparkles className="text-primary opacity-70 group-hover:opacity-100" size={24} />
                  </div>
                  
                  <div className="relative z-10 transform transition-transform duration-500 group-hover:-translate-y-2 mt-6">
                    <h3 className={`font-serif text-white mb-2 leading-tight ${isWide || isTall ? 'text-3xl lg:text-4xl' : 'text-2xl'}`}>{service}</h3>
                    
                    {/* Expandable Details via Framer Motion Layout */}
                    <div className="overflow-hidden">
                       <AnimatePresence>
                          {(hoveredIndex === index) && (
                            <motion.p 
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: "auto" }}
                              exit={{ opacity: 0, height: 0 }}
                              className="text-textMuted text-sm leading-relaxed mt-2"
                            >
                              Painstakingly executed combining industry-leading sterile procedures with the highest tier of aesthetic composition. Book a consultation today to craft your personalized narrative.
                            </motion.p>
                          )}
                       </AnimatePresence>
                    </div>
                  </div>

                  <div className="absolute top-8 right-8 opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-primary">
                    <ArrowUpRight size={28} />
                  </div>
                </SpotlightCard>
              </motion.div>
            );
          })}
         </div>
      </div>
    </div>
  );
}
