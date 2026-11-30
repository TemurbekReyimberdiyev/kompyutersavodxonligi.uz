import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import AudienceSection from './components/AudienceSection';
import BenefitsSection from './components/BenefitsSection';
import SkillsSection from './components/SkillsSection';
import LessonsSection from './components/LessonsSection';
import VideoPreview from './components/VideoPreview';
import ClosedGroupSection from './components/ClosedGroupSection';
import CertificateSection from './components/CertificateSection';
import Mentor from './components/Mentor';
import Pricing from './components/Pricing';
import FloatingCTA from './components/FloatingCTA';
import Footer from './components/Footer';

export default function App() {
  const handleNavigate = (sectionId) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#050a07] text-slate-100 lime-glow-bg">
      {/* Sticky Dark Glass Header */}
      <Header onNavigate={handleNavigate} />

      <main className="flex-1">
        {/* 1. Hero Section */}
        <Hero
          onGoToLessons={() => handleNavigate('lessons')}
          onGoToVideo={() => handleNavigate('preview')}
        />

        {/* 2. Kimlar uchun foydali? (4 Portrait Cards) */}
        <AudienceSection />

        {/* 3. Kompyuter savodxonligi sizga nima beradi? (Chart Laptop + 5 Checkmarks) */}
        <BenefitsSection />

        {/* 4. Kursda nimalarni o'rganasiz? (Skewed Ribbon + 6 Skill Cards) */}
        <SkillsSection />

        {/* 5. Kurs dasturi (24 ta mavzu) + 4 Guarantees Strip */}
        <LessonsSection
          onOpenPreview={() => handleNavigate('preview')}
        />

        {/* 6. 1-Dars Bepul Video Preview */}
        <VideoPreview />

        {/* 7. Yopiq Telegram Kanal & Materiallar */}
        <ClosedGroupSection />

        {/* 8. Rasmiy Sertifikat */}
        <CertificateSection />

        {/* 9. Biz haqimizda & Bosh Mentor */}
        <Mentor />

        {/* 10. Kurs Narxi & Rasmiy Poster */}
        <Pricing />
      </main>

      {/* Final CTA Banner & Footer */}
      <Footer />

      {/* Floating Telegram Button */}
      <FloatingCTA />
    </div>
  );
}
