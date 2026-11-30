import React, { useState } from 'react';
import { Award, QrCode, ShieldCheck, CheckCircle2, Download, Maximize2, X } from 'lucide-react';

export default function CertificateSection() {
  const [isZoomed, setIsZoomed] = useState(false);

  return (
    <section id="certificate" className="py-12 sm:py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-left">
      <div className="text-center space-y-2.5 mb-8 sm:mb-10">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#a3e635]/10 border border-[#a3e635]/35 text-[#a3e635] text-xs font-bold">
          <Award className="w-3.5 h-3.5" />
          <span>Rasmiy Tasdiqlangan Hujjat</span>
        </div>
        <h2 className="text-2xl xs:text-3xl sm:text-4xl font-black text-white tracking-tight">
          Kurs Yakunida <span className="text-[#a3e635]">Rasmiy Sertifikat</span>
        </h2>
        <p className="text-xs sm:text-sm text-slate-400 max-w-xl mx-auto leading-relaxed">
          24 ta amaliy darsni yakunlagan har bir o&apos;quvchiga unikal QR-kodli va muhrlangan rasmiy sertifikat beriladi.
        </p>
      </div>

      <div className="dark-glass-card rounded-3xl p-4 sm:p-8 lg:p-10 space-y-6 sm:space-y-8">
        <div className="relative group cursor-pointer" onClick={() => setIsZoomed(true)}>
          <div className="rounded-2xl overflow-hidden border border-lime-500/30 shadow-2xl bg-[#050a07]">
            <img
              src="/certificate.png"
              alt="Kompyuter Savodxonligi Rasmiy Sertifikati"
              className="w-full h-auto object-cover transition-transform duration-300 group-hover:scale-[1.01]"
              loading="lazy"
            />
          </div>
          <div className="absolute bottom-3 right-3 sm:bottom-4 sm:right-4 bg-[#050a07]/85 backdrop-blur-md text-[#a3e635] border border-lime-500/30 text-[11px] sm:text-xs font-semibold px-3 py-1.5 rounded-xl flex items-center gap-1.5">
            <Maximize2 className="w-3.5 h-3.5" />
            <span>Kattalashtirib ko&apos;rish</span>
          </div>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 pt-1">
          <div className="p-4 rounded-2xl bg-[#07130b] border border-lime-500/15">
            <div className="w-8 h-8 rounded-xl bg-[#a3e635]/15 text-[#a3e635] flex items-center justify-center mb-2.5">
              <QrCode className="w-4 h-4" />
            </div>
            <h4 className="text-xs sm:text-sm font-extrabold text-white mb-1">QR-kodli Tekshiruv</h4>
            <p className="text-[11px] text-slate-400 leading-relaxed">
              kompyutersavodxonligi.uz orqali haqiqiyligi tekshiriladi.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-[#07130b] border border-lime-500/15">
            <div className="w-8 h-8 rounded-xl bg-[#a3e635]/15 text-[#a3e635] flex items-center justify-center mb-2.5">
              <ShieldCheck className="w-4 h-4" />
            </div>
            <h4 className="text-xs sm:text-sm font-extrabold text-white mb-1">Rasmiy Muhr &amp; Imzo</h4>
            <p className="text-[11px] text-slate-400 leading-relaxed">
              Muallif Reyimberdiyev Temurbek tomonidan tasdiqlanadi.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-[#07130b] border border-lime-500/15">
            <div className="w-8 h-8 rounded-xl bg-[#a3e635]/15 text-[#a3e635] flex items-center justify-center mb-2.5">
              <CheckCircle2 className="w-4 h-4" />
            </div>
            <h4 className="text-xs sm:text-sm font-extrabold text-white mb-1">5 ta Yo&apos;nalish</h4>
            <p className="text-[11px] text-slate-400 leading-relaxed">
              Windows, Word, Excel, PowerPoint va amaliy ko&apos;nikmalar.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-[#07130b] border border-lime-500/15">
            <div className="w-8 h-8 rounded-xl bg-[#a3e635]/15 text-[#a3e635] flex items-center justify-center mb-2.5">
              <Download className="w-4 h-4" />
            </div>
            <h4 className="text-xs sm:text-sm font-extrabold text-white mb-1">Chop Etishga Tayyor</h4>
            <p className="text-[11px] text-slate-400 leading-relaxed">
              Rezyumega qo&apos;shish uchun yuqori sifatli PDF formatda.
            </p>
          </div>
        </div>
      </div>

      {isZoomed && (
        <div
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 cursor-zoom-out"
          onClick={() => setIsZoomed(false)}
        >
          <div className="relative max-w-4xl w-full" onClick={(e) => e.stopPropagation()}>
            <button
              onClick={() => setIsZoomed(false)}
              className="absolute -top-11 right-0 text-white bg-[#0a180e] border border-lime-500/30 hover:border-[#a3e635] px-3 py-1.5 rounded-full cursor-pointer flex items-center gap-1.5 text-xs font-semibold"
            >
              <span>Yopish</span>
              <X className="w-4 h-4" />
            </button>
            <img
              src="/certificate.png"
              alt="Rasmiy Sertifikat to'liq o'lchamda"
              className="w-full h-auto max-h-[85vh] object-contain rounded-2xl shadow-2xl border border-lime-500/30 mx-auto"
            />
          </div>
        </div>
      )}
    </section>
  );
}
