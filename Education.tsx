import React from 'react';
import { motion } from 'motion/react';
import { EDUCATIONS } from '@/src/constants';
import { GraduationCap, MapPin } from 'lucide-react';

export const Education = () => {
  return (
    <section id="education" className="py-24 bg-zinc-950/50">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-legal-gold font-mono text-xs tracking-widest uppercase">Academic Background</span>
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-white mt-2">Education</h2>
        </div>

        <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-8">
          {EDUCATIONS.map((edu, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="glass-panel p-8 rounded-3xl relative group overflow-hidden"
            >
              <div className="absolute -top-10 -right-10 w-32 h-32 bg-legal-gold/5 rounded-full blur-2xl group-hover:bg-legal-gold/10 transition-colors" />
              
              <div className="flex items-start justify-between mb-6">
                <div className="p-3 rounded-2xl bg-legal-gold/10 text-legal-gold">
                  <GraduationCap className="w-6 h-6" />
                </div>
                <div className="text-2xl font-serif font-bold text-legal-gold/20 group-hover:text-legal-gold/40 transition-colors">
                  {edu.year}
                </div>
              </div>

              <h3 className="text-xl font-serif font-bold text-white mb-2 leading-snug group-hover:text-legal-gold transition-colors">
                {edu.degree}
              </h3>
              
              <div className="flex items-center gap-2 text-slate-400 text-sm mb-4">
                <MapPin className="w-3 h-3" />
                {edu.institution}
              </div>

              {edu.grade && (
                <div className="inline-block px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-mono text-legal-gold">
                  Grade: {edu.grade}
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
