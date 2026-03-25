import React from 'react';
import { motion } from 'motion/react';
import { EXPERIENCES } from '@/src/constants';
import { Briefcase, Calendar } from 'lucide-react';

export const Experience = () => {
  return (
    <section id="experience" className="py-24 bg-zinc-950/50">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-4">
          <div>
            <span className="text-legal-gold font-mono text-xs tracking-widest uppercase">Professional Journey</span>
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-white mt-2">Experience</h2>
          </div>
          <p className="text-slate-400 max-w-md font-light">
            A track record of managing multinational compliance and implementing complex legal frameworks.
          </p>
        </div>

        <div className="relative">
          {/* Vertical Line */}
          <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-legal-gold/50 via-legal-gold/20 to-transparent hidden md:block" />

          <div className="space-y-12">
            {EXPERIENCES.map((exp, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className={`relative flex flex-col md:flex-row gap-8 ${i % 2 === 0 ? 'md:flex-row-reverse' : ''}`}
              >
                {/* Timeline Dot */}
                <div className="absolute left-[-4px] md:left-1/2 md:-translate-x-1/2 top-0 z-10">
                  <div className="w-2 h-2 rounded-full bg-legal-gold ring-4 ring-legal-gold/20" />
                </div>

                <div className="md:w-1/2">
                  <div className={`glass-panel p-8 rounded-3xl hover:border-legal-gold/30 transition-all duration-500 group ${i % 2 === 0 ? 'md:ml-12' : 'md:mr-12'}`}>
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <div className="p-2 rounded-lg bg-legal-gold/10 text-legal-gold">
                          <Briefcase className="w-5 h-5" />
                        </div>
                        <h3 className="text-xl font-serif font-bold text-white group-hover:text-legal-gold transition-colors">{exp.role}</h3>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-2 text-legal-gold/80 text-xs font-mono mb-6">
                      <Calendar className="w-3 h-3" />
                      {exp.period}
                    </div>

                    <div className="text-legal-gold-light font-medium mb-4">{exp.company}</div>
                    
                    <ul className="space-y-3">
                      {exp.description.map((item, j) => (
                        <li key={j} className="flex gap-3 text-sm text-slate-400 leading-relaxed">
                          <span className="text-legal-gold mt-1.5 flex-shrink-0 w-1 h-1 rounded-full bg-legal-gold" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
                <div className="md:w-1/2" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
