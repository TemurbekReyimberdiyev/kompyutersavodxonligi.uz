import React, { useState } from 'react';
import { Send, Menu, X } from 'lucide-react';

export default function Header({ onNavigate }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (sectionId) => {
    setMobileMenuOpen(false);
    onNavigate(sectionId);
  };

  return (
    <header className="sticky top-0 z-50 bg-[#050a07]/85 backdrop-blur-xl border-b border-lime-500/15">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between gap-4">
        {/* IT PARK KHOREZM Logo */}
        <a
          href="#hero"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('hero');
          }}
          className="flex items-center gap-2.5 sm:gap-3 group shrink-0"
        >
          {/* Sayt Logosi */}
          <img
            src="/site-logo.jpg"
            alt="Kompyuter Savodxonligi Logo"
            className="w-10 h-10 sm:w-11 sm:h-11 rounded-full object-cover border border-[#a3e635]/50 shadow-[0_0_20px_rgba(163,230,53,0.3)] group-hover:scale-105 transition-transform shrink-0"
          />
          <div className="flex flex-col leading-none">
            <span className="text-sm sm:text-base font-black tracking-wide text-white">
              KOMPYUTER
            </span>
            <span className="mt-0.5 inline-block bg-[#a3e635] text-[#050a07] text-[9px] sm:text-[10px] font-black tracking-widest px-1.5 py-0.5 rounded-xs w-fit">
              SAVODXONLIGI
            </span>
          </div>
        </a>

        {/* Desktop Nav Links */}
        <nav className="hidden md:flex items-center gap-2 lg:gap-7 text-xs lg:text-sm font-medium text-slate-300">
          <button
            onClick={() => handleNavClick('hero')}
            className="hover:text-[#a3e635] transition-colors cursor-pointer py-1.5"
          >
            Bosh sahifa
          </button>
          <button
            onClick={() => handleNavClick('lessons')}
            className="hover:text-[#a3e635] transition-colors cursor-pointer py-1.5"
          >
            Kurs dasturi
          </button>
          <button
            onClick={() => handleNavClick('benefits')}
            className="hover:text-[#a3e635] transition-colors cursor-pointer py-1.5"
          >
            Afzalliklar
          </button>
          <button
            onClick={() => handleNavClick('cta')}
            className="hover:text-[#a3e635] transition-colors cursor-pointer py-1.5"
          >
            Biz haqimizda
          </button>
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-2.5">
          <a
            href="https://t.me/temuurbek_21"
            target="_blank"
            rel="noopener noreferrer"
            className="lime-btn px-3.5 sm:px-5 py-2 sm:py-2.5 rounded-xl text-xs sm:text-sm font-extrabold inline-flex items-center gap-2 shrink-0"
          >
            <Send className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            <span>Kursga yozilish</span>
          </a>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Menyu"
            className="md:hidden p-2 rounded-xl bg-white/5 border border-lime-500/20 text-slate-200 hover:text-[#a3e635] cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#07110a]/95 backdrop-blur-xl border-b border-lime-500/20 px-4 py-4 space-y-2">
          <button
            onClick={() => handleNavClick('hero')}
            className="block w-full text-left px-3 py-2.5 rounded-xl text-sm font-semibold text-slate-200 hover:bg-lime-500/10 hover:text-[#a3e635]"
          >
            Bosh sahifa
          </button>
          <button
            onClick={() => handleNavClick('lessons')}
            className="block w-full text-left px-3 py-2.5 rounded-xl text-sm font-semibold text-slate-200 hover:bg-lime-500/10 hover:text-[#a3e635]"
          >
            Kurs dasturi (24 ta mavzu)
          </button>
          <button
            onClick={() => handleNavClick('benefits')}
            className="block w-full text-left px-3 py-2.5 rounded-xl text-sm font-semibold text-slate-200 hover:bg-lime-500/10 hover:text-[#a3e635]"
          >
            Afzalliklar
          </button>
          <button
            onClick={() => handleNavClick('cta')}
            className="block w-full text-left px-3 py-2.5 rounded-xl text-sm font-semibold text-slate-200 hover:bg-lime-500/10 hover:text-[#a3e635]"
          >
            Biz haqimizda
          </button>
        </div>
      )}
    </header>
  );
}
