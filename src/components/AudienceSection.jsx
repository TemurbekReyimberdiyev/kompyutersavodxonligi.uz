import React from 'react';
import { GraduationCap, Monitor, Briefcase, Users } from 'lucide-react';

const audienceItems = [
  {
    title: 'Talabalar uchun',
    image: '/audience-student.jpg',
    icon: GraduationCap,
  },
  {
    title: "O'qituvchilar uchun",
    image: '/audience-teacher.jpg',
    icon: Monitor,
  },
  {
    title: 'Ishchi xodimlar uchun',
    image: '/audience-worker.jpg',
    icon: Briefcase,
  },
  {
    title: 'Kundalik foydalanuvchilar uchun',
    image: '/audience-user.jpg',
    icon: Users,
  },
];

export default function AudienceSection() {
  return (
    <section id="audience" className="py-10 sm:py-16 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
          {/* Left Title */}
          <div className="lg:col-span-3 text-center lg:text-left">
            <h2 className="text-2xl xs:text-3xl sm:text-4xl font-black text-white leading-tight tracking-tight">
              Kimlar uchun <br className="hidden lg:block" />
              <span className="text-[#a3e635]">foydali?</span>
            </h2>
          </div>

          {/* Right 4 Portrait Cards */}
          <div className="lg:col-span-9 grid grid-cols-2 md:grid-cols-4 gap-3.5 sm:gap-5">
            {audienceItems.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={idx}
                  className="dark-glass-card rounded-2xl overflow-hidden flex flex-col items-center pb-5 group hover:-translate-y-1"
                >
                  {/* Portrait Image */}
                  <div className="w-full aspect-[4/3] sm:aspect-square overflow-hidden relative bg-[#07120a]">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                      loading="lazy"
                    />
                    <div className="absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-[#08120b] to-transparent" />
                  </div>

                  {/* Overlapping Circular Neon Badge */}
                  <div className="-mt-6 relative z-10 w-11 h-11 rounded-full bg-[#0a1a0f] border-2 border-[#a3e635]/70 shadow-[0_0_20px_rgba(163,230,53,0.35)] flex items-center justify-center text-[#a3e635]">
                    <Icon className="w-5 h-5" />
                  </div>

                  {/* Label */}
                  <h3 className="mt-3 px-2 text-center text-xs sm:text-sm font-bold text-slate-100 leading-snug">
                    {item.title}
                  </h3>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
