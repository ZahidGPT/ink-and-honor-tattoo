import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import MagneticButton from './MagneticButton';
import { config } from '../data/config';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { pathname } = useLocation();
  const isHome = pathname === '/';

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const transparent = isHome && !scrolled && !mobileOpen;
  
  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${transparent ? 'bg-transparent py-6 text-white' : 'bg-background/95 backdrop-blur-md shadow-lg border-b border-surface py-4 text-textMain'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-12">
          <Link to="/" className="font-serif text-2xl md:text-3xl font-bold tracking-wider hover:opacity-80 transition-opacity">
            {config.business.name.split(' ')[0]}<span className="text-primary">{config.business.name.split(' ').slice(1).join(' ')}</span>
          </Link>
          
          <div className="hidden md:flex space-x-8 text-sm font-medium tracking-wide uppercase">
            <Link to="/" className="hover:text-primary transition-colors">Home</Link>
            <Link to="/services" className="hover:text-primary transition-colors">Services</Link>
            <Link to="/portfolio" className="hover:text-primary transition-colors">Portfolio</Link>
            <Link to="/about" className="hover:text-primary transition-colors">About</Link>
            <Link to="/virtual-try-on" className="hover:text-primary transition-colors text-primary border-b border-primary/30 pb-0.5">Try-On</Link>
            <Link to="/contact" className="hover:text-primary transition-colors">Contact</Link>
          </div>
          
          <div className="hidden md:flex items-center">
            <MagneticButton>
              <Link to="/contact" className="block bg-primary hover:bg-white hover:text-background text-background px-6 py-3 rounded-sm font-bold transition-colors uppercase tracking-widest text-xs">
                Book Now
              </Link>
            </MagneticButton>
          </div>

          <button className="md:hidden text-primary" onClick={() => setMobileOpen(!mobileOpen)}>
            {mobileOpen ? <X size={32} /> : <Menu size={32} />}
          </button>
        </div>
      </div>
      
      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div 
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="md:hidden bg-background border-t border-surface absolute top-full left-0 w-full shadow-xl overflow-hidden"
          >
            <div className="flex flex-col space-y-4 px-6 py-6 text-lg uppercase tracking-wider font-semibold">
              <Link to="/" onClick={() => setMobileOpen(false)} className="hover:text-primary cursor-pointer">Home</Link>
              <Link to="/services" onClick={() => setMobileOpen(false)} className="hover:text-primary cursor-pointer">Services</Link>
              <Link to="/portfolio" onClick={() => setMobileOpen(false)} className="hover:text-primary cursor-pointer">Portfolio</Link>
              <Link to="/about" onClick={() => setMobileOpen(false)} className="hover:text-primary cursor-pointer">About</Link>
              <Link to="/virtual-try-on" onClick={() => setMobileOpen(false)} className="text-primary cursor-pointer">Virtual Try-On</Link>
              <Link to="/contact" onClick={() => setMobileOpen(false)} className="hover:text-primary cursor-pointer">Contact</Link>
              <Link to="/contact" onClick={() => setMobileOpen(false)} className="text-primary mt-4 pt-4 border-t border-surface">Book Appointment</Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
