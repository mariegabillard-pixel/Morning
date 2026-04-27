import { motion } from 'motion/react';

const MENU_ITEMS = [
  {
    category: "Café",
    items: [
      { name: "Espresso Nuance", price: "3.5", desc: "Double shot, notes florales" },
      { name: "Cappuccino", price: "5.0", desc: "Mousse de lait soyeuse" },
      { name: "Flat White", price: "5.5", desc: "L'équilibre parfait" },
      { name: "Morning V60", price: "7.0", desc: "Café de spécialité filtré" }
    ]
  },
  {
    category: "Pâtisserie",
    items: [
      { name: "Croissant Maison", price: "3.5", desc: "Beurre AOP" },
      { name: "Pain au Chocolat", price: "4.0", desc: "Chocolat noir 70%" },
      { name: "Cookie Morning", price: "4.5", desc: "Sel de mer et noisettes" },
      { name: "Marbré Vanille", price: "5.0", desc: "Inspiration nuancée" }
    ]
  },
  {
    category: "Brunch",
    items: [
      { name: "Avocado Toast", price: "14.5", desc: "Pain de campagne, épices" },
      { name: "Œufs Nuance", price: "12.0", desc: "Pochés, sauce hollandaise" },
      { name: "Granola Bowl", price: "9.5", desc: "Fruits de saison, miel" }
    ]
  }
];

export default function Menu() {
  return (
    <section id="menu" className="py-24 px-6 md:px-12 lg:px-24 bg-brand-cream">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-16">
        {MENU_ITEMS.map((section, idx) => (
          <motion.div 
            key={section.category}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.2, duration: 0.8 }}
          >
            <h3 className="text-4xl font-light italic mb-8 border-b border-brand-dark/10 pb-4 flex justify-between items-end">
              {section.category}
              <span className="text-xs uppercase tracking-widest font-sans not-italic font-medium opacity-50">0{idx + 1}</span>
            </h3>
            
            <div className="space-y-8">
              {section.items.map((item) => (
                <div key={item.name} className="group">
                  <div className="flex justify-between items-baseline mb-1">
                    <h4 className="text-xl font-medium tracking-tight group-hover:text-brand-blue transition-colors duration-300">{item.name}</h4>
                    <span className="text-sm font-sans font-medium">{item.price}</span>
                  </div>
                  <p className="text-sm font-light opacity-60 italic">{item.desc}</p>
                </div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
      
      {/* Decorative text */}
      <div className="mt-32 overflow-hidden whitespace-nowrap border-y border-brand-dark/5 py-8">
        <motion.div 
          animate={{ x: [0, -1000] }}
          transition={{ repeat: Infinity, duration: 30, ease: "linear" }}
          className="text-[8vw] font-serif italic text-brand-blue/30 leading-none"
        >
          Morning Breakfast — Coffee Nuance — Parisian Morning — Speciality Coffee — Fresh Pastries — 
          Morning Breakfast — Coffee Nuance — Parisian Morning — Speciality Coffee — Fresh Pastries — 
        </motion.div>
      </div>
    </section>
  );
}
