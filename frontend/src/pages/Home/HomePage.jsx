import React from 'react';
import { ShieldCheck, BookOpen } from 'lucide-react';
import GenreCarousel from '../../components/cards/GenreCarousel';

export default function HomePage({ collections, fallbackBooks, onInspectBook }) {
  return (
    <div className="space-y-8">
      {/* Hero Banner */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-slate-900 via-slate-800 to-amber-950/60 p-6 md:p-12 border border-slate-800 shadow-2xl flex flex-col items-center text-center">
        <div className="relative z-10 max-w-3xl space-y-6 flex flex-col items-center">
          <span className="px-4 py-1.5 rounded-full text-xs font-bold bg-amber-500/20 text-amber-300 border border-amber-500/30 flex items-center gap-2 w-fit mx-auto">
            <ShieldCheck className="w-4 h-4" /> Google Books API Integrated • Zero Fake Reviews
          </span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-white tracking-tight leading-tight">
            Welcome to <span className="text-amber-400">Review Adda</span>
          </h1>
          <p className="text-slate-300 text-base md:text-lg leading-relaxed max-w-2xl mx-auto">
            Discover millions of real books with verified reviews. The smartest way to find your next favorite book.
          </p>
        </div>

        {/* Decorative Graphic Element */}
        <div className="absolute opacity-5 pointer-events-none inset-0 flex items-center justify-center">
          <BookOpen className="w-[30rem] h-[30rem] text-amber-400" />
        </div>
      </div>

      {/* Featured Collections */}
      <div className="space-y-8 mt-12">
        {collections?.trending && collections.trending.length > 0 && (
          <GenreCarousel title="🔥 Trending Books" books={collections.trending} onInspectBook={onInspectBook} />
        )}
        {collections?.bestsellingBooks && collections.bestsellingBooks.length > 0 && (
          <GenreCarousel title="🏆 Bestselling Books" books={collections.bestsellingBooks} onInspectBook={onInspectBook} />
        )}
        {collections?.highestRated && collections.highestRated.length > 0 && (
          <GenreCarousel title="⭐ Highest Rated" books={collections.highestRated} onInspectBook={onInspectBook} />
        )}
      </div>
    </div>
  );
}
