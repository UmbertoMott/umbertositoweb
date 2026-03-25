import React from 'react';
import { Mail, Phone, MapPin, Linkedin, ArrowUpRight } from 'lucide-react';

export const Footer = () => {
  return (
    <footer id="contact" className="pt-24 pb-12 bg-black border-t border-white/5">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 mb-20">
          <div>
            <h2 className="text-5xl font-serif font-bold text-white mb-8">Let's discuss your <br /><span className="text-gradient-gold">Compliance Needs</span></h2>
            <p className="text-slate-400 font-light text-lg mb-10 max-w-md">
              Available for consultancy in Data Protection, Cybersecurity, and AI Law compliance.
            </p>
            
            <div className="space-y-6">
              <a href="mailto:consulenza@mottolalex.it" className="flex items-center gap-4 group">
                <div className="p-4 rounded-full bg-legal-slate text-legal-gold group-hover:bg-legal-gold group-hover:text-legal-navy transition-all duration-300">
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-xs font-mono text-slate-500 uppercase tracking-widest">Email</div>
                  <div className="text-lg text-white group-hover:text-legal-gold transition-colors">consulenza@mottolalex.it</div>
                </div>
              </a>

              <a href="tel:+393396165407" className="flex items-center gap-4 group">
                <div className="p-4 rounded-full bg-legal-slate text-legal-gold group-hover:bg-legal-gold group-hover:text-legal-navy transition-all duration-300">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-xs font-mono text-slate-500 uppercase tracking-widest">Phone</div>
                  <div className="text-lg text-white group-hover:text-legal-gold transition-colors">(+39) 3396165407</div>
                </div>
              </a>

              <div className="flex items-center gap-4 group">
                <div className="p-4 rounded-full bg-legal-slate text-legal-gold">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-xs font-mono text-slate-500 uppercase tracking-widest">Address</div>
                  <div className="text-lg text-white">Via Giambattista Marino 13A, Naples, IT</div>
                </div>
              </div>
            </div>
          </div>

          <div className="glass-panel p-10 rounded-[40px] flex flex-col justify-between">
            <div>
              <h3 className="text-2xl font-serif font-bold text-white mb-4">Connect on LinkedIn</h3>
              <p className="text-slate-400 mb-8">Follow my professional updates and insights on Data Protection Law.</p>
              <a 
                href="https://www.linkedin.com/in/umberto-mottola/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-8 py-4 bg-white/5 border border-white/10 rounded-full text-white font-bold hover:bg-white/10 transition-all duration-300"
              >
                Visit Profile
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>

            <div className="mt-12 pt-12 border-t border-white/5 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                <span className="text-xs font-mono text-slate-500 uppercase tracking-widest">Available for projects</span>
              </div>
              <Linkedin className="w-6 h-6 text-slate-600 hover:text-legal-gold transition-colors cursor-pointer" />
            </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between pt-12 border-t border-white/5 gap-4">
          <div className="text-slate-500 text-xs font-mono uppercase tracking-widest">
            © 2026 Umberto Mottola. All rights reserved.
          </div>
          <div className="flex gap-8">
            <a href="#" className="text-slate-500 text-xs font-mono uppercase tracking-widest hover:text-legal-gold transition-colors">Privacy Policy</a>
            <a href="#" className="text-slate-500 text-xs font-mono uppercase tracking-widest hover:text-legal-gold transition-colors">Legal Mentions</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
