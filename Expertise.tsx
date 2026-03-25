import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, ResponsiveContainer, Tooltip } from 'recharts';
import { EXPERTISE, CERTIFICATIONS } from '@/src/constants';
import { Award, CheckCircle2, Info, X } from 'lucide-react';

export const Expertise = () => {
  const [selectedExpertise, setSelectedExpertise] = useState<typeof EXPERTISE[0] | null>(null);

  const handleChartClick = (data: any) => {
    // Recharts onClick data structure can vary. 
    // If we have activePayload, it's the most reliable way to know what was clicked near.
    if (data && data.activePayload && data.activePayload[0]) {
      const clickedName = data.activePayload[0].payload.name;
      const expertise = EXPERTISE.find(e => e.name === clickedName);
      if (expertise) setSelectedExpertise(expertise);
    } 
    // Fallback for direct payload access if available
    else if (data && data.payload) {
      const expertise = EXPERTISE.find(e => e.name === data.payload.name);
      if (expertise) setSelectedExpertise(expertise);
    }
  };

  return (
    <section id="expertise" className="py-24 relative overflow-hidden bg-black">
      <style dangerouslySetInnerHTML={{ __html: `
        .recharts-wrapper, .recharts-surface, .recharts-wrapper *, .recharts-surface * {
          outline: none !important;
          box-shadow: none !important;
          -webkit-tap-highlight-color: transparent;
        }
        svg:focus, .recharts-surface:focus, .recharts-wrapper:focus {
          outline: none !important;
        }
      ` }} />
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-legal-gold font-mono text-xs tracking-widest uppercase">Core Competencies</span>
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-white mt-2 mb-8">Expertise & <br /><span className="text-gradient-gold">Certifications</span></h2>
            
            <div className="grid sm:grid-cols-2 gap-6 mb-12">
              {CERTIFICATIONS.map((cert, i) => (
                <div key={i} className="flex items-start gap-3 p-4 glass-panel rounded-2xl hover:bg-white/10 transition-colors">
                  <Award className="w-5 h-5 text-legal-gold mt-1 flex-shrink-0" />
                  <div>
                    <div className="text-sm font-medium text-white leading-tight">{cert.name}</div>
                    <div className="text-[10px] font-mono text-slate-500 mt-1 uppercase">{cert.date}</div>
                  </div>
                </div>
              ))}
            </div>

            <div className="space-y-4">
              <div className="flex items-center gap-2 text-slate-300">
                <CheckCircle2 className="w-4 h-4 text-legal-gold" />
                <span className="text-sm">English: C1 - Advanced Level</span>
              </div>
              <div className="flex items-center gap-2 text-slate-300">
                <CheckCircle2 className="w-4 h-4 text-legal-gold" />
                <span className="text-sm">Italian: C2 - Mother Tongue</span>
              </div>
            </div>
          </motion.div>

          <div className="relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="glass-panel p-8 rounded-[40px] aspect-square flex items-center justify-center relative cursor-pointer outline-none focus:outline-none select-none"
            >
              <div className="absolute inset-0 bg-legal-gold/5 blur-3xl rounded-full" />
              <div className="w-full h-full min-h-[300px]">
                <ResponsiveContainer width="100%" height="100%" tabIndex={-1} className="outline-none focus:outline-none" style={{ outline: 'none' }}>
                  <RadarChart 
                    cx="50%" 
                    cy="50%" 
                    outerRadius="80%" 
                    data={EXPERTISE}
                    onClick={handleChartClick}
                    className="outline-none focus:outline-none"
                    tabIndex={-1}
                    style={{ outline: 'none' }}
                  >
                    <Tooltip content={() => null} cursor={false} />
                    <PolarGrid stroke="#334155" className="outline-none focus:outline-none" />
                    <PolarAngleAxis 
                      dataKey="name" 
                      tick={{ fill: '#94a3b8', fontSize: 10, fontFamily: 'Inter', cursor: 'pointer' }} 
                      className="outline-none focus:outline-none"
                      onClick={(data: any) => {
                        const expertise = EXPERTISE.find(e => e.name === data.value);
                        if (expertise) setSelectedExpertise(expertise);
                      }}
                    />
                  <Radar
                    name="Expertise"
                    dataKey="value"
                    stroke="#C5A059"
                    fill="#C5A059"
                    fillOpacity={0.3}
                    dot={{ r: 5, fill: '#C5A059', strokeWidth: 2, stroke: '#000', cursor: 'pointer' }}
                    activeDot={{ r: 8, fill: '#fff', stroke: '#C5A059', strokeWidth: 2, cursor: 'pointer' }}
                    className="outline-none focus:outline-none"
                    style={{ outline: 'none' }}
                  />
                </RadarChart>
              </ResponsiveContainer>
            </div>
          </motion.div>

            {/* Expertise Detail Overlay */}
            <AnimatePresence>
              {selectedExpertise && (
                <motion.div
                  initial={{ opacity: 0, y: 20, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.95 }}
                  className="absolute -bottom-4 left-4 right-4 md:-right-8 md:left-auto md:w-80 glass-panel p-6 rounded-3xl z-20 border-legal-gold/30 shadow-2xl shadow-legal-gold/10"
                >
                  <button 
                    onClick={() => setSelectedExpertise(null)}
                    className="absolute top-4 right-4 p-2 text-slate-500 hover:text-white hover:bg-white/10 rounded-full transition-all"
                  >
                    <X className="w-5 h-5" />
                  </button>
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-8 h-8 rounded-full bg-legal-gold/20 flex items-center justify-center">
                      <Info className="w-4 h-4 text-legal-gold" />
                    </div>
                    <h4 className="text-lg font-serif font-bold text-white">{selectedExpertise.name}</h4>
                  </div>
                  <p className="text-sm text-slate-400 leading-relaxed">
                    {selectedExpertise.description}
                  </p>
                  <div className="mt-4 flex items-center justify-between">
                    <span className="text-[10px] font-mono text-legal-gold uppercase tracking-widest">Proficiency Level</span>
                    <span className="text-lg font-serif font-bold text-white">{selectedExpertise.value}%</span>
                  </div>
                  <div className="mt-2 w-full h-1 bg-white/5 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: `${selectedExpertise.value}%` }}
                      className="h-full bg-legal-gold"
                    />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="absolute -top-4 left-1/2 -translate-x-1/2 text-[10px] font-mono text-slate-500 uppercase tracking-[0.3em] whitespace-nowrap">
              Click on a point to explore details
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
