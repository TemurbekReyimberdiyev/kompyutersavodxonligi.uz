import React, { useState } from 'react';
import { Icon } from '@iconify/react';
import { Menu, X } from 'lucide-react';

export default function Header({ onNavigate }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (sectionId) => {
    setMobileMenuOpen(false);
    onNavigate(sectionId);
  };

  return (
    <header className="sticky top-0 z-50 bg-[#050a07]/90 backdrop-blur-xl border-b border-lime-500/15">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-18 flex items-center justify-between gap-4">
        {/* Left: Sayt Logosi */}
        <a
          href="#hero"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('hero');
          }}
          className="flex items-center gap-2.5 group shrink-0"
        >
          <img
            src="/site-logo.jpg"
            alt="Kompyuter Savodxonligi Logo"
            className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl object-cover border border-[#a3e635]/50 shadow-[0_0_18px_rgba(163,230,53,0.3)] group-hover:scale-105 transition-transform shrink-0"
          />
          <div className="flex flex-col leading-none">
            <span className="text-xs sm:text-sm font-black tracking-wide text-white">
              KOMPYUTER
            </span>
            <div className="flex items-center gap-1.5 mt-0.5">
              <span className="text-[10px] sm:text-xs font-extrabold tracking-wide text-slate-200">
                SAVODXONLIGI
              </span>
              <span className="bg-[#a3e635] text-[#050a07] text-[8px] sm:text-[9px] font-black tracking-wider px-1.5 py-0.5 rounded-xs">
                KURS
              </span>
            </div>
          </div>
        </a>

        {/* Center Nav Links */}
        <nav className="hidden lg:flex items-center gap-6 text-xs xl:text-sm font-medium text-slate-300">
          <button
            onClick={() => handleNavClick('hero')}
            className="text-white font-semibold border-b-2 border-[#a3e635] pb-1 cursor-pointer"
          >
            Bosh sahifa
          </button>
          <button
            onClick={() => handleNavClick('lessons')}
            className="hover:text-[#a3e635] transition-colors pb-1 cursor-pointer"
          >
            Kurs dasturi
          </button>
          <button
            onClick={() => handleNavClick('audience')}
            className="hover:text-[#a3e635] transition-colors pb-1 cursor-pointer"
          >
            Ustozlar
          </button>
          <button
            onClick={() => handleNavClick('benefits')}
            className="hover:text-[#a3e635] transition-colors pb-1 cursor-pointer"
          >
            Afzalliklar
          </button>
          <button
            onClick={() => handleNavClick('audience')}
            className="hover:text-[#a3e635] transition-colors pb-1 cursor-pointer"
          >
            Fikrlar
          </button>
          <button
            onClick={() => handleNavClick('cta')}
            className="hover:text-[#a3e635] transition-colors pb-1 cursor-pointer"
          >
            FAQ
          </button>
        </nav>

        {/* Right CTA */}
        <div className="flex items-center gap-2.5">
          <a
            href="https://t.me/temuurbek_21"
            target="_blank"
            rel="noopener noreferrer"
            className="lime-btn px-3.5 sm:px-5 py-2 sm:py-2.5 rounded-xl text-xs sm:text-sm font-extrabold inline-flex items-center gap-2 shrink-0"
          >
            <Icon icon="fa6-brands:telegram" className="w-4 h-4 sm:w-4.5 sm:h-4.5" />
            <span>Kursga yozilish</span>
          </a>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Menyu"
            className="lg:hidden p-2 rounded-xl bg-white/5 border border-lime-500/20 text-slate-200 hover:text-[#a3e635] cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#07110a]/95 backdrop-blur-xl border-b border-lime-500/20 px-4 py-4 space-y-1.5">
          <button
            onClick={() => handleNavClick('hero')}
            className="block w-full text-left px-3 py-2.5 rounded-xl text-sm font-semibold text-[#a3e635] bg-lime-500/10"
          >
            Bosh sahifa
          </button>
          <button
            onClick={() => handleNavClick('lessons')}
            className="block w-full text-left px-3 py-2.5 rounded-xl text-sm font-semibold text-slate-200 hover:bg-lime-500/10 hover:text-[#a3e635]"
          >
            Kurs dasturi
          </button>
          <button
            onClick={() => handleNavClick('benefits')}
            className="block w-full text-left px-3 py-2.5 rounded-xl text-sm font-semibold text-slate-200 hover:bg-lime-500/10 hover:text-[#a3e635]"
          >
            Afzalliklar
          </button>
          <button
            onClick={() => handleNavClick('audience')}
            className="block w-full text-left px-3 py-2.5 rounded-xl text-sm font-semibold text-slate-200 hover:bg-lime-500/10 hover:text-[#a3e635]"
          >
            Kimlar uchun
          </button>
          <button
            onClick={() => handleNavClick('cta')}
            className="block w-full text-left px-3 py-2.5 rounded-xl text-sm font-semibold text-slate-200 hover:bg-lime-500/10 hover:text-[#a3e635]"
          >
            Kursga yozilish
          </button>
        </div>
      )}
    </header>
  );
}
