import { motion } from 'motion/react';

export default function About() {
  return (
    <section id="about" className="py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-2 gap-20 items-center">
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="relative"
        >
          <div className="aspect-[3/4] rounded-t-full overflow-hidden bg-brand-blue/10">
            <img 
              src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&q=80&w=1200" 
              alt="Intérieur du café" 
              className="w-full h-full object-cover mix-blend-multiply opacity-90"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="absolute -bottom-10 -right-10 w-48 h-48 bg-brand-blue rounded-full flex items-center justify-center p-8 text-center text-white font-serif italic text-xl leading-tight transform rotate-12">
            Inspiré par la nuance des matins parisiens
          </div>
        </motion.div>
        
        <motion.div
           initial={{ opacity: 0, x: 30 }}
           whileInView={{ opacity: 1, x: 0 }}
           viewport={{ once: true }}
           transition={{ duration: 1 }}
        >
          <span className="text-[10px] uppercase tracking-[0.5em] font-bold text-brand-blue mb-4 block">Notre Philosophie</span>
          <h2 className="text-5xl md:text-6xl font-light mb-8 italic">Le réveil des sens.</h2>
          <div className="space-y-6 text-brand-dark/80 text-lg leading-relaxed font-light">
            <p>
              Morning n'est pas seulement un café, c'est une pause suspendue dans l'effervescence parisienne. Situé au cœur du Marais, notre espace a été pensé comme un écrin de douceur, où les tons bleus rappellent la première lueur du jour.
            </p>
            <p>
              Nous sélectionnons nos grains avec une exigence absolue, travaillant main dans la main avec des torréfacteurs qui partagent notre vision du café de spécialité. Chaque tasse est une nuance, chaque pâtisserie est un souvenir.
            </p>
          </div>
          
          <div className="mt-12 flex gap-12">
            <div className="flex flex-col">
              <span className="text-3xl font-serif">100%</span>
              <span className="text-[10px] uppercase tracking-widest opacity-60">Arabica</span>
            </div>
            <div className="flex flex-col">
              <span className="text-3xl font-serif">7h — 19h</span>
              <span className="text-[10px] uppercase tracking-widest opacity-60">Ouvert tous les jours</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
