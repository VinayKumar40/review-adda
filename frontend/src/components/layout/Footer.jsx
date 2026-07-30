import React from 'react';
import { ShieldCheck, Heart } from 'lucide-react';

export default function Footer({ isDarkMode }) {
  return (
    <footer className={`border-t py-8 px-4 lg:px-8 mt-12 transition-colors ${
      isDarkMode ? 'bg-slate-950 border-slate-900 text-slate-400' : 'bg-slate-100 border-slate-200 text-slate-600'
    }`}>
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
        <div className="flex items-center gap-2">
          <ShieldCheck className="w-4 h-4 text-amber-500" />
          <span className="font-bold">Libraria Ecosystem © 2026</span>
          <span className="text-slate-600">•</span>
          <span>Zero Fake Reviews & Personal Curator Guarantee</span>
        </div>

        <div className="flex items-center gap-6">
          <button className="hover:text-amber-400 transition">Trust Score Specs</button>
          <button className="hover:text-amber-400 transition">Curator API</button>
          <button className="hover:text-amber-400 transition">Community Guidelines</button>
          <span className="flex items-center gap-1 text-slate-500">
            Crafted with <Heart className="w-3 h-3 text-red-500 fill-red-500" /> for Book Lovers
          </span>
        </div>
      </div>
    </footer>
  );
}
