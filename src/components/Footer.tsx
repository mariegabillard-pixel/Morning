import { motion } from 'motion/react';
import { Instagram, MapPin, Phone, Mail } from 'lucide-react';

export default function Footer() {
  return (
    <footer id="contact" className="bg-brand-dark text-brand-cream pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-3 gap-16 mb-24 font-light">
        <div className="space-y-6">
          <h2 className="text-4xl italic mb-8">Bonjour.</h2>
          <p className="opacity-70 leading-relaxed">
            Rejoignez-nous pour un moment de calme et de saveur. <br />
            Le café vous attend.
          </p>
          <div className="flex gap-4">
            <a href="#" className="w-10 h-10 border border-brand-cream/20 rounded-full flex items-center justify-center hover:bg-brand-blue hover:border-brand-blue transition-all duration-300">
              <Instagram size={18} />
            </a>
          </div>
        </div>
        
        <div className="space-y-6">
          <h3 className="text-sm uppercase tracking-[0.3em] font-bold opacity-40 mb-8">Contact</h3>
          <ul className="space-y-4">
            <li className="flex items-center gap-3">
              <MapPin size={16} className="text-brand-blue" />
              <span>42 Rue des Archives, 75004 Paris</span>
            </li>
            <li className="flex items-center gap-3">
              <Phone size={16} className="text-brand-blue" />
              <span>+33 1 23 45 67 89</span>
            </li>
            <li className="flex items-center gap-3">
              <Mail size={16} className="text-brand-blue" />
              <span>hello@morning.paris</span>
            </li>
          </ul>
        </div>
        
        <div className="space-y-6">
          <h3 className="text-sm uppercase tracking-[0.3em] font-bold opacity-40 mb-8">Horaires</h3>
          <ul className="space-y-4">
            <li className="flex justify-between border-b border-brand-cream/10 pb-2">
              <span>Lundi — Vendredi</span>
              <span className="font-medium italic">7h30 — 19h</span>
            </li>
            <li className="flex justify-between border-b border-brand-cream/10 pb-2">
              <span>Samedi — Dimanche</span>
              <span className="font-medium italic">9h — 18h</span>
            </li>
          </ul>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto px-6 border-t border-brand-cream/10 pt-12 flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="flex flex-col">
          <h1 className="text-xl font-light tracking-widest uppercase">Morning</h1>
          <span className="text-[10px] uppercase tracking-[0.3em] font-medium opacity-40">© 2026 Morning Coffee Shop Paris</span>
        </div>
        
        <nav className="flex gap-8 text-[10px] uppercase tracking-widest opacity-60">
          <a href="#" className="hover:opacity-100 italic">Mentions Légales</a>
          <a href="#" className="hover:opacity-100 italic">Confidentialité</a>
        </nav>
      </div>
    </footer>
  );
}
