import { motion } from 'motion/react';
import { Activity } from '../constants';
import { Clock, Users, ArrowLeft, Shield, AlertTriangle, CheckCircle2 } from 'lucide-react';

interface ActivityDetailProps {
  activity: Activity;
  onBack: () => void;
}

export default function ActivityDetail({ activity, onBack }: ActivityDetailProps) {
  return (
    <div className="pt-24 min-h-screen relative z-10">
      {/* Navigation Rail */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        <button 
          onClick={onBack}
          className="flex items-center gap-2 text-white/40 hover:text-yellow-400 transition-colors uppercase tracking-[0.4em] text-[10px] font-black italic"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Services
        </button>
      </div>

      <div className="max-w-7xl mx-auto px-4 pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          {/* Left Side: Images */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-6"
          >
            <div className="aspect-[4/3] rounded-[3.5rem] overflow-hidden shadow-2xl border border-white/5 relative group">
              <img 
                src={activity.image} 
                alt={activity.name} 
                className="w-full h-full object-cover grayscale-[0.2] transition-all duration-1000 group-hover:grayscale-0 group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-black/10 pointer-events-none" />
            </div>
            <div className="grid grid-cols-3 gap-6">
              {[1, 2, 3].map((i) => (
                <div key={i} className="aspect-square rounded-[2rem] overflow-hidden shadow-md border border-white/5 group bg-white/5">
                   <img 
                    src={`https://picsum.photos/seed/${activity.id}-${i}/400/400`} 
                    alt="Detail" 
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-125 grayscale-[0.4] group-hover:grayscale-0"
                    referrerPolicy="no-referrer"
                  />
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right Side: Info */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-yellow-400/20 text-yellow-400 text-[10px] font-black uppercase tracking-[0.2em] mb-6 border border-yellow-400/30 italic">
              <Shield className="w-3 h-3" /> {activity.category}
            </div>
            <h1 className="font-display text-5xl md:text-8xl font-black text-white mb-8 leading-[0.8] tracking-tighter uppercase italic">
              {activity.name}
            </h1>
            
            <div className="flex flex-wrap gap-8 mb-10 pb-10 border-b border-white/5">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-2xl frosted-glass flex items-center justify-center text-cyan-400">
                   <Clock className="w-6 h-6" />
                </div>
                <div>
                  <span className="block text-[10px] uppercase tracking-[0.3em] text-white/40 font-black italic mb-1">Duration</span>
                  <span className="font-black text-white uppercase italic text-xl tracking-tighter">{activity.duration}</span>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-2xl frosted-glass flex items-center justify-center text-cyan-400">
                  <Users className="w-6 h-6" />
                </div>
                <div>
                  <span className="block text-[10px] uppercase tracking-[0.3em] text-white/40 font-black italic mb-1">Capacity</span>
                  <span className="font-black text-white uppercase italic text-xl tracking-tighter">{activity.capacity}</span>
                </div>
              </div>
            </div>

            <div className="mb-12">
              <h3 className="text-xs font-black font-display uppercase tracking-[0.4em] text-cyan-400 mb-4 italic">Description</h3>
              <p className="text-xl text-white/60 font-medium leading-[1.6]">
                {activity.description}
              </p>
            </div>

            <div className="frosted-glass p-10 rounded-[3rem] mb-12 border border-white/10 shadow-2xl relative overflow-hidden">
               <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-400 rounded-full filter blur-[100px] opacity-10" />
              <h3 className="flex items-center gap-3 text-xs font-black uppercase tracking-[0.4em] text-white mb-8 italic">
                 <AlertTriangle className="w-5 h-5 text-cyan-400" />
                 Safety & Requirements
              </h3>
              <ul className="space-y-6">
                {activity.requirements.map((req, i) => (
                  <li key={i} className="flex items-center gap-4 text-white/60">
                    <CheckCircle2 className="w-6 h-6 text-cyan-400 flex-shrink-0" />
                    <span className="font-bold text-sm uppercase tracking-wider">{req}</span>
                  </li>
                ))}
              </ul>
            </div>

            <button className="w-full bg-yellow-400 text-black py-8 rounded-full text-2xl font-black uppercase tracking-[0.2em] hover:bg-yellow-300 transition-all shadow-[0_0_50px_rgba(250,204,21,0.2)] hover:shadow-[0_0_80px_rgba(250,204,21,0.4)] transform hover:-translate-y-1">
              Book Journey
            </button>
            <p className="text-center mt-8 text-white/20 text-[10px] font-black uppercase tracking-[0.4em] italic">
              Elite Staff • Premium Equipment • Full Insurance
            </p>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
