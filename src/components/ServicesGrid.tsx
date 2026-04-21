import { motion } from 'motion/react';
import { ACTIVITIES, CATEGORIES } from '../constants';
import { Zap, Users, Heart, Anchor, ArrowRight } from 'lucide-react';

interface ServicesGridProps {
  onActivityClick: (id: string) => void;
}

export default function ServicesGrid({ onActivityClick }: ServicesGridProps) {
  return (
    <section className="py-24 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <span className="text-cyan-400 font-black uppercase tracking-[0.4em] text-xs mb-4 block italic">Professional Services</span>
          <h2 className="font-display text-4xl md:text-7xl font-black text-white leading-[0.8] tracking-tighter uppercase italic">
            SELECT YOUR <span className="text-yellow-400 not-italic tracking-normal">EXPERIENCE</span>
          </h2>
          <div className="w-24 h-1.5 bg-yellow-400 mx-auto mt-8 rounded-full" />
        </div>

        {/* Featured Activities Full List */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {ACTIVITIES.map((activity, i) => (
            <motion.div
              key={activity.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="group cursor-pointer frosted-glass p-4 rounded-[3rem] hover:bg-white/10 transition-all duration-500 border-white/5 hover:border-yellow-400/30"
              onClick={() => onActivityClick(activity.id)}
            >
              <div className="relative aspect-[4/3] rounded-[2.5rem] overflow-hidden mb-6 shadow-2xl">
                <img 
                  src={activity.image} 
                  alt={activity.name} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000 grayscale-[0.2] group-hover:grayscale-0"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center backdrop-blur-[2px]">
                   <button className="bg-yellow-400 text-black px-8 py-3 rounded-full font-black uppercase tracking-widest flex items-center gap-2 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                     Explore <ArrowRight className="w-5 h-5" />
                   </button>
                </div>
                <div className="absolute top-6 left-6 px-4 py-1.5 rounded-full bg-black/80 backdrop-blur-md text-[10px] font-black uppercase tracking-[0.2em] text-cyan-400 border border-white/10 italic">
                  {activity.category}
                </div>
              </div>
              <div className="px-4 pb-4">
                <h4 className="font-display text-2xl font-black mb-2 group-hover:text-yellow-400 transition-colors uppercase tracking-tighter italic">
                  {activity.name}
                </h4>
                <div className="flex items-center gap-4 text-white/40 text-[10px] font-black uppercase tracking-[0.2em] italic">
                  <span className="flex items-center gap-1.5"><Anchor className="w-4 h-4 text-cyan-400" /> {activity.duration}</span>
                  <span className="flex items-center gap-1.5"><Users className="w-4 h-4 text-cyan-400" /> {activity.capacity}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
