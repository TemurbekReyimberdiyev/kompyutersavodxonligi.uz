import React from 'react';
import { GraduationCap, Briefcase, BarChart3, Users } from 'lucide-react';

const audienceItems = [
  {
    title: 'Talabalar uchun',
    desc: "Ta'limda samarali foydalanish",
    image: '/audience-student.jpg',
    icon: GraduationCap,
  },
  {
    title: "O'qituvchilar uchun",
    desc: 'Dars jarayonini raqamlashtirish',
    image: '/audience-teacher.jpg',
    icon: Briefcase,
  },
  {
    title: 'Ishchilar uchun',
    desc: 'Ishda unumdorlikni oshirish',
    image: '/audience-worker.jpg',
    icon: BarChart3,
  },
  {
    title: 'Kundalik hayotda foydalanmoqchilar uchun',
    desc: "Onlayn xizmatlar, to'lovlar va boshqa qulayliklar",
    image: '/audience-user.jpg',
    icon: Users,
  },
];

export default function AudienceSection() {
  return (
    <section id="audience" className="py-10 sm:py-14 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
          {/* Left Title + Subtitle */}
          <div className="lg:col-span-3 text-center lg:text-left space-y-3">
            <h2 className="text-2xl xs:text-3xl sm:text-4xl font-black text-white leading-tight tracking-tight">
              Kimlar uchun <br className="hidden lg:block" />
              <span className="text-[#a3e635]">foydali?</span>
            </h2>
            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed max-w-xs mx-auto lg:mx-0">
              Ushbu kurs kompyuter bilan ishlashni noldan o&apos;rganmoqchi bo&apos;lgan barchaga mos keladi.
            </p>
          </div>

          {/* Right 4 Portrait Cards */}
          <div className="lg:col-span-9 grid grid-cols-2 md:grid-cols-4 gap-3.5 sm:gap-5">
            {audienceItems.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={idx}
                  className="dark-glass-card rounded-2xl overflow-hidden flex flex-col items-center pb-5 px-2.5 group hover:-translate-y-1"
                >
                  {/* Portrait Image */}
                  <div className="w-[calc(100%+1.25rem)] -mx-2.5 aspect-[4/3] sm:aspect-square overflow-hidden relative bg-[#07120a]">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                      loading="lazy"
                    />
                    <div className="absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-[#08120b] to-transparent" />
                  </div>

                  {/* Overlapping Circular Neon Badge */}
                  <div className="-mt-6 relative z-10 w-10 h-10 rounded-full bg-[#0a1a0f] border-2 border-[#a3e635]/70 shadow-[0_0_20px_rgba(163,230,53,0.35)] flex items-center justify-center text-[#a3e635]">
                    <Icon className="w-4.5 h-4.5" />
                  </div>

                  {/* Title & Subtitle */}
                  <h3 className="mt-3 text-center text-xs sm:text-sm font-extrabold text-white leading-snug">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-center text-[10px] sm:text-[11px] text-slate-400 leading-snug">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
