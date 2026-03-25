import React, { useState, useCallback } from 'react';
import { motion, AnimatePresence, useScroll, useTransform, useTime } from 'motion/react';
import { Shield, Lock, Cpu, Gavel, ArrowRight, Scale } from 'lucide-react';

export const Hero = () => {
  const [clicks, setClicks] = useState<{ id: number; x: number; y: number }[]>([]);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const { scrollY } = useScroll();
  const time = useTime();
  
  const gridY = useTransform(scrollY, [0, 1000], [0, 200]);
  const glow1Y = useTransform(scrollY, [0, 1000], [0, -100]);
  const glow2Y = useTransform(scrollY, [0, 1000], [0, 100]);
  const scannerY = useTransform(scrollY, [0, 500], ["0%", "100%"]);
  
  // Continuous subtle oscillation for the scale
  const oscillation = useTransform(time, (t) => Math.sin(t / 2000) * 3);
  const scrollRotation = useTransform(scrollY, [0, 500], [0, 12]);
  const scaleRotate = useTransform(() => oscillation.get() + scrollRotation.get());
  
  const scaleOpacity = useTransform(scrollY, [0, 300], [0, 1]);
  const scalePulse = useTransform(time, (t) => 1 + Math.sin(t / 1500) * 0.05);

  const handleInteraction = useCallback((e: React.MouseEvent | React.TouchEvent) => {
    const x = 'clientX' in e ? e.clientX : e.touches[0].clientX;
    const y = 'clientY' in e ? e.clientY : e.touches[0].clientY;
    const id = Date.now();
    setClicks(prev => [...prev.slice(-5), { id, x, y }]);
    setTimeout(() => {
      setClicks(prev => prev.filter(c => c.id !== id));
    }, 1000);
  }, []);

  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    setMousePos({ x: e.clientX, y: e.clientY });
  }, []);

  return (
    <section 
      className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden bg-black cursor-crosshair"
      onMouseDown={handleInteraction}
      onMouseMove={handleMouseMove}
    >
      {/* Background Elements */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <motion.div 
          style={{ y: glow1Y }}
          className="absolute top-1/4 -left-20 w-96 h-96 bg-legal-gold/10 blur-[120px] rounded-full" 
        />
        <motion.div 
          style={{ y: glow2Y }}
          className="absolute bottom-1/4 -right-20 w-96 h-96 bg-white/10 blur-[120px] rounded-full" 
        />
        
        {/* Mouse Follow Glow Effect (Hero Specific) */}
        <div 
          className="absolute inset-0 opacity-30 transition-opacity duration-300"
          style={{
            background: `radial-gradient(circle 300px at ${mousePos.x}px ${mousePos.y}px, rgba(197, 160, 89, 0.1), transparent)`
          }}
        />

        {/* Technological Grid */}
        <motion.div 
          className="absolute inset-0 opacity-[0.08]" 
          style={{ 
            y: gridY,
            backgroundImage: `linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)`,
            backgroundSize: '60px 60px' 
          }} 
        />

        {/* Cyber-Security Scanner Line */}
        <motion.div 
          style={{ top: scannerY }}
          className="absolute left-0 right-0 h-px bg-gradient-to-r from-transparent via-legal-gold to-transparent z-10 opacity-30"
        >
          <div className="absolute top-0 left-1/2 -translate-x-1/2 px-4 py-1 bg-legal-gold/10 backdrop-blur-sm border border-legal-gold/20 rounded-full text-[8px] font-mono text-legal-gold uppercase tracking-[0.3em]">
            Cybersecurity Scan in Progress
          </div>
        </motion.div>

        {/* Click Pulses (Fixed to viewport) */}
        <AnimatePresence>
          {clicks.map(click => (
            <motion.div
              key={click.id}
              initial={{ scale: 0, opacity: 0.8 }}
              animate={{ scale: 6, opacity: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1, ease: "easeOut" }}
              className="fixed pointer-events-none w-40 h-40 border-2 border-legal-gold/40 rounded-full z-50"
              style={{ left: click.x - 80, top: click.y - 80 }}
            />
          ))}
        </AnimatePresence>

        {/* Floating Justice Scale (Scroll React) */}
        <motion.div 
          style={{ 
            rotate: scaleRotate,
            opacity: scaleOpacity,
            scale: scalePulse,
            y: useTransform(scrollY, [0, 500], [100, 0])
          }}
          className="absolute top-1/2 right-10 md:right-20 text-legal-gold/20 pointer-events-none hidden lg:block"
        >
          <div className="relative">
            <Scale size={300} strokeWidth={0.5} />
            
            {/* Pulsing Glow around the scale */}
            <motion.div 
              className="absolute inset-0 bg-legal-gold/5 blur-3xl rounded-full"
              animate={{ opacity: [0.1, 0.3, 0.1] }}
              transition={{ duration: 3, repeat: Infinity }}
            />

            {/* Digital Nodes around the scale */}
            {[...Array(6)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute w-1 h-1 bg-legal-gold/40 rounded-full"
                style={{
                  top: `${50 + 40 * Math.sin(i * (Math.PI / 3))}%`,
                  left: `${50 + 40 * Math.cos(i * (Math.PI / 3))}%`,
                }}
                animate={{
                  scale: [1, 1.5, 1],
                  opacity: [0.2, 0.8, 0.2],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  delay: i * 0.3
                }}
              />
            ))}
          </div>
        </motion.div>

        {/* Floating Particles */}
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-legal-gold/20 rounded-full"
            initial={{ 
              x: Math.random() * 100 + "%", 
              y: Math.random() * 100 + "%",
              opacity: 0 
            }}
            animate={{ 
              y: [null, "-20%"],
              opacity: [0, 1, 0]
            }}
            transition={{ 
              duration: Math.random() * 10 + 10, 
              repeat: Infinity, 
              ease: "linear",
              delay: Math.random() * 10
            }}
          />
        ))}
      </div>

      <div className="container mx-auto px-6 relative z-10 pointer-events-none">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2 }}
          >
            <span className="inline-block px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-legal-gold text-xs font-mono tracking-widest uppercase mb-6">
              Data Protection & AI Law Specialist
            </span>
            <motion.h1 
              variants={{
                visible: { transition: { staggerChildren: 0.08 } } // Slower, more professional stagger
              }}
              initial="hidden"
              animate="visible"
              className="text-6xl md:text-8xl font-serif font-bold text-white mb-6 leading-tight"
            >
              {/* First Line */}
              <div className="block">
                {"Merging ".split("").map((char, i) => (
                  <motion.span key={i} variants={{ hidden: { opacity: 0, y: 10 }, visible: { opacity: 1, y: 0 } }}>
                    {char}
                  </motion.span>
                ))}
                <span className="italic text-legal-gold">
                  {"Technology".split("").map((char, i) => (
                    <motion.span key={i} variants={{ hidden: { opacity: 0, y: 10 }, visible: { opacity: 1, y: 0 } }}>
                      {char}
                    </motion.span>
                  ))}
                </span>
              </div>

              {/* Second Line */}
              <div className="block">
                {"and ".split("").map((char, i) => (
                  <motion.span key={i} variants={{ hidden: { opacity: 0, y: 10 }, visible: { opacity: 1, y: 0 } }}>
                    {char}
                  </motion.span>
                ))}
                <span className="text-gradient-gold">
                  {"Justice".split("").map((char, i) => (
                    <motion.span key={i} variants={{ hidden: { opacity: 0, y: 10 }, visible: { opacity: 1, y: 0 } }}>
                      {char}
                    </motion.span>
                  ))}
                </span>
              </div>
            </motion.h1>
            <p className="text-xl text-slate-400 font-light max-w-2xl mx-auto mb-10 leading-relaxed">
              Italian qualified lawyer specializing in Data Protection Law. 
              Relentlessly pursuing positions to effectively manage cybersecurity 
              and data protection departments.
            </p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5 }}
            className="flex flex-wrap justify-center gap-4 pointer-events-auto"
          >
            <a 
              href="#experience" 
              className="group px-8 py-4 bg-legal-gold text-black rounded-full font-bold flex items-center gap-2 hover:bg-legal-gold-light transition-all duration-300"
            >
              View Experience
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
            <a 
              href="#contact" 
              className="px-8 py-4 glass-panel text-white rounded-full font-bold hover:bg-white/10 transition-all duration-300"
            >
              Get in Touch
            </a>
          </motion.div>

          {/* Floating Icons */}
          <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8 opacity-40">
            {[
              { icon: Shield, label: "GDPR" },
              { icon: Cpu, label: "AI ACT" },
              { icon: Lock, label: "CYBER" },
              { icon: Gavel, label: "LEGAL" }
            ].map((item, i) => (
              <motion.div
                key={i}
                style={{ rotate: i % 2 === 0 ? scaleRotate : -scaleRotate }}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 2 + i * 0.1 }}
                className="flex flex-col items-center gap-2"
              >
                <item.icon className="w-8 h-8 text-legal-gold" />
                <span className="text-[10px] font-mono tracking-widest uppercase">{item.label}</span>
              </motion.div>
            ))}
          </div>

          {/* Cybersecurity Status Bar */}
          <motion.div 
            initial={{ opacity: 0, width: 0 }}
            animate={{ opacity: 1, width: "100%" }}
            transition={{ delay: 2.5, duration: 2 }}
            className="mt-12 max-w-md mx-auto h-1 bg-white/5 rounded-full overflow-hidden relative"
          >
            <motion.div 
              className="absolute inset-y-0 left-0 bg-legal-gold"
              style={{ width: useTransform(scrollY, [0, 500], ["0%", "100%"]) }}
            />
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-[8px] font-mono text-white/40 uppercase tracking-[0.2em] mix-blend-difference">
                Data Integrity Scan
              </span>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div 
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-30"
      >
        <div className="w-px h-12 bg-gradient-to-b from-legal-gold to-transparent" />
      </motion.div>
    </section>
  );
};
