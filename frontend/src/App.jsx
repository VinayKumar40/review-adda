import React, { useState, useEffect } from 'react';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';

// Pages
import HomePage from './pages/Home/HomePage';
import DiscoverBooksPage from './pages/Discover/DiscoverBooksPage';
import CuratedCollectionsPage from './pages/Collections/CuratedCollectionsPage';
import AIAssistantPage from './pages/AIAssistant/AIAssistantPage';
import ProfilePage from './pages/Profile/ProfilePage';
import AdminPage from './pages/Admin/AdminPage';
import BookDetailsPage from './pages/BookDetails/BookDetailsPage';

// Modals
import ReviewModal from './components/forms/ReviewModal';

// Mock Data
import { INITIAL_BOOKS, INITIAL_REVIEWS, USER_PROFILE } from './constants/mockData';
import { getCuratedCollectionsApi } from './services/bookService';

export default function App() {
  const [activeTab, setActiveTab] = useState('home'); // home, discover, collections, ai-assistant, profile, admin, detail
  const [selectedBook, setSelectedBook] = useState(INITIAL_BOOKS[0]);
  const [books, setBooks] = useState(INITIAL_BOOKS);
  const [reviews, setReviews] = useState(INITIAL_REVIEWS);
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [collections, setCollections] = useState({});

  // Write Review Modal State
  const [isWritingReview, setIsWritingReview] = useState(false);

  useEffect(() => {
    async function load() {
      const col = await getCuratedCollectionsApi();
      if (col && Object.keys(col).length > 0) {
        setCollections(col);
      }
    }
    load();
  }, []);

  // Handlers
  const handleInspectBook = (book) => {
    setSelectedBook(book);
    setActiveTab('detail');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleVoteHelpful = (reviewId) => {
    setReviews(reviews.map(r => r.id === reviewId ? { ...r, helpfulVotes: r.helpfulVotes + 1 } : r));
  };

  const handleSubmitReview = (newReviewData) => {
    const newRev = {
      id: `r-${Date.now()}`,
      bookId: selectedBook.id,
      bookTitle: selectedBook.title,
      authorName: USER_PROFILE.name,
      authorAvatar: USER_PROFILE.avatar,
      authorLevel: USER_PROFILE.title,
      trustScore: newReviewData.simulatedTrustScore,
      rating: newReviewData.rating,
      date: 'Just now',
      pros: newReviewData.pros || 'Insightful perspective',
      cons: newReviewData.cons || 'Pacing varies',
      content: newReviewData.content,
      spoiler: false,
      helpfulVotes: 1,
      verifiedReader: newReviewData.verified,
      breakdown: { originality: 95, depth: 93, reputation: 96, verification: 100 }
    };

    setReviews([newRev, ...reviews]);
  };

  return (
    <div className={`min-h-screen ${isDarkMode ? 'bg-slate-950 text-slate-100' : 'bg-slate-50 text-slate-900'} font-sans antialiased transition-colors duration-200 flex flex-col justify-between`}>

      <div>
        {/* Navigation Bar */}
        <Navbar
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          isDarkMode={isDarkMode}
          setIsDarkMode={setIsDarkMode}
          userProfile={USER_PROFILE}
        />

        {/* Main Content Area */}
        <main className="max-w-7xl mx-auto px-4 lg:px-8 py-6">

          {/* TAB 1: HOME */}
          {activeTab === 'home' && (
            <HomePage
              collections={collections}
              fallbackBooks={books}
              onInspectBook={handleInspectBook}
            />
          )}

          {/* TAB 2: DISCOVER BOOKS */}
          {activeTab === 'discover' && (
            <DiscoverBooksPage
              fallbackBooks={books}
              onInspectBook={handleInspectBook}
            />
          )}

          {/* TAB 3: CURATED COLLECTIONS */}
          {activeTab === 'collections' && (
            <CuratedCollectionsPage
              fallbackBooks={books}
              onInspectBook={handleInspectBook}
            />
          )}

          {/* TAB 4: AI ASSISTANT */}
          {activeTab === 'ai-assistant' && (
            <AIAssistantPage />
          )}

          {/* TAB 5: USER PROFILE */}
          {activeTab === 'profile' && (
            <ProfilePage
              userProfile={USER_PROFILE}
              reviews={reviews}
              onVoteHelpful={handleVoteHelpful}
            />
          )}

          {/* TAB 6: ADMIN */}
          {activeTab === 'admin' && (
            <AdminPage />
          )}

          {/* TAB 7: BOOK DETAILS INSPECTOR */}
          {activeTab === 'detail' && (
            <BookDetailsPage
              book={selectedBook}
              reviews={reviews}
              onBack={() => setActiveTab('home')}
              onWriteReview={() => setIsWritingReview(true)}
              onVoteHelpful={handleVoteHelpful}
            />
          )}

        </main>
      </div>

      {/* Footer */}
      <Footer isDarkMode={isDarkMode} />

      {/* Review Submission Modal */}
      <ReviewModal
        book={selectedBook}
        isOpen={isWritingReview}
        onClose={() => setIsWritingReview(false)}
        onSubmitReview={handleSubmitReview}
      />

    </div>
  );
}
