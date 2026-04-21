import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { FAQS } from '../constants';
import { ChevronDown, Plus, Minus, HelpCircle } from 'lucide-react';

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<string | null>(null);

  const toggle = (id: string) => {
    setOpenIndex(openIndex === id ? null : id);
  };

  return (
    <section className="py-24 relative z-10">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="flex justify-center mb-6 text-cyan-400">
            <HelpCircle className="w-12 h-12" />
          </div>
          <h2 className="font-display text-4xl md:text-6xl font-black text-white mb-4 uppercase tracking-tighter italic">QUESTIONS & <span className="text-cyan-400 not-italic">ANSWERS</span></h2>
          <p className="text-white/40 font-medium text-lg italic">Everything you need to know before you dive in.</p>
        </div>

        <div className="space-y-12">
          {FAQS.map((category, catIdx) => (
            <div key={catIdx}>
              <h3 className="text-xs font-black uppercase tracking-[0.4em] text-cyan-400 mb-6 border-l-4 border-cyan-400 pl-4 italic">
                {category.category}
              </h3>
              <div className="space-y-4">
                {category.questions.map((item, qIdx) => {
                  const id = `${catIdx}-${qIdx}`;
                  const isOpen = openIndex === id;
                  return (
                    <div 
                      key={qIdx} 
                      className={`rounded-2xl transition-all duration-500 frosted-glass ${isOpen ? 'bg-white/10 border-cyan-400/30 shadow-2xl shadow-cyan-500/10' : 'hover:bg-white/10'}`}
                    >
                      <button 
                        onClick={() => toggle(id)}
                        className="w-full flex items-center justify-between p-6 text-left"
                      >
                        <span className={`font-black uppercase tracking-tight text-lg transition-colors ${isOpen ? 'text-cyan-400' : 'text-white/80'}`}>{item.q}</span>
                        <div className={`flex-shrink-0 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}>
                          {isOpen ? <Minus className="w-5 h-5 text-cyan-400" /> : <Plus className="w-5 h-5 text-white/30" />}
                        </div>
                      </button>
                      <AnimatePresence>
                        {isOpen && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.3 }}
                            className="overflow-hidden"
                          >
                            <div className="p-6 pt-0 text-white/50 font-medium leading-relaxed border-t border-white/5">
                              {item.a}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
