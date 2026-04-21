import { Waves, Instagram, Facebook, Twitter, Anchor } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="pt-24 pb-12 relative z-10 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-16 mb-20">
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center gap-2 mb-8">
               <div className="w-8 h-8 bg-cyan-400 rounded-lg flex items-center justify-center">
                 <Waves className="w-5 h-5 text-black" />
               </div>
              <span className="font-display text-2xl font-black tracking-tighter uppercase italic">CHARLIES</span>
            </div>
            <p className="text-white/40 font-medium leading-relaxed mb-8">
              Premium watersports center. Providing safe, high-quality, and unforgettable experiences.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-12 h-12 rounded-2xl frosted-glass flex items-center justify-center hover:bg-yellow-400 hover:text-black transition-all group border-white/5">
                <Instagram className="w-5 h-5 group-hover:scale-110 transition-transform" />
              </a>
              <a href="#" className="w-12 h-12 rounded-2xl frosted-glass flex items-center justify-center hover:bg-yellow-400 hover:text-black transition-all group border-white/5">
                <Facebook className="w-5 h-5 group-hover:scale-110 transition-transform" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-display text-xs font-black mb-8 uppercase tracking-[0.4em] text-cyan-400 italic">Activities</h4>
            <ul className="space-y-4 text-white/40 font-black text-[10px] uppercase tracking-widest">
              <li><a href="#" className="hover:text-yellow-400 transition-colors">Crazy Sofa</a></li>
              <li><a href="#" className="hover:text-yellow-400 transition-colors">Jet Ski</a></li>
              <li><a href="#" className="hover:text-yellow-400 transition-colors">Parasailing</a></li>
              <li><a href="#" className="hover:text-yellow-400 transition-colors">Waterski</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-display text-xs font-black mb-8 uppercase tracking-[0.4em] text-cyan-400 italic">Explore</h4>
            <ul className="space-y-4 text-white/40 font-black text-[10px] uppercase tracking-widest">
              <li><a href="#" className="hover:text-yellow-400 transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-yellow-400 transition-colors">Gallery</a></li>
              <li><a href="#" className="hover:text-yellow-400 transition-colors">Safety Standards</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-display text-xs font-black mb-8 uppercase tracking-[0.4em] text-cyan-400 italic">Legal</h4>
            <ul className="space-y-4 text-white/40 font-black text-[10px] uppercase tracking-widest">
              <li><a href="#" className="hover:text-yellow-400 transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-yellow-400 transition-colors">Terms of Service</a></li>
            </ul>
          </div>
        </div>

        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8">
          <p className="text-white/20 text-[10px] uppercase tracking-[0.3em] font-black italic">
            © {new Date().getFullYear()} Charlieswatersports • Professional Center
          </p>
          <div className="flex items-center gap-6 text-[10px] uppercase tracking-[0.3em] font-black text-white/20">
            <div className="flex items-center gap-2 text-yellow-400">
               <div className="w-1.5 h-1.5 bg-yellow-400 rounded-full animate-pulse"></div>
               <span>Professional Life Guards</span>
            </div>
            <div className="flex items-center gap-2 italic">
               <Anchor className="w-4 h-4" />
               <span>Elite Experience</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
