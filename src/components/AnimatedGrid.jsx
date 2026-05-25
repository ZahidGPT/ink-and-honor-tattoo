import { motion } from 'framer-motion';

export default function AnimatedGrid() {
  return (
    <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
       {/* Panning Grid */}
       <motion.div 
         animate={{ backgroundPosition: ["0px 0px", "60px 60px"] }}
         transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
         className="absolute inset-[-100%] md:inset-0 opacity-[0.03]"
         style={{
           backgroundImage: `
              linear-gradient(to right, rgba(255, 255, 255, 1) 1px, transparent 1px),
              linear-gradient(to bottom, rgba(255, 255, 255, 1) 1px, transparent 1px)
           `,
           backgroundSize: '60px 60px'
         }}
       />
       {/* Opposing glowing dots */}
       <motion.div 
         animate={{ backgroundPosition: ["60px 60px", "0px 0px"] }}
         transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
         className="absolute inset-[-100%] md:inset-0 opacity-[0.15]"
         style={{
           backgroundImage: 'radial-gradient(circle at center, rgba(245, 158, 11, 1) 1.5px, transparent 1.5px)',
           backgroundSize: '60px 60px'
         }}
       />
       {/* Radial masking vignette */}
       <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,#09090b_85%)]" />
    </div>
  );
}
