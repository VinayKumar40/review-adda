import React, { useState, useEffect, useMemo } from 'react';
import { Search, Sparkles } from 'lucide-react';
import BookCard from '../../components/cards/BookCard';
import { searchBooksApi } from '../../services/bookService';

export default function DiscoverBooksPage({ fallbackBooks, onInspectBook }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedGenre, setSelectedGenre] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [isSearching, setIsSearching] = useState(false);

  const suggestions = [
    'Horror', 'Drama', 'Romance', 'Military', 'Sci-Fi', 'Motivational', 'Mystery', 'History', 'Autobiography'
  ];

  // Group books by genre for display sections
  const genreGroups = useMemo(() => {
    const groups = {};
    const source = searchResults.length > 0 ? searchResults : fallbackBooks;
    source.forEach((book) => {
      const genreKey = book.genre || 'Other';
      if (!groups[genreKey]) groups[genreKey] = [];
      groups[genreKey].push(book);
    });
    return groups;
  }, [searchResults, fallbackBooks]);

  // Handle Search Input Change
  useEffect(() => {
    if (!searchQuery.trim() && !selectedGenre) {
      setSearchResults([]);
      setIsSearching(false);
      return;
    }

    setIsSearching(true);
    const timer = setTimeout(async () => {
      const queryToUse = searchQuery.trim() ? searchQuery : selectedGenre;
      const results = await searchBooksApi(queryToUse, '');
      setSearchResults(results);
      setIsSearching(false);
    }, 400);

    return () => clearTimeout(timer);
  }, [searchQuery, selectedGenre]);

  const handleSuggestionClick = (suggestion) => {
    setSearchQuery('');
    setSelectedGenre(suggestion);
  };

  const displaySearchResults = searchResults.length > 0
    ? searchResults
    : fallbackBooks.filter((book) => {
        const query = searchQuery || selectedGenre;
        if (!query) return false;
        const terms = query.toLowerCase().split(' ').filter(Boolean);
        const targetText = `${book.title} ${book.authorName || book.author || ''} ${book.genre || ''} ${(book.tags || []).join(' ')} ${book.description || ''}`.toLowerCase();
        return terms.every((t) => targetText.includes(t));
      });

  return (
    <div className="space-y-8">
      {/* Search Header */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 md:p-10 shadow-2xl">
        <h2 className="text-2xl md:text-3xl font-black text-white mb-6 text-center">
          Discover Books
        </h2>
        <div className="relative max-w-2xl mx-auto">
          <Search className="absolute left-4 top-4 w-5 h-5 text-slate-400" />
          <input
            type="text"
            placeholder="Search by book name, author, or keyword..."
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              setSelectedGenre(''); // Clear suggestion if user types
            }}
            className="w-full pl-12 pr-4 py-3.5 bg-slate-950/80 border border-slate-700 rounded-xl text-slate-100 placeholder-slate-400 focus:outline-none focus:border-amber-500 shadow-inner text-base"
          />
        </div>
        <div className="max-w-3xl mx-auto mt-6 flex flex-wrap justify-center gap-2">
          {suggestions.map((suggestion) => (
            <button
              key={suggestion}
              onClick={() => handleSuggestionClick(suggestion)}
              className={`px-4 py-2 rounded-xl text-sm font-bold transition ${selectedGenre === suggestion && !searchQuery
                  ? 'bg-amber-500 text-slate-950 shadow-md'
                  : 'bg-slate-800 text-slate-300 border border-slate-700 hover:bg-slate-700 hover:text-white'
                }`}
            >
              {suggestion}
            </button>
          ))}
        </div>
      </div>

      {/* Results Section */}
      {(searchQuery.trim().length > 0 || selectedGenre) && (
        <div className="space-y-6">
          <div className="flex justify-between items-center">
            <h2 className="text-2xl font-extrabold text-white flex items-center gap-2">
              <Search className="w-6 h-6 text-amber-400" /> Results for "{searchQuery || selectedGenre}"
            </h2>
          </div>
          {isSearching ? (
            <div className="text-center py-16 bg-slate-900 border border-slate-800 rounded-2xl">
              <Sparkles className="w-8 h-8 text-amber-400 mx-auto animate-spin" />
              <p className="text-slate-300 text-sm mt-4 font-medium">Searching Library...</p>
            </div>
          ) : displaySearchResults.length === 0 ? (
            <div className="text-center py-16 bg-slate-900 border border-slate-800 rounded-2xl p-6">
              <p className="text-slate-400 text-base">No books found matching your search.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {displaySearchResults.map((book, idx) => (
                <BookCard key={book._id || book.id || idx} book={book} onInspect={onInspectBook} />
              ))}
            </div>
          )}
        </div>
      )}

      {/* Genre Sections */}
      {Object.entries(genreGroups).map(([genre, books]) => (
        <section key={genre} className="space-y-4">
          <h3 className="text-xl font-semibold text-amber-400">{genre}</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {books.map((book) => (
              <BookCard key={book.id} book={book} onInspect={onInspectBook} />
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
