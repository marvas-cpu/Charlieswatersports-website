import { motion } from 'motion/react';
import { Waves, CheckCircle } from 'lucide-react';

export default function Welcome() {
  return (
    <section className="py-24 relative overflow-hidden z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="flex items-center gap-3 text-cyan-400 mb-6">
              <Waves className="w-10 h-10" />
              <span className="font-black uppercase tracking-[0.4em] text-xs">Welcome to Charlieswatersports</span>
            </div>
            <h2 className="font-display text-4xl md:text-6xl font-black text-white mb-8 leading-[0.9] tracking-tighter uppercase italic">
              YOUR PREMIER <br />
              <span className="text-yellow-400 not-italic">WATERSPORTS</span> HUB
            </h2>
            <p className="text-lg text-white/60 font-medium leading-relaxed mb-10">
              Located at the heart of the coast, we offer the ultimate aquatic experience for thrill-seekers and leisure lovers alike. We are dedicated to providing safe, high-quality, and fun-filled adventures.
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-12">
              {[
                'Certified Instructors',
                'Top-Tier Equipment',
                'Family Friendly',
                'Professional Coaching'
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3 font-bold text-white/80 frosted-glass px-6 py-4 rounded-2xl">
                  <CheckCircle className="w-5 h-5 text-yellow-400" />
                  <span className="text-sm uppercase tracking-wider">{item}</span>
                </div>
              ))}
            </div>
            
            <button className="px-10 py-5 border border-white/20 text-white rounded-full font-bold uppercase tracking-widest hover:bg-white/10 transition-all backdrop-blur-md">
              Discover Our Story
            </button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="aspect-[4/5] rounded-[3rem] overflow-hidden shadow-2xl relative border border-white/10">
              <img 
                src="https://picsum.photos/seed/experience/800/1000" 
                alt="Watersports Experience" 
                className="w-full h-full object-cover grayscale-[0.3]"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-slate-950/20" />
              
              <div className="absolute bottom-8 left-8 right-8 bg-black/40 backdrop-blur-2xl border border-white/10 p-8 rounded-[2rem] text-white">
                <span className="block text-5xl font-black text-yellow-400 mb-1 tracking-tighter italic">15+</span>
                <span className="text-[10px] uppercase tracking-[0.3em] font-black text-white/60">Years of Experience</span>
              </div>
            </div>
            {/* Mesh background for image container */}
            <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-yellow-500 rounded-full mix-blend-screen filter blur-[80px] opacity-10 -z-10" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
