import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'motion/react';
import { Scale, Shield, FileText, Mail, Linkedin, Menu, X, Bot } from 'lucide-react';
import { cn } from '@/src/lib/utils';

export const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [clickPulse, setClickPulse] = useState({ x: 0, y: 0, active: false });
  const [dataBits, setDataBits] = useState<{id: number, char: string, x: number, y: number, speed: number}[]>([]);
  const { scrollY } = useScroll();
  const dataY = useTransform(scrollY, [0, 1000], [0, -150]);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    const handleClick = (e: MouseEvent) => {
      setClickPulse({ x: e.clientX, y: e.clientY, active: true });
      setTimeout(() => setClickPulse(prev => ({ ...prev, active: false })), 600);
    };

    // Generate technological data bits for background
    const bits = Array.from({ length: 40 }).map((_, i) => ({
      id: i,
      char: Math.random() > 0.5 ? '0' : '1',
      x: Math.random() * 100,
      y: Math.random() * 100,
      speed: Math.random() * 2 + 1,
    }));
    setDataBits(bits);

    window.addEventListener('scroll', handleScroll);
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('click', handleClick);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('click', handleClick);
    };
  }, []);

  const navItems = [
    { name: 'About', href: '#about' },
    { name: 'Experience', href: '#experience' },
    { name: 'Expertise', href: '#expertise' },
    { name: 'Education', href: '#education' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-500 py-4 px-6 md:px-12 overflow-hidden",
        isScrolled ? "bg-black/95 backdrop-blur-xl border-b border-white/5 py-3" : "bg-transparent"
      )}
    >
      {/* Background Effects Layer (Above bg, below content) */}
      <div className="absolute inset-0 pointer-events-none z-0">
        {/* Data Background Layer */}
        <motion.div 
          style={{ y: dataY }}
          className="absolute inset-0 opacity-20"
        >
          {dataBits.map(bit => {
            // Calculate distance to mouse for subtle reaction
            const dx = (bit.x / 100 * window.innerWidth) - mousePos.x;
            const dy = (bit.y / 100 * 100) - (mousePos.y % 100); // Rough approximation for header height
            const dist = Math.sqrt(dx*dx + dy*dy);
            const moveX = dist < 200 ? dx * 0.05 : 0;
            const moveY = dist < 200 ? dy * 0.05 : 0;

            return (
              <motion.span
                key={bit.id}
                initial={{ opacity: 0.3 }}
                animate={{
                  x: moveX,
                  y: moveY,
                  color: clickPulse.active ? ['#ffffff', '#C5A059', '#ffffff'] : '#ffffff',
                  scale: clickPulse.active ? [1, 2, 1] : 1,
                  opacity: clickPulse.active ? [0.3, 1, 0.3] : [0.2, 0.5, 0.2],
                }}
                transition={{ 
                  duration: clickPulse.active ? 0.5 : 0.2,
                  ease: "linear"
                }}
                className="absolute text-[10px] font-mono select-none"
                style={{ left: `${bit.x}%`, top: `${bit.y}%` }}
              >
                {bit.char}
              </motion.span>
            );
          })}
        </motion.div>

        {/* Floating Robot Icon following mouse */}
        <motion.div
          animate={{
            x: mousePos.x - 20,
            y: (mousePos.y % 100) - 20, // Keep it within header height roughly
            rotate: [0, 10, -10, 0],
            scale: clickPulse.active ? 1.5 : 1,
          }}
          transition={{
            type: "spring",
            damping: 20,
            stiffness: 100,
            rotate: { repeat: Infinity, duration: 4, ease: "easeInOut" }
          }}
          className="absolute pointer-events-none opacity-30 text-legal-gold"
        >
          <Bot className="w-10 h-10" />
          <motion.div 
            className="absolute -inset-2 bg-legal-gold/20 blur-md rounded-full"
            animate={{ opacity: [0.2, 0.5, 0.2] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
        </motion.div>

        {/* Mouse Follow Glow Effect */}
        <div 
          className="absolute inset-0 opacity-40 transition-opacity duration-500"
          style={{
            background: `radial-gradient(circle 250px at ${mousePos.x}px ${mousePos.y}px, rgba(255, 255, 255, 0.1), transparent)`
          }}
        />

        {/* Click Pulse Effect */}
        <AnimatePresence>
          {clickPulse.active && (
            <motion.div
              initial={{ scale: 0, opacity: 0.6 }}
              animate={{ scale: 4, opacity: 0 }}
              exit={{ opacity: 0 }}
              className="fixed pointer-events-none w-40 h-40 border-2 border-white/30 rounded-full"
              style={{ left: clickPulse.x - 80, top: clickPulse.y - 80 }}
            />
          )}
        </AnimatePresence>
      </div>

      <div className="max-w-7xl mx-auto flex items-center justify-between relative z-10">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex items-center gap-2 group cursor-pointer"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        >
          <div className="relative">
            <Scale className="w-8 h-8 text-white transition-transform duration-500 group-hover:rotate-12" />
            <motion.div 
              className="absolute -inset-1 bg-white/10 blur-lg rounded-full"
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
          </div>
          <div className="flex flex-col">
            <span className="text-xl font-serif font-bold tracking-tight text-white leading-none">UMBERTO MOTTOLA</span>
            <span className="text-[10px] font-mono tracking-[0.2em] text-legal-gold uppercase">Legal & Tech Counsel</span>
          </div>
        </motion.div>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navItems.map((item, i) => (
            <motion.a
              key={item.name}
              href={item.href}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="text-sm font-medium text-slate-400 hover:text-white transition-colors relative group"
            >
              {item.name}
              <span className="absolute -bottom-1 left-0 w-0 h-px bg-white transition-all duration-300 group-hover:w-full" />
            </motion.a>
          ))}
          <motion.a
            href="#contact"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="px-5 py-2 rounded-full border border-white/20 text-white text-sm font-semibold hover:bg-white hover:text-black transition-all duration-300"
          >
            Consultation
          </motion.a>
        </nav>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden text-white"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      <motion.div
        initial={false}
        animate={{ height: isMenuOpen ? 'auto' : 0, opacity: isMenuOpen ? 1 : 0 }}
        className="md:hidden overflow-hidden bg-black/95 backdrop-blur-xl mt-4 rounded-2xl border border-white/10"
      >
        <div className="flex flex-col p-6 gap-4">
          {navItems.map((item) => (
            <a
              key={item.name}
              href={item.href}
              onClick={() => setIsMenuOpen(false)}
              className="text-lg font-serif text-slate-200 hover:text-white"
            >
              {item.name}
            </a>
          ))}
        </div>
      </motion.div>
    </header>
  );
};
