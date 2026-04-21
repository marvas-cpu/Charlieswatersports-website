import { Instagram } from 'lucide-react';
import { motion } from 'motion/react';

export default function GalleryPreview() {
  const images = [
    'https://picsum.photos/seed/view1/600/600',
    'https://picsum.photos/seed/view2/600/600',
    'https://picsum.photos/seed/view3/600/600',
    'https://picsum.photos/seed/view4/600/600',
    'https://picsum.photos/seed/view5/600/600',
    'https://picsum.photos/seed/view6/600/600',
  ];

  return (
    <section className="py-24 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end gap-6 mb-12 text-center md:text-left">
          <div>
            <h2 className="font-display text-4xl md:text-6xl font-black text-white mb-4 tracking-tighter uppercase italic">CAPTURED <span className="text-yellow-400 not-italic">MOMENTS</span></h2>
            <p className="text-white/40 font-medium text-lg italic uppercase tracking-tighter">Follow our daily adventures of high-speed memories.</p>
          </div>
          <a href="#" className="flex items-center gap-3 px-8 py-4 frosted-glass rounded-full font-black uppercase tracking-widest text-xs hover:bg-white/10 transition-all group border-white/10">
            <Instagram className="w-5 h-5 text-yellow-400 group-hover:scale-110 transition-transform" />
            @charlieswatersports
          </a>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {images.map((src, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="aspect-square rounded-3xl overflow-hidden relative group cursor-pointer border border-white/5 shadow-2xl"
            >
              <img 
                src={src} 
                alt={`Gallery ${i}`} 
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 grayscale-[0.2] group-hover:grayscale-0"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-slate-950/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center backdrop-blur-[1px]">
                <Instagram className="w-8 h-8 text-white opacity-80" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
