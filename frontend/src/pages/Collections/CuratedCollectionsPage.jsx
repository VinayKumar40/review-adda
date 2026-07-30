import React, { useState, useEffect } from 'react';
import { Target, Loader2 } from 'lucide-react';
import GenreCarousel from '../../components/cards/GenreCarousel';
import { getGenreSectionsApi, getCuratedCollectionsApi } from '../../services/bookService';

export default function CuratedCollectionsPage({ fallbackBooks, onInspectBook }) {
  const [genreSections, setGenreSections] = useState({});
  const [collections, setCollections] = useState({});
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;

    async function loadData() {
      setIsLoading(true);
      const [sec, col] = await Promise.all([
        getGenreSectionsApi(),
        getCuratedCollectionsApi()
      ]);

      if (isMounted) {
        if (Object.keys(sec).length > 0) setGenreSections(sec);
        if (Object.keys(col).length > 0) setCollections(col);
        setIsLoading(false);
      }
    }

    loadData();
    return () => { isMounted = false; };
  }, []);

  return (
    <div className="space-y-10">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-8 md:p-10 shadow-2xl text-center">
        <div className="w-16 h-16 bg-amber-500/20 text-amber-400 rounded-2xl flex items-center justify-center mx-auto mb-6">
          <Target className="w-8 h-8" />
        </div>
        <h2 className="text-3xl md:text-4xl font-black text-white tracking-tight">
          Curated Book Collections
        </h2>
        <p className="text-slate-400 mt-4 max-w-2xl mx-auto text-base">
          Explore our hand-picked collections based on genres, themes, and popular categories. 
          Discover your next favorite book instantly.
        </p>
      </div>

      {isLoading ? (
        <div className="flex flex-col items-center justify-center py-20 space-y-4">
          <Loader2 className="w-10 h-10 text-amber-400 animate-spin" />
          <p className="text-slate-400 font-medium text-sm">Organizing Collections...</p>
        </div>
      ) : (
        <div className="space-y-10">
          
          {collections.indianAuthors && collections.indianAuthors.length > 0 && (
            <GenreCarousel title="🇮🇳 Indian Literature" books={collections.indianAuthors} onInspectBook={onInspectBook} />
          )}

          {collections.defenceMilitaryCollection && collections.defenceMilitaryCollection.length > 0 && (
            <GenreCarousel title="🎖 Defence & Military" books={collections.defenceMilitaryCollection} onInspectBook={onInspectBook} />
          )}

          {collections.trending && collections.trending.length > 0 && (
            <GenreCarousel title="🔥 Trending Books" books={collections.trending} onInspectBook={onInspectBook} />
          )}
          
          {collections.highestRated && collections.highestRated.length > 0 && (
            <GenreCarousel title="⭐ Highest Rated Books" books={collections.highestRated} onInspectBook={onInspectBook} />
          )}

          {collections.chetanBhagatCollection && collections.chetanBhagatCollection.length > 0 && (
            <GenreCarousel title="✒️ Chetan Bhagat Collection" books={collections.chetanBhagatCollection} onInspectBook={onInspectBook} />
          )}

          {/* Render all other genres dynamically */}
          {Object.keys(genreSections).length > 0 ? (
            Object.entries(genreSections).map(([genreTitle, sectionBooks]) => (
              <GenreCarousel key={genreTitle} title={genreTitle} books={sectionBooks} onInspectBook={onInspectBook} />
            ))
          ) : (
            <div className="space-y-8">
              <GenreCarousel title="📚 Fiction" books={fallbackBooks} onInspectBook={onInspectBook} />
              <GenreCarousel title="📈 Self-Improvement & Mindset" books={fallbackBooks.filter(b => b.genre === 'Self-Improvement')} onInspectBook={onInspectBook} />
            </div>
          )}
        </div>
      )}
    </div>
  );
}
