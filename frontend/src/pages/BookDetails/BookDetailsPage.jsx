import React, { useState } from 'react';
import { ArrowLeft, ShieldCheck, Star, Plus, ExternalLink, BookOpen } from 'lucide-react';
import ReviewCard from '../../components/cards/ReviewCard';

export default function BookDetailsPage({ book, reviews, onBack, onWriteReview, onVoteHelpful }) {
  const [imageLoaded, setImageLoaded] = useState(false);
  const [imageError, setImageError] = useState(false);

  if (!book) return null;

  const bookReviews = reviews.filter(r => r.bookId === book.id || r.bookId === book._id || r.bookTitle === book.title);
  const coverUrl = book.highResCover || book.coverImage || book.cover || book.thumbnail;
  const authorStr = book.authorName || (Array.isArray(book.authors) ? book.authors.join(', ') : book.author) || 'Unknown Author';
  const categoriesStr = Array.isArray(book.categories) ? book.categories.join(', ') : book.genre;

  return (
    <div className="space-y-8">
      
      {/* Back Button */}
      <button
        onClick={onBack}
        className="flex items-center gap-2 text-xs font-bold text-slate-400 hover:text-amber-400 transition cursor-pointer"
      >
        <ArrowLeft className="w-4 h-4" /> Back to Discover Catalog
      </button>

      {/* Book Inspector Hero Box */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 md:p-8 flex flex-col md:flex-row gap-8 items-start">
        
        {/* Cover Image & Badges */}
        <div className="relative w-full md:w-64 aspect-[3/4] shrink-0 rounded-xl overflow-hidden bg-slate-950 shadow-2xl border border-slate-800 flex items-center justify-center">
          {!imageLoaded && !imageError && (
            <div className="absolute inset-0 bg-slate-800 animate-pulse flex items-center justify-center">
              <BookOpen className="w-10 h-10 text-slate-700" />
            </div>
          )}

          {coverUrl && !imageError ? (
            <img 
              src={coverUrl} 
              alt={book.title} 
              loading="lazy"
              onLoad={() => setImageLoaded(true)}
              onError={() => { setImageError(true); setImageLoaded(true); }}
              className={`w-full h-full object-cover transition-opacity duration-500 ${imageLoaded ? 'opacity-100' : 'opacity-0'}`} 
            />
          ) : (
            <div className="absolute inset-0 bg-slate-800 flex flex-col items-center justify-center p-4 text-center">
              <BookOpen className="w-12 h-12 text-slate-600 mb-2" />
              <span className="text-sm font-bold text-slate-500 line-clamp-3">{book.title}</span>
            </div>
          )}
          
          <div className="absolute top-3 left-3 px-3 py-1 bg-amber-500 text-slate-950 font-black text-sm rounded-lg shadow-lg z-10">
            ₹{book.price || 499} INR
          </div>
        </div>

        {/* Info & Specs */}
        <div className="flex-1 space-y-4">
          <div>
            <span className="text-xs font-bold text-amber-400 uppercase tracking-widest">{categoriesStr}</span>
            <h1 className="text-3xl md:text-4xl font-black text-white mt-1 leading-tight">{book.title}</h1>
            {book.subtitle && <h2 className="text-sm font-medium text-slate-300 mt-1">{book.subtitle}</h2>}
            <p className="text-sm text-slate-400 font-medium mt-1">Written by {authorStr} • Published in {book.publicationYear || book.publishedDate || '2020'}</p>
          </div>

          {/* Rating Summary */}
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1">
              <Star className="w-5 h-5 fill-amber-400 text-amber-400" />
              <span className="text-lg font-bold text-white">{book.averageRating || book.rating || 4.5}</span>
            </div>
            <span className="text-xs text-slate-400">Based on {book.ratingsCount || book.reviewsCount || 120} community & Google ratings</span>
          </div>

          <p className="text-sm text-slate-200 leading-relaxed max-w-2xl">{book.description}</p>

          {/* Specifications Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 p-4 rounded-xl bg-slate-950 border border-slate-800 text-xs">
            <div>
              <span className="text-slate-500 block">Publisher:</span>
              <strong className="text-slate-200 truncate block">{book.publisher || 'Mainstream Press'}</strong>
            </div>
            <div>
              <span className="text-slate-500 block">Pages:</span>
              <strong className="text-slate-200">{book.pageCount || book.pages || 320} Pages</strong>
            </div>
            <div>
              <span className="text-slate-500 block">Language:</span>
              <strong className="text-slate-200 uppercase">{book.language || 'en'}</strong>
            </div>
            <div>
              <span className="text-slate-500 block">ISBN:</span>
              <strong className="text-slate-200 font-mono">{book.isbn13 || book.isbn10 || book.isbn || '978-0000000000'}</strong>
            </div>
          </div>

          {/* Action Links & Triggers */}
          <div className="pt-4 flex flex-wrap items-center gap-3">
            <button
              onClick={onWriteReview}
              className="px-6 py-3 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs rounded-xl shadow-lg shadow-amber-500/20 transition flex items-center gap-2 cursor-pointer"
            >
              <Plus className="w-4 h-4" /> Write Verified Review
            </button>

            {book.previewLink && (
              <a
                href={book.previewLink}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-3 bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-xs rounded-xl border border-slate-700 transition flex items-center gap-1.5"
              >
                <BookOpen className="w-4 h-4 text-amber-400" /> Preview Google Books <ExternalLink className="w-3 h-3 text-slate-400" />
              </a>
            )}

            {book.buyLink && (
              <a
                href={book.buyLink}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-3 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs rounded-xl transition flex items-center gap-1.5"
              >
                Purchase Link <ExternalLink className="w-3 h-3" />
              </a>
            )}
          </div>

        </div>

      </div>

      {/* Community Reviews Section */}
      <div className="space-y-4">
        <div className="flex justify-between items-center">
          <h3 className="text-xl font-bold text-white flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-amber-400" /> Community Reviews & Trust Breakdowns
          </h3>
          <span className="text-xs text-slate-400 font-mono">{bookReviews.length} Verified Reviews</span>
        </div>

        {bookReviews.length === 0 ? (
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-8 text-center space-y-3">
            <p className="text-slate-400 text-xs">No community reviews published for this edition yet. Be the first verified reader to post!</p>
            <button
              onClick={onWriteReview}
              className="px-4 py-2 bg-amber-500 text-slate-950 font-bold text-xs rounded-xl cursor-pointer"
            >
              Write First Review
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            {bookReviews.map(r => (
              <ReviewCard key={r.id} review={r} onVoteHelpful={onVoteHelpful} />
            ))}
          </div>
        )}
      </div>

    </div>
  );
}
