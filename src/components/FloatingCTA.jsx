import React from 'react';
import { Send } from 'lucide-react';

export default function FloatingCTA() {
  return (
    <a
      href="https://t.me/temuurbek_21"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Telegram orqali yozish"
      className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 lime-btn w-13 h-13 sm:w-auto sm:px-5 sm:py-3.5 rounded-full font-extrabold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-[0_10px_30px_rgba(163,230,53,0.45)] mb-[env(safe-area-inset-bottom,0px)]"
    >
      <Send className="w-5 h-5" />
      <span className="hidden sm:inline">Kursga yozilish</span>
    </a>
  );
}
