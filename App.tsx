import React from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Experience } from './components/Experience';
import { Expertise } from './components/Expertise';
import { Education } from './components/Education';
import { Footer } from './components/Footer';
import { motion, useScroll, useSpring } from 'motion/react';

export default function App() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <div className="relative">
      {/* Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-legal-gold z-[60] origin-left"
        style={{ scaleX }}
      />

      <Header />
      
      <main>
        <Hero />
        
        <section id="about" className="py-24 relative">
          <div className="container mx-auto px-6">
            <div className="max-w-4xl mx-auto">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <h2 className="text-3xl md:text-4xl font-serif font-bold text-white mb-8 leading-relaxed">
                  "Relentlessly pursuing positions to effectively manage <br />
                  <span className="text-gradient-gold">cybersecurity and data protection</span> departments."
                </h2>
                <div className="w-24 h-px bg-legal-gold mx-auto mb-8" />
                <p className="text-slate-400 text-lg font-light leading-loose">
                  With a lifelong vision of merging technology and law, I specialize in navigating the complex 
                  landscape of Data Protection Law, GDPR, AI Act, and NIS 2.0. My approach combines 
                  rigorous legal analysis with a deep understanding of technical security measures.
                </p>
              </motion.div>
            </div>
          </div>
        </section>

        <Experience />
        <Expertise />
        <Education />
      </main>

      <Footer />

      {/* Background Noise/Texture Overlay */}
      <div className="fixed inset-0 pointer-events-none z-[100] opacity-[0.02] mix-blend-overlay" 
        style={{ backgroundImage: 'url("https://grainy-gradients.vercel.app/noise.svg")' }} 
      />
    </div>
  );
}
