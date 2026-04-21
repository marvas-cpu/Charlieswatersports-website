import { motion } from 'motion/react';
import { Play } from 'lucide-react';

interface HeroProps {
  onCtaClick: () => void;
}

export default function Hero({ onCtaClick }: HeroProps) {
  return (
    <section className="relative h-screen w-full overflow-hidden flex items-center justify-center pt-20">
      {/* Background with Mesh Gradients (handled in App.tsx shell but adding specific ones for hero) */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://picsum.photos/seed/surf/1920/1080" 
          alt="Watersports Hero" 
          className="w-full h-full object-cover opacity-30 mix-blend-overlay"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-slate-950/60 backdrop-blur-[2px]" />
      </div>

      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row justify-between items-center lg:items-end gap-12">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl text-center lg:text-left"
          >
            <span className="inline-block px-4 py-1.5 mb-6 rounded-full bg-cyan-500/10 backdrop-blur-md border border-cyan-500/20 text-cyan-400 text-[10px] font-bold uppercase tracking-[0.3em]">
              Premium Watersports Destination
            </span>
            <h1 className="font-display text-6xl md:text-8xl font-black text-white mb-6 leading-[0.9] tracking-tighter uppercase italic">
              CONQUER THE <span className="text-yellow-400 not-italic">OCEAN</span> WAVES.
            </h1>
            <p className="text-lg md:text-xl text-white/60 mb-10 font-medium max-w-xl mx-auto lg:mx-0 leading-relaxed text-balance">
              Experience the ultimate chill and thrill at Charlieswatersports. From Crazy Sofa to high-performance Jet Skis.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <button 
                onClick={onCtaClick}
                className="w-full sm:w-auto px-10 py-5 bg-yellow-400 text-black rounded-full font-black uppercase tracking-widest hover:bg-yellow-300 transition-all shadow-2xl shadow-yellow-400/30"
              >
                Start Adventure
              </button>
            </div>
          </motion.div>

          {/* Stat Cards from Design HTML */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex gap-4"
          >
            <div className="backdrop-blur-xl bg-white/5 p-6 rounded-3xl border border-white/10 text-center min-w-[140px] shadow-2xl">
              <span className="block text-4xl font-black text-white mb-1 tracking-tighter italic">10+</span>
              <span className="text-[10px] text-white/40 uppercase tracking-widest font-black">Activities</span>
            </div>
            <div className="backdrop-blur-xl bg-white/5 p-6 rounded-3xl border border-white/10 text-center min-w-[140px] shadow-2xl">
              <span className="block text-4xl font-black text-cyan-400 mb-1 tracking-tighter italic uppercase">PRO</span>
              <span className="text-[10px] text-white/40 uppercase tracking-widest font-black">Coaching</span>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div 
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/30"
      >
        <span className="text-[10px] font-bold uppercase tracking-[0.4em]">Scroll</span>
        <div className="w-px h-12 bg-gradient-to-b from-cyan-400/50 to-transparent" />
      </motion.div>
    </section>
  );
}
