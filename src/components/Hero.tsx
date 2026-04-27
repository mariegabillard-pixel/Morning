import { motion } from 'motion/react';

export default function Hero() {
  return (
    <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
      {/* Background Image with Parallax effect */}
      <motion.div 
        initial={{ scale: 1.1 }}
        animate={{ scale: 1 }}
        transition={{ duration: 2.5, ease: "easeOut" }}
        className="absolute inset-0 z-0"
      >
        <img 
          src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&q=80&w=2600" 
          alt="Café Morning Paris" 
          className="w-full h-full object-cover brightness-[0.85]"
          referrerPolicy="no-referrer"
        />
      </motion.div>

      {/* Content Overlay */}
      <div className="relative z-10 text-center px-4">
        <motion.div
           initial={{ opacity: 0, y: 30 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ delay: 0.6, duration: 1 }}
        >
          <h2 className="text-brand-cream text-6xl md:text-8xl font-light italic mb-6">
            L'art du café, <br /> au réveil.
          </h2>
          <div className="flex justify-center gap-8 items-center mt-12">
             <div className="h-[1px] w-12 bg-brand-cream opacity-50"></div>
             <p className="text-brand-cream text-lg uppercase tracking-[0.4em] font-light">Coffee & Pâtisserie</p>
             <div className="h-[1px] w-12 bg-brand-cream opacity-50"></div>
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div 
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-brand-cream text-[10px] uppercase tracking-widest opacity-60">Découvrir</span>
        <div className="w-[1px] h-12 bg-brand-cream opacity-40"></div>
      </motion.div>
    </section>
  );
}
