import React, { useState } from 'react';
import { X } from 'lucide-react';
import Header from './components/Header';
import Hero from './components/Hero';
import AudienceSection from './components/AudienceSection';
import BenefitsSection from './components/BenefitsSection';
import SkillsSection from './components/SkillsSection';
import LessonsSection from './components/LessonsSection';
import Footer from './components/Footer';

export default function App() {
  const [videoOpen, setVideoOpen] = useState(false);

  const handleNavigate = (sectionId) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#050a07] text-slate-100 lime-glow-bg">
      {/* Header */}
      <Header onNavigate={handleNavigate} />

      <main className="flex-1">
        {/* 1. Hero */}
        <Hero
          onGoToLessons={() => handleNavigate('lessons')}
          onGoToVideo={() => setVideoOpen(true)}
        />

        {/* 2. Kimlar uchun foydali? */}
        <AudienceSection />

        {/* 3. Kompyuter savodxonligi sizga nima beradi? */}
        <BenefitsSection />

        {/* 4. Kursda nimalarni o'rganasiz? */}
        <SkillsSection />

        {/* 5. Kurs dasturi (24 ta mavzu) + 4 talik chiziq */}
        <LessonsSection onOpenPreview={() => setVideoOpen(true)} />
      </main>

      {/* 6. O'z imkoniyatlaringizni kengaytiring! */}
      <Footer />

      {/* Video Modal (opens when clicking "Kurs haqida video") */}
      {videoOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4"
          onClick={() => setVideoOpen(false)}
        >
          <div
            className="relative max-w-4xl w-full dark-glass-card rounded-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="bg-[#07110a] px-4 py-3 flex items-center justify-between border-b border-lime-500/20">
              <span className="text-xs sm:text-sm font-bold text-white">
                Kurs haqida video • 1-Dars Namoyishi
              </span>
              <button
                onClick={() => setVideoOpen(false)}
                className="text-slate-300 hover:text-[#a3e635] p-1 cursor-pointer"
                aria-label="Yopish"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="aspect-video bg-black">
              <iframe
                className="w-full h-full"
                src="https://www.youtube-nocookie.com/embed/8aGhZQkoFbQ?rel=0"
                title="Kompyuter Savodxonligi Kurs haqida video"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
