import React from 'react';
import { Award, GraduationCap, Globe, Building2, ExternalLink, CheckCircle2, Send, Quote, Sparkles } from 'lucide-react';

export default function Mentor() {
  return (
    <section id="mentor" className="py-12 sm:py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-left">
      {/* Sarlavha */}
      <div className="text-center space-y-2.5 mb-8 sm:mb-10">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#a3e635]/10 border border-[#a3e635]/35 text-[#a3e635] text-xs font-bold">
          <Award className="w-3.5 h-3.5" />
          <span>Kurs Muallifi &amp; Bosh Mentor</span>
        </div>
        <h2 className="text-2xl xs:text-3xl sm:text-4xl font-black text-white tracking-tight">
          Biz haqimizda va <span className="text-[#a3e635]">Bosh Mentor</span>
        </h2>
      </div>

      {/* Asosiy Dark Glass Card */}
      <div className="dark-glass-card rounded-3xl overflow-hidden p-5 sm:p-8 lg:p-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Chap ustun: Real Rasm va Profil */}
          <div className="lg:col-span-4 flex flex-col items-center text-center space-y-4 border-b lg:border-b-0 lg:border-r border-lime-500/15 pb-6 lg:pb-0 lg:pr-8">
            <div className="relative group w-full max-w-[230px] sm:max-w-[250px] mx-auto">
              <div className="absolute -inset-1.5 bg-gradient-to-tr from-[#84cc16] via-[#a3e635] to-emerald-500 rounded-[28px] blur-md opacity-25 group-hover:opacity-50 transition duration-500 pointer-events-none" />

              <div className="relative rounded-[26px] p-1.5 bg-[#0b1810] border border-lime-500/35 shadow-2xl">
                <div className="relative rounded-[20px] overflow-hidden aspect-[3/4] bg-[#060d08]">
                  <img
                    src="/mentor.jpg"
                    alt="Reyimberdiyev Temurbek - IT Park Xorazm Mentori"
                    className="w-full h-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#050a07]/90 via-transparent to-transparent pointer-events-none" />

                  <div className="absolute top-2.5 left-2.5 bg-[#050a07]/85 backdrop-blur-md text-white text-[10px] font-bold px-2.5 py-1 rounded-lg border border-lime-500/30 flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-[#a3e635] animate-pulse" />
                    <span>Bosh Mentor</span>
                  </div>

                  <div className="absolute top-2.5 right-2.5 bg-[#a3e635] text-[#050a07] text-[10px] font-black px-2 py-1 rounded-lg flex items-center gap-1">
                    <Building2 className="w-3 h-3" />
                    <span>IT Park</span>
                  </div>

                  <div className="absolute bottom-2.5 inset-x-2.5 p-2 rounded-xl bg-[#050a07]/85 backdrop-blur-md border border-lime-500/25 text-white text-center">
                    <div className="flex items-center justify-center gap-1 text-[11px] font-extrabold text-white">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#a3e635] shrink-0" />
                      <span>Tasdiqlangan Mutaxassis</span>
                    </div>
                    <p className="text-[9px] text-[#a3e635]/90 font-medium mt-0.5">
                      Bakalavr &amp; Magistr • 5+ yil tajriba
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-1 space-y-1">
              <h3 className="text-lg sm:text-xl font-black text-white tracking-tight">
                Reyimberdiyev Temurbek
              </h3>
              <p className="text-xs font-semibold text-[#a3e635]">
                IT va Kompyuter Savodxonligi bo&apos;yicha amaliyotchi mentor
              </p>
              <div className="pt-1 flex items-center justify-center gap-1.5 text-xs text-slate-300">
                <Building2 className="w-3.5 h-3.5 text-[#a3e635] shrink-0" />
                <span>Hozirda:</span>
                <a
                  href="https://www.itcenterxorazm.uz/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-bold text-[#a3e635] hover:underline"
                >
                  <span>IT Park Xorazm</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>

            <a
              href="https://t.me/temuurbek_21"
              target="_blank"
              rel="noreferrer"
              className="lime-btn inline-flex items-center justify-center gap-2 text-xs px-5 py-3 rounded-xl font-extrabold w-full min-h-[44px]"
            >
              <Send className="w-3.5 h-3.5" />
              <span>Telegram orqali bog&apos;lanish</span>
            </a>
          </div>

          {/* O'ng ustun: Murojaat, Malaka va Statistikalar */}
          <div className="lg:col-span-8 space-y-5">
            <div className="relative bg-[#07130b] p-4 sm:p-5 rounded-2xl border border-lime-500/20">
              <Quote className="w-6 h-6 text-[#a3e635]/30 absolute top-3.5 right-3.5" />
              <p className="text-xs sm:text-sm text-slate-200 italic font-medium leading-relaxed pr-6">
                &ldquo;Mening asosiy maqsadim — har bir o&apos;quvchiga kompyuterni hech qanday qiyinchiliksiz, o&apos;zbek tilida sodda va 100% amaliyot asosida o&apos;rgatishdir.&rdquo;
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm">
              <div className="p-3.5 rounded-2xl bg-[#07130b] border border-lime-500/15 flex items-start gap-3">
                <div className="w-9 h-9 rounded-xl bg-[#a3e635]/15 text-[#a3e635] flex items-center justify-center shrink-0">
                  <GraduationCap className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="font-extrabold text-white text-xs sm:text-sm">Bakalavr va Magistr</h4>
                  <p className="text-[11px] text-slate-400 mt-0.5 leading-relaxed">
                    Axborot texnologiyalari yo&apos;nalishida oliy ma&apos;lumotli mutaxassis.
                  </p>
                </div>
              </div>

              <div className="p-3.5 rounded-2xl bg-[#07130b] border border-lime-500/15 flex items-start gap-3">
                <div className="w-9 h-9 rounded-xl bg-[#a3e635]/15 text-[#a3e635] flex items-center justify-center shrink-0">
                  <Globe className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="font-extrabold text-white text-xs sm:text-sm">Xalqaro Sertifikatlar</h4>
                  <p className="text-[11px] text-slate-400 mt-0.5 leading-relaxed">
                    IT va pedagogik mahorat bo&apos;yicha xalqaro sertifikatlar sohibi.
                  </p>
                </div>
              </div>

              <div className="p-3.5 rounded-2xl bg-[#07130b] border border-lime-500/15 flex items-start gap-3">
                <div className="w-9 h-9 rounded-xl bg-[#a3e635]/15 text-[#a3e635] flex items-center justify-center shrink-0">
                  <Building2 className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="font-extrabold text-white text-xs sm:text-sm">IT Park Xorazm</h4>
                  <p className="text-[11px] text-slate-400 mt-0.5 leading-relaxed">
                    <a
                      href="https://www.itcenterxorazm.uz/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-bold text-[#a3e635] hover:underline inline-flex items-center gap-0.5"
                    >
                      itcenterxorazm.uz <ExternalLink className="w-2.5 h-2.5 inline" />
                    </a>{' '}
                    filialida amaliyotchi mutaxassis.
                  </p>
                </div>
              </div>

              <div className="p-3.5 rounded-2xl bg-[#07130b] border border-lime-500/15 flex items-start gap-3">
                <div className="w-9 h-9 rounded-xl bg-[#a3e635]/15 text-[#a3e635] flex items-center justify-center shrink-0">
                  <Sparkles className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="font-extrabold text-white text-xs sm:text-sm">24 ta Dars Muallifi</h4>
                  <p className="text-[11px] text-slate-400 mt-0.5 leading-relaxed">
                    Noldan professional darajagacha tizimli amaliy dastur tuzuvchisi.
                  </p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2 sm:gap-3 pt-1">
              <div className="p-3 rounded-2xl bg-[#07130b] border border-lime-500/15 text-center">
                <div className="text-lg sm:text-2xl font-black text-[#a3e635]">5+ yil</div>
                <div className="text-[10px] sm:text-xs text-slate-400 mt-0.5 font-medium">Amaliy tajriba</div>
              </div>
              <div className="p-3 rounded-2xl bg-[#07130b] border border-lime-500/15 text-center">
                <div className="text-lg sm:text-2xl font-black text-[#a3e635]">1,000+</div>
                <div className="text-[10px] sm:text-xs text-slate-400 mt-0.5 font-medium">Shogirdlar</div>
              </div>
              <div className="p-3 rounded-2xl bg-[#07130b] border border-lime-500/15 text-center">
                <div className="text-lg sm:text-2xl font-black text-[#a3e635]">100%</div>
                <div className="text-[10px] sm:text-xs text-slate-400 mt-0.5 font-medium">Amaliy natija</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
