import { motion } from 'framer-motion';
import { config } from '../data/config';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import ScrambleText from '../components/ScrambleText';
import AnimatedGrid from '../components/AnimatedGrid';
import MagneticButton from '../components/MagneticButton';

export default function Contact() {
  return (
    <div className="pt-32 pb-32 min-h-screen relative bg-background overflow-hidden">
      <AnimatedGrid />
      
      <div className="text-center mb-16 px-4 mt-8 relative z-10">
        <h1 className="text-5xl md:text-7xl font-serif text-white mb-6 uppercase tracking-widest"><ScrambleText text="Contact Us" speed={40} delay={100} /></h1>
        <p className="text-textMuted max-w-xl mx-auto text-lg">Ready for your next piece or piercing? Drop us a line, or visit us directly in Orlando.</p>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 relative z-10">
        
        {/* Contact Info */}
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="flex">
          <div className="bg-surface border border-white/5 p-12 w-full flex flex-col justify-center">
            <h3 className="text-3xl font-serif text-white mb-10">Studio Information</h3>
            
            <div className="space-y-10">
              <div className="flex items-start">
                <MapPin className="text-primary mt-1 mr-5" size={28} />
                <div>
                  <h4 className="text-sm font-bold text-white uppercase tracking-widest mb-2">Address</h4>
                  <p className="text-textMuted leading-relaxed max-w-xs">{config.contact.address}</p>
                </div>
              </div>
              
              <div className="flex items-start">
                <Phone className="text-primary mt-1 mr-5" size={28} />
                <div>
                  <h4 className="text-sm font-bold text-white uppercase tracking-widest mb-2">Phone</h4>
                  <p className="text-textMuted font-serif text-2xl">{config.contact.phone}</p>
                </div>
              </div>
              
              <div className="flex items-start">
                <Mail className="text-primary mt-1 mr-5" size={28} />
                <div>
                  <h4 className="text-sm font-bold text-white uppercase tracking-widest mb-2">Email</h4>
                  <p className="text-textMuted">{config.contact.email}</p>
                </div>
              </div>
              
              <div className="flex items-start">
                <Clock className="text-primary mt-1 mr-5" size={28} />
                <div>
                  <h4 className="text-sm font-bold text-white uppercase tracking-widest mb-2">Hours</h4>
                  <p className="text-textMuted">Mon-Fri: {config.hours.weekdays}</p>
                  <p className="text-textMuted">Sat-Sun: {config.hours.weekends}</p>
                  <p className="text-primary text-sm mt-3 font-bold uppercase tracking-widest">{config.hours.note}</p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Contact Form */}
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="flex">
          <form className="bg-surface border border-white/5 p-12 w-full flex flex-col space-y-8" onSubmit={(e) => e.preventDefault()}>
            <div>
              <h3 className="text-3xl font-serif text-white mb-3">Send a Message</h3>
              <p className="text-textMuted">We'll get back to you within 24 hours.</p>
            </div>
            
            <div>
              <label className="block text-xs font-bold text-white uppercase tracking-widest mb-3">Name</label>
              <input type="text" className="w-full bg-background border border-white/10 p-5 text-white focus:outline-none focus:border-primary transition-colors" placeholder="John Doe" />
            </div>
            
            <div>
              <label className="block text-xs font-bold text-white uppercase tracking-widest mb-3">Email</label>
              <input type="email" className="w-full bg-background border border-white/10 p-5 text-white focus:outline-none focus:border-primary transition-colors" placeholder="john@example.com" />
            </div>

            <div>
              <label className="block text-xs font-bold text-white uppercase tracking-widest mb-3">Message & Idea</label>
              <textarea rows="6" className="w-full bg-background border border-white/10 p-5 text-white focus:outline-none focus:border-primary transition-colors" placeholder="Describe your tattoo idea, placement, and size..."></textarea>
            </div>
            
            <MagneticButton className="w-full mt-4">
              <button className="w-full block bg-primary hover:bg-white hover:text-background text-background font-bold tracking-widest uppercase p-5 transition-colors">
                Submit Request
              </button>
            </MagneticButton>
          </form>
        </motion.div>
      </div>
    </div>
  );
}
