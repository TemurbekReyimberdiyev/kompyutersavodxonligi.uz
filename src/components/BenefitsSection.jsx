import React from 'react';
import { CheckCircle2 } from 'lucide-react';

const benefits = [
  'Kompyuterda mustaqil va ishonchli ishlash',
  "Ofis dasturlarida professional ko'nikmalar",
  "Internet va onlayn xizmatlardan to'g'ri foydalanish",
  'Vaqtni tejash va samaradorlikni oshirish',
  "Ish, o'qish va kundalik hayotda qulaylik",
];

export default function BenefitsSection() {
  return (
    <section id="benefits" className="py-8 sm:py-12 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="dark-glass-card rounded-3xl p-6 sm:p-10 lg:p-12 relative overflow-hidden">
          <div className="absolute -left-20 top-1/2 -translate-y-1/2 w-80 h-80 bg-[#a3e635]/15 blur-[90px] rounded-full pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center relative z-10">
            {/* Left: Glowing Laptop with Office Icons */}
            <div className="lg:col-span-4 flex justify-center">
              <img
                src="/hero-laptop.jpg"
                alt="Kompyuter savodxonligi sizga nima beradi?"
                className="w-full max-w-xs sm:max-w-sm rounded-2xl object-cover shadow-[0_15px_45px_-10px_rgba(163,230,53,0.25)] border border-lime-500/20"
              />
            </div>

            {/* Middle: Title */}
            <div className="lg:col-span-4 text-center lg:text-left">
              <h2 className="text-2xl xs:text-3xl sm:text-4xl font-black text-white leading-tight tracking-tight">
                Kompyuter savodxonligi <br className="hidden lg:block" />
                sizga <span className="text-[#a3e635]">nima beradi?</span>
              </h2>
            </div>

            {/* Right: 5 Checkmarks */}
            <div className="lg:col-span-4 space-y-3">
              {benefits.map((item, idx) => (
                <div
                  key={idx}
                  className="flex items-center gap-3 text-xs sm:text-sm font-medium text-slate-100"
                >
                  <div className="w-6 h-6 rounded-full bg-[#a3e635] text-[#050a07] flex items-center justify-center shrink-0 shadow-[0_0_12px_rgba(163,230,53,0.4)]">
                    <CheckCircle2 className="w-3.5 h-3.5 stroke-[2.7]" />
                  </div>
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
