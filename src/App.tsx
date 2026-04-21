/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Welcome from './components/Welcome';
import ServicesGrid from './components/ServicesGrid';
import SafetySection from './components/SafetySection';
import GalleryPreview from './components/GalleryPreview';
import Footer from './components/Footer';
import ActivityDetail from './components/ActivityDetail';
import { ACTIVITIES, Activity } from './constants';

export default function App() {
  const [activePage, setActivePage] = useState('home');
  const [selectedActivityId, setSelectedActivityId] = useState<string | null>(null);

  // Scroll to top on page change
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [activePage, selectedActivityId]);

  const handleActivityClick = (id: string) => {
    setSelectedActivityId(id);
    setActivePage('activity-detail');
  };

  const selectedActivity = ACTIVITIES.find(a => a.id === selectedActivityId);

  const renderContent = () => {
    if (activePage === 'activity-detail' && selectedActivity) {
      return (
        <ActivityDetail 
          activity={selectedActivity} 
          onBack={() => setActivePage('services')} 
        />
      );
    }

    switch (activePage) {
      case 'home':
        return (
          <>
            <Hero onCtaClick={() => setActivePage('services')} />
            <Welcome />
            <ServicesGrid onActivityClick={handleActivityClick} />
            <SafetySection />
            <GalleryPreview />
          </>
        );
      case 'about':
        return (
          <div className="pt-40 pb-20 max-w-4xl mx-auto px-4 text-center">
            <h1 className="text-6xl font-display font-black mb-10 uppercase tracking-tighter italic">About Us</h1>
            <p className="text-xl text-white/60 font-medium leading-relaxed mb-12">
              Charlieswatersports is dedicated to providing the most exciting watersports experiences. Our mission is to combine professional safety with pure fun.
            </p>
            <img src="https://picsum.photos/seed/about/1200/600" alt="About" className="rounded-[3rem] shadow-2xl mb-12 grayscale-[0.2] border border-white/10" />
            <Welcome />
          </div>
        );
      case 'services':
        return (
          <div className="pt-20">
            <ServicesGrid onActivityClick={handleActivityClick} />
            <SafetySection />
          </div>
        );
      case 'gallery':
        return (
          <div className="pt-20">
            <GalleryPreview />
          </div>
        );
      case 'contact':
        return (
          <div className="pt-40 pb-20 max-w-7xl mx-auto px-4">
             <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
                <div>
                  <h1 className="text-6xl font-display font-black mb-10 uppercase tracking-tighter italic">Get in Touch</h1>
                  <p className="text-xl text-white/60 font-medium leading-relaxed mb-10">
                    Have questions about our activities? We're here to help!
                  </p>
                  <div className="space-y-8">
                    <div>
                      <span className="block text-xs font-black uppercase tracking-[0.3em] text-cyan-400 mb-2">Location</span>
                      <p className="text-2xl font-black italic uppercase tracking-tighter text-white">The Heart of the Coast</p>
                    </div>
                    <div>
                      <span className="block text-xs font-black uppercase tracking-[0.3em] text-cyan-400 mb-2">Social</span>
                      <p className="text-2xl font-black italic uppercase tracking-tighter text-white">@charlieswatersports</p>
                    </div>
                  </div>
                </div>
                <div className="frosted-glass p-10 rounded-[3rem]">
                   <form className="space-y-6">
                      <div>
                        <label className="block text-[10px] font-black uppercase tracking-[0.3em] text-white/40 mb-2">Full Name</label>
                        <input type="text" className="w-full bg-white/5 border border-white/10 p-4 rounded-xl focus:border-yellow-400 outline-none transition-all text-white" placeholder="Name" />
                      </div>
                      <div>
                        <label className="block text-[10px] font-black uppercase tracking-[0.3em] text-white/40 mb-2">Email Address</label>
                        <input type="email" className="w-full bg-white/5 border border-white/10 p-4 rounded-xl focus:border-yellow-400 outline-none transition-all text-white" placeholder="Email" />
                      </div>
                      <button className="w-full bg-yellow-400 text-black py-5 rounded-full font-black uppercase tracking-widest hover:bg-yellow-300 transition-all">Send Message</button>
                   </form>
                </div>
             </div>
          </div>
        );
      case 'book':
        return (
          <div className="pt-40 max-w-4xl mx-auto px-4 pb-20 text-center">
             <h1 className="text-6xl font-display font-black mb-6 uppercase tracking-tighter italic">Book Adventure</h1>
             <p className="text-xl text-white/40 mb-12 font-medium">Secure your spot on the water.</p>
             <div className="frosted-glass p-12 rounded-[3rem] text-white border-yellow-400/20">
                <span className="block text-xs font-black uppercase tracking-[0.3em] mb-4 text-cyan-400">Booking System</span>
                <h3 className="text-3xl font-black mb-8 italic uppercase tracking-tighter">Charlieswatersports Integration</h3>
                <button className="px-10 py-5 bg-yellow-400 text-black rounded-full font-black uppercase tracking-widest hover:scale-105 transition-transform shadow-2xl">Connect with Us</button>
             </div>
          </div>
        )
      default:
        return <Hero onCtaClick={() => setActivePage('services')} />;
    }
  };

  return (
    <div className="min-h-screen bg-black text-white font-sans selection:bg-yellow-400 selection:text-black overflow-x-hidden relative">
      {/* Background Mesh Gradients */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
        <div className="absolute -top-24 -left-24 w-[500px] h-[500px] bg-cyan-500 rounded-full mix-blend-screen filter blur-[120px] opacity-10"></div>
        <div className="absolute top-1/2 -right-24 w-[400px] h-[400px] bg-yellow-600 rounded-full mix-blend-screen filter blur-[100px] opacity-5"></div>
      </div>

      <div className="relative z-10">
        <Navbar activePage={activePage} setActivePage={setActivePage} />
        
        <main>
          <AnimatePresence mode="wait">
            <motion.div
              key={activePage + (selectedActivityId || '')}
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.02 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            >
              {renderContent()}
            </motion.div>
          </AnimatePresence>
        </main>

        <Footer />
      </div>
    </div>
  );
}

