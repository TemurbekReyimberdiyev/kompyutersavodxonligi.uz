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
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 h-15 sm:h-18 flex items-center justify-between gap-2 sm:gap-4">
        {/* Left: Sayt Logosi (Transparent PNG) */}
        <a
          href="#hero"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('hero');
          }}
          className="flex items-center gap-2.5 group min-w-0 shrink"
        >
          <img
            src="/site-logo.png"
            alt="Kompyuter Savodxonligi Kurs Logo"
            className="w-9 h-9 sm:w-11 sm:h-11 rounded-xl object-contain group-hover:scale-105 transition-transform shrink-0"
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

        {/* Right CTA & Mobile Menu Button */}
        <div className="flex items-center gap-2 shrink-0">
          <a
            href="https://t.me/temuurbek_21"
            target="_blank"
            rel="noopener noreferrer"
            className="lime-btn px-3 sm:px-5 py-2 sm:py-2.5 rounded-xl text-[11px] sm:text-sm font-extrabold inline-flex items-center gap-1.5 sm:gap-2 min-h-[40px] shrink-0"
          >
            <Icon icon="fa6-brands:telegram" className="w-4 h-4 shrink-0" />
            <span>Kursga yozilish</span>
          </a>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Menyu"
            className="lg:hidden w-10 h-10 flex items-center justify-center rounded-xl bg-white/5 border border-lime-500/20 text-slate-200 hover:text-[#a3e635] cursor-pointer shrink-0"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#07110a]/98 backdrop-blur-xl border-b border-lime-500/20 px-4 py-3 space-y-1.5">
          <button
            onClick={() => handleNavClick('hero')}
            className="block w-full text-left px-3.5 py-3 rounded-xl text-sm font-semibold text-[#a3e635] bg-lime-500/10 min-h-[44px]"
          >
            Bosh sahifa
          </button>
          <button
            onClick={() => handleNavClick('lessons')}
            className="block w-full text-left px-3.5 py-3 rounded-xl text-sm font-semibold text-slate-200 hover:bg-lime-500/10 hover:text-[#a3e635] min-h-[44px]"
          >
            Kurs dasturi
          </button>
          <button
            onClick={() => handleNavClick('benefits')}
            className="block w-full text-left px-3.5 py-3 rounded-xl text-sm font-semibold text-slate-200 hover:bg-lime-500/10 hover:text-[#a3e635] min-h-[44px]"
          >
            Afzalliklar
          </button>
          <button
            onClick={() => handleNavClick('audience')}
            className="block w-full text-left px-3.5 py-3 rounded-xl text-sm font-semibold text-slate-200 hover:bg-lime-500/10 hover:text-[#a3e635] min-h-[44px]"
          >
            Kimlar uchun
          </button>
          <button
            onClick={() => handleNavClick('cta')}
            className="block w-full text-left px-3.5 py-3 rounded-xl text-sm font-semibold text-slate-200 hover:bg-lime-500/10 hover:text-[#a3e635] min-h-[44px]"
          >
            Kursga yozilish
          </button>
        </div>
      )}
    </header>
  );
}
