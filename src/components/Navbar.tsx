import { motion } from 'motion/react';
import { Menu, X, Waves } from 'lucide-react';
import { useState } from 'react';

interface NavbarProps {
  activePage: string;
  setActivePage: (page: string) => void;
}

export default function Navbar({ activePage, setActivePage }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { name: 'Home', id: 'home' },
    { name: 'About', id: 'about' },
    { name: 'Services', id: 'services' },
    { name: 'Gallery', id: 'gallery' },
    { name: 'Contact', id: 'contact' },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-black/40 backdrop-blur-md border-b border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          <div 
            className="flex items-center gap-2 cursor-pointer" 
            onClick={() => setActivePage('home')}
          >
            <div className="w-8 h-8 bg-cyan-400 rounded-lg flex items-center justify-center">
               <Waves className="w-5 h-5 text-black" />
            </div>
            <span className="font-display text-2xl font-black tracking-tighter text-white uppercase italic">
              CHARLIES
            </span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => setActivePage(item.id)}
                className={`text-xs font-black uppercase tracking-[0.2em] transition-colors ${
                  activePage === item.id ? 'text-yellow-400' : 'text-white/60 hover:text-white'
                }`}
              >
                {item.name}
              </button>
            ))}
            <button 
              onClick={() => setActivePage('book')}
              className="bg-yellow-400 text-black px-8 py-3 rounded-full text-xs font-black uppercase tracking-widest hover:bg-yellow-300 transition-all shadow-xl shadow-yellow-400/20"
            >
              Book Now
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="text-white">
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Panel */}
      {isOpen && (
        <motion.div 
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden bg-slate-900/95 backdrop-blur-xl border-b border-white/10 px-4 py-6"
        >
          <div className="flex flex-col gap-4">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  setActivePage(item.id);
                  setIsOpen(false);
                }}
                className={`text-left text-lg font-semibold uppercase tracking-wide ${
                  activePage === item.id ? 'text-cyan-400' : 'text-white/60'
                }`}
              >
                {item.name}
              </button>
            ))}
            <button 
               onClick={() => {
                setActivePage('book');
                setIsOpen(false);
              }}
              className="w-full bg-cyan-400 text-slate-950 py-3 rounded-full font-bold uppercase tracking-wider"
            >
              Book Now
            </button>
          </div>
        </motion.div>
      )}
    </nav>
  );
}
