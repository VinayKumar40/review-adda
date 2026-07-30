import React, { useState } from 'react';
import { Star, ChevronRight, BookOpen } from 'lucide-react';

export default function BookCard({ book, onInspect }) {
  const [imageLoaded, setImageLoaded] = useState(false);
  const [imageError, setImageError] = useState(false);

  const coverUrl = book.highResCover || book.coverImage || book.thumbnail || book.cover;
  const authorName = book.authorName || (Array.isArray(book.authors) ? book.authors.join(', ') : book.author) || 'Unknown Author';
  const displayGenre = book.genre || (Array.isArray(book.categories) ? book.categories[0] : 'Others');
  
  return (
    <div className="group bg-slate-900 rounded-2xl border border-slate-800 overflow-hidden hover:border-slate-700 transition-all duration-300 hover:shadow-2xl hover:shadow-amber-500/5 flex flex-col h-full">
      <div className="relative aspect-[3/4] overflow-hidden bg-slate-950 flex items-center justify-center">
        {!imageLoaded && !imageError && (
          <div className="absolute inset-0 bg-slate-800 animate-pulse flex items-center justify-center">
             <BookOpen className="w-8 h-8 text-slate-700" />
          </div>
        )}
        
        {coverUrl && !imageError ? (
          <img
            src={coverUrl}
            alt={book.title}
            loading="lazy"
            onLoad={() => setImageLoaded(true)}
            onError={() => { setImageError(true); setImageLoaded(true); }}
            className={`w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 ${imageLoaded ? 'opacity-90 group-hover:opacity-100' : 'opacity-0'}`}
          />
        ) : (
          <div className="absolute inset-0 bg-slate-800 flex flex-col items-center justify-center p-4 text-center">
            <BookOpen className="w-10 h-10 text-slate-600 mb-2" />
            <span className="text-xs font-bold text-slate-500 line-clamp-2">{book.title}</span>
          </div>
        )}
        
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent pointer-events-none" />

        {/* Price Badge in INR */}
        {book.price && (
          <div className="absolute top-3 left-3 px-2.5 py-1 rounded-lg bg-amber-500/90 text-slate-950 text-xs font-extrabold shadow-lg z-10">
            ₹{book.price} INR
          </div>
        )}
      </div>

      {/* Card Info Details */}
      <div className="p-4 flex-1 flex flex-col justify-between space-y-4">
        <div>
          <div className="flex justify-between items-start gap-2">
            <span className="text-xs font-bold text-amber-400 uppercase tracking-wider line-clamp-1">{displayGenre}</span>
            <div className="flex items-center gap-1 text-xs text-amber-300 font-bold shrink-0">
              <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
              <span>{book.averageRating || book.rating || 4.5}</span>
            </div>
          </div>

          <h3 className="text-base font-bold text-white mt-2 group-hover:text-amber-300 transition line-clamp-2">
            {book.title}
          </h3>
          <p className="text-xs text-slate-400 font-medium mt-1 line-clamp-1">By {authorName}</p>
        </div>

        <div className="pt-3 border-t border-slate-800">
          <button
            onClick={() => onInspect(book)}
            className="w-full px-3.5 py-2 rounded-lg bg-slate-800 hover:bg-amber-500 hover:text-slate-950 text-xs font-bold text-slate-200 transition flex items-center justify-center gap-1.5 cursor-pointer"
          >
            Inspect Book <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
