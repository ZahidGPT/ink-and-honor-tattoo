import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { config } from '../data/config';
import ScrambleText from '../components/ScrambleText';
import AnimatedGrid from '../components/AnimatedGrid';

// Map generic image URLs to fully formatted portfolio records
const portfolioData = config.images.gallery.map((url, index) => {
  const titles = ["Hyper Realism Detail", "Delicate Scripting", "Traditional Sleeve Flow", "Geometric Dot Matrix", "Bio-Mechanical Sketch", "Fluid Micro-Realism"];
  const categories = ["Black & Grey", "Fine Line", "American Traditional", "Sacred Geometry", "Illustrative", "Micro Tattoo"];
  return {
    url,
    title: titles[index % titles.length],
    category: categories[index % categories.length]
  };
});

const StackedCard = ({ item, index, totalCards }) => {
  const containerRef = useRef(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  // Calculate parallax decay physics for the z-stack illusion
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.82]); 
  const y = useTransform(scrollYProgress, [0, 1], [0, -40]);
  const overlayOpacity = useTransform(scrollYProgress, [0, 1], [0, 0.85]);

  return (
    <div ref={containerRef} className="h-screen w-full flex items-center justify-center sticky top-0 px-4 md:px-8">
      <motion.div 
        style={{ scale, y, transformOrigin: 'top' }}
        className="w-full max-w-6xl h-[70vh] md:h-[80vh] bg-background overflow-hidden shadow-[0_0_50px_rgba(0,0,0,0.4)] relative border border-white/5"
      >
        <img src={item.url} alt={item.title} className="w-full h-full object-cover relative z-0" />
        <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-transparent to-transparent z-10" />
        <div className="absolute bottom-0 left-0 p-8 md:p-16 z-20">
           <p className="text-primary font-bold uppercase tracking-[0.3em] mb-4 text-xs md:text-sm">{item.category}</p>
           <h2 className="text-4xl md:text-6xl font-serif text-white">{item.title}</h2>
        </div>
        
        {/* Ambient Occlusion Mask */}
        <motion.div style={{ opacity: overlayOpacity }} className="absolute inset-0 bg-background pointer-events-none z-30" />
      </motion.div>
    </div>
  );
};

export default function Portfolio() {
  return (
    <div className="bg-transparent min-h-screen relative text-textMain">
      <AnimatedGrid />
      
      {/* Header */}
      <div className="pt-32 pb-16 text-center px-4 max-w-4xl mx-auto">
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif text-white mb-6 uppercase tracking-wider relative z-10">
          <ScrambleText text="The Portfolio" speed={40} delay={100} />
        </h1>
        <p className="text-textMuted text-lg leading-relaxed max-w-xl mx-auto font-light mb-8 pt-4">
          A definitive collection of our finest pieces. Scroll down to explore our mastery of contrast, form, and composition.
        </p>
      </div>

      {/* Stacked Cards Layout */}
      <div className="relative pb-32">
        {portfolioData.map((item, index) => (
          <StackedCard key={index} item={item} index={index} totalCards={portfolioData.length} />
        ))}
      </div>

    </div>
  );
}
