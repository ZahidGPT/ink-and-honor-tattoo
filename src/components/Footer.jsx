import { Link } from 'react-router-dom';
import { config } from '../data/config';
import { MapPin, Phone, Clock } from 'lucide-react';

const InstagramIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>;
const FacebookIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>;

export default function Footer() {
  return (
    <footer className="bg-surface text-textMuted py-20 border-t border-white/5 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          
          <div>
            <h3 className="font-serif text-3xl font-bold text-textMain mb-6">
               {config.business.name.split(' ')[0]}<span className="text-primary">{config.business.name.split(' ').slice(1).join(' ')}</span>
            </h3>
            <p className="mb-8 leading-relaxed">{config.business.category} offering custom designs, precise lines, and professional body modifications. Voted {config.business.rating} stars by our clients.</p>
            <div className="flex space-x-5">
              <a href={config.socials.instagram.link} className="text-white hover:text-primary transition-colors cursor-pointer"><InstagramIcon /></a>
              <a href={config.socials.facebook.link} className="text-white hover:text-primary transition-colors cursor-pointer"><FacebookIcon /></a>
            </div>
          </div>
          
          <div>
            <h4 className="text-textMain font-semibold mb-6 uppercase tracking-widest text-sm">Navigation</h4>
            <ul className="space-y-4">
              <li><Link to="/" className="hover:text-primary transition-colors cursor-pointer">Home</Link></li>
              <li><Link to="/services" className="hover:text-primary transition-colors cursor-pointer">Tattoos & Piercings</Link></li>
              <li><Link to="/portfolio" className="hover:text-primary transition-colors cursor-pointer">Artist Portfolio</Link></li>
              <li><Link to="/about" className="hover:text-primary transition-colors cursor-pointer">Our Studio</Link></li>
              <li><Link to="/contact" className="hover:text-primary transition-colors cursor-pointer">Contact Us</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-textMain font-semibold mb-6 uppercase tracking-widest text-sm">Visit Us</h4>
            <ul className="space-y-6">
              <li className="flex items-start">
                <MapPin className="text-primary mr-4 shrink-0 mt-1" size={20} />
                <span className="leading-snug">{config.contact.address}</span>
              </li>
              <li className="flex items-center">
                <Phone className="text-primary mr-4 shrink-0" size={20} />
                <span className="font-serif text-lg text-white">{config.contact.phone}</span>
              </li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-textMain font-semibold mb-6 uppercase tracking-widest text-sm">Studio Hours</h4>
            <ul className="space-y-4">
              <li className="flex items-start">
                <Clock className="text-primary mr-4 shrink-0 mt-1" size={20} />
                <div>
                  <div className="flex justify-between mb-2">
                    <span className="text-white w-20">Mon-Fri:</span> <span>{config.hours.weekdays}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-white w-20">Sat-Sun:</span> <span>{config.hours.weekends}</span>
                  </div>
                  <div className="mt-4 inline-block bg-white/5 px-3 py-1 rounded text-primary text-xs uppercase tracking-wider font-semibold border border-primary/20">
                    {config.hours.note}
                  </div>
                </div>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="mt-20 pt-8 border-t border-white/5 text-center text-sm md:flex md:justify-between opacity-60">
          <p>&copy; {new Date().getFullYear()} {config.business.name}. All rights reserved.</p>
          <div className="mt-4 md:mt-0 space-x-6">
            <a href="#" className="hover:text-primary">Privacy Policy</a>
            <a href="#" className="hover:text-primary">Terms of Service</a>
          </div>
        </div>
      </div>
      
      {/* Decorative background element */}
      <h1 className="absolute -bottom-10 -right-10 text-[150px] font-serif font-black text-white/[0.02] select-none pointer-events-none">
        INK.
      </h1>
    </footer>
  );
}
