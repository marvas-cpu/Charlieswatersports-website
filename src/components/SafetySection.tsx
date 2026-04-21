import { ShieldCheck, UserCheck, Droplets, LifeBuoy } from 'lucide-react';
import { motion } from 'motion/react';

export default function SafetySection() {
  const safetyFeatures = [
    {
      icon: <ShieldCheck className="w-8 h-8" />,
      title: 'Certified Equipment',
      desc: 'All our gear is sourced from leading watersports brands and undergoes daily inspections.'
    },
    {
      icon: <UserCheck className="w-8 h-8" />,
      title: 'Expert Instructors',
      desc: 'Our multilingual team consists of certified professionals dedicated to your safety.'
    },
    {
      icon: <LifeBuoy className="w-8 h-8" />,
      title: 'Safety First',
      desc: 'We strictly follow international safety standards including mandatory life jackets.'
    },
    {
      icon: <Droplets className="w-8 h-8" />,
      title: 'Weather Monitoring',
      desc: 'Real-time weather and wind tracking to ensure optimal conditions for every activity.'
    }
  ];

  return (
    <section className="py-24 relative overflow-hidden z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <h2 className="font-display text-4xl md:text-6xl font-black mb-6 uppercase tracking-tighter italic">UNCOMPROMISING <span className="text-yellow-400 not-italic">SAFETY</span></h2>
          <p className="text-white/60 max-w-2xl mx-auto font-medium text-lg leading-relaxed">
            Your well-being is our top priority at Charlieswatersports. We combine state-of-the-art technology with professional expertise.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {safetyFeatures.map((feature, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="p-8 rounded-[2.5rem] frosted-glass hover:bg-white/10 transition-all group border-white/5"
            >
              <div className="text-cyan-400 mb-6 group-hover:scale-110 transition-transform duration-300">
                {feature.icon}
              </div>
              <h3 className="text-xl font-black mb-4 font-display uppercase tracking-tighter italic">{feature.title}</h3>
              <p className="text-white/40 text-sm font-medium leading-relaxed uppercase tracking-widest text-[10px]">
                {feature.desc}
              </p>
            </motion.div>
          ))}
        </div>

        <div className="mt-20 p-8 rounded-[3rem] frosted-glass flex flex-col md:flex-row items-center justify-between gap-8 shadow-2xl border-yellow-400/10">
          <div className="flex items-center gap-6">
            <div className="w-16 h-16 rounded-3xl bg-yellow-400/20 text-yellow-400 flex items-center justify-center flex-shrink-0">
              <ShieldCheck className="w-8 h-8" />
            </div>
            <div>
              <h4 className="text-xl font-black uppercase tracking-tighter italic">Professional Center</h4>
              <p className="text-white/40 font-medium text-xs uppercase tracking-widest">We provide comprehensive coverage and expert care.</p>
            </div>
          </div>
          <button className="whitespace-nowrap px-8 py-4 bg-yellow-400 text-black rounded-full font-black uppercase tracking-widest hover:bg-yellow-300 transition-all">
            Safety Standards
          </button>
        </div>
      </div>
    </section>
  );
}
