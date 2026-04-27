import { motion } from 'motion/react';

export default function Header() {
  return (
    <motion.header 
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="fixed top-0 left-0 w-full z-50 px-6 py-6 flex justify-between items-end mix-blend-difference text-brand-cream"
    >
      <div className="flex flex-col">
        <h1 className="text-3xl font-light tracking-widest uppercase">Morning</h1>
        <span className="text-[10px] uppercase tracking-[0.3em] font-medium opacity-80">Paris</span>
      </div>
      
      <nav className="hidden md:flex gap-12 text-sm uppercase tracking-widest font-medium">
        <a href="#menu" className="custom-underline">Menu</a>
        <a href="#about" className="custom-underline">L'histoire</a>
        <a href="#contact" className="custom-underline">Contact</a>
      </nav>
      
      <div className="md:hidden">
        {/* Mobile menu could go here */}
        <button className="text-sm uppercase tracking-widest">Menu</button>
      </div>
    </motion.header>
  );
}
