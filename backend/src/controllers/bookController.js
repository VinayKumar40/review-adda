import Book from '../models/Book.js';
import Review from '../models/Review.js';
import {
  searchGoogleBooks,
  fetchGoogleBookById,
  upsertBooksToMongo,
  REAL_WORLD_FALLBACK_BOOKS
} from '../services/googleBooksService.js';

/**
 * Categorize a book into standardized display genre sections
 */
const categorizeBook = (book) => {
  const cats = (book.categories || []).map(c => c.toLowerCase()).join(' ');
  const title = (book.title || '').toLowerCase();
  const desc = (book.description || '').toLowerCase();
  const combined = `${cats} ${title} ${desc}`;

  const assigned = [];

  if (combined.includes('military') || combined.includes('war') || combined.includes('defence') || combined.includes('khukri') || combined.includes('fearless') || combined.includes('balidaan') || combined.includes('army') || combined.includes('gorkha') || combined.includes('ghazi') || combined.includes('bipin') || combined.includes('1971')) {
    assigned.push('⚔ Military & War', '🎖 Defence & Military');
  }
  if (combined.includes('romance') || combined.includes('love') || title.includes('girlfriend') || title.includes('2 states')) {
    assigned.push('💕 Romance');
  }
  if (combined.includes('mystery') || combined.includes('thriller') || title.includes('silent patient') || title.includes('whispers')) {
    assigned.push('🔍 Mystery & Thriller');
  }
  if (combined.includes('crime') || combined.includes('detective')) {
    assigned.push('🕵 Crime');
  }
  if (combined.includes('horror') || combined.includes('ghost') || combined.includes('grave') || combined.includes('night sister') || combined.includes('troop') || combined.includes('gothic')) {
    assigned.push('👻 Horror');
  }
  if (combined.includes('history') || combined.includes('gandhi') || combined.includes('india after')) {
    assigned.push('📜 History');
  }
  if (combined.includes('psychology') || combined.includes('behavioral') || title.includes('psychology of money')) {
    assigned.push('🧠 Psychology');
  }
  if (combined.includes('business') || combined.includes('economics') || combined.includes('entrepreneur')) {
    assigned.push('💼 Business');
  }
  if (combined.includes('finance') || combined.includes('money') || combined.includes('rich dad')) {
    assigned.push('💰 Finance');
  }
  if (combined.includes('self-help') || combined.includes('habits') || combined.includes('productivity') || combined.includes('monk') || combined.includes('rudest book') || combined.includes('motivational') || combined.includes('can\'t hurt me') || combined.includes('mindset') || combined.includes('obstacle') || combined.includes('power of now') || combined.includes('think again')) {
    assigned.push('📈 Self Help', '🔥 Motivational');
  }
  if (combined.includes('philosophy') || combined.includes('stoic') || combined.includes('ikigai') || combined.includes('alchemist')) {
    assigned.push('🧘 Philosophy');
  }
  if (combined.includes('science fiction') || combined.includes('sci-fi') || combined.includes('dune') || combined.includes('space')) {
    assigned.push('🚀 Science Fiction');
  }
  if (combined.includes('fantasy') || combined.includes('magic') || combined.includes('harry potter')) {
    assigned.push('🐉 Fantasy');
  }
  if (combined.includes('biography') || combined.includes('autobiography') || combined.includes('memoir') || title.includes('wings of fire') || title.includes('four stars')) {
    assigned.push('📖 Biography', '👤 Autobiography');
  }
  if (combined.includes('computers') || combined.includes('technology') || combined.includes('ai') || combined.includes('software')) {
    assigned.push('💻 Technology', '🤖 Artificial Intelligence');
  }
  if (combined.includes('fiction')) {
    assigned.push('📚 Fiction');
  }

  if (assigned.length === 0) {
    assigned.push('📦 Others');
  }

  return assigned;
};

/**
 * Controller: Search books with hybrid MongoDB + Google Books API integration
 */
export const searchBooks = async (req, res, next) => {
  try {
    const { q = '', genre = '', page = 1, limit = 24 } = req.query;
    const queryTerm = q.trim();

    let mongoQuery = {};
    if (queryTerm) {
      mongoQuery = {
        $or: [
          { title: { $regex: queryTerm, $options: 'i' } },
          { authorName: { $regex: queryTerm, $options: 'i' } },
          { isbn: { $regex: queryTerm, $options: 'i' } },
          { categories: { $regex: queryTerm, $options: 'i' } },
          { genre: { $regex: queryTerm, $options: 'i' } }
        ]
      };
    }
    if (genre && genre !== 'All') {
      mongoQuery.categories = { $regex: genre, $options: 'i' };
    }

    // 1. Search local MongoDB
    let dbBooks = [];
    try {
      dbBooks = await Book.find(mongoQuery).limit(Number(limit)).lean();
    } catch (e) {
      dbBooks = [];
    }

    // 2. Query Google Books API or fallback dataset
    let googleBooks = [];
    if (queryTerm.length >= 2) {
      googleBooks = await searchGoogleBooks(queryTerm, 16);
      if (googleBooks.length > 0) {
        upsertBooksToMongo(googleBooks).catch(err => console.error('Background caching error:', err.message));
      }
    } else if (dbBooks.length === 0) {
      // If DB is empty, seed REAL_WORLD_FALLBACK_BOOKS into MongoDB
      dbBooks = await upsertBooksToMongo(REAL_WORLD_FALLBACK_BOOKS);
    }

    // 3. Merge and deduplicate by ISBN / googleBooksId / title
    const seen = new Set();
    const merged = [];

    for (const b of [...dbBooks, ...googleBooks, ...REAL_WORLD_FALLBACK_BOOKS]) {
      const key = (b.googleBooksId || b.isbn || b.title).toLowerCase().trim();
      if (!seen.has(key)) {
        seen.add(key);
        merged.push(b);
      }
    }

    let finalResults = merged;
    if (queryTerm) {
      const terms = queryTerm.toLowerCase().split(' ').filter(Boolean);
      finalResults = merged.filter(b => {
        const text = `${b.title} ${b.authorName} ${b.isbn} ${b.genre} ${(b.categories || []).join(' ')} ${(b.tags || []).join(' ')} ${b.description}`.toLowerCase();
        return terms.every(t => text.includes(t));
      });
    }

    res.status(200).json({
      success: true,
      data: finalResults.slice(0, Number(limit)),
      meta: {
        total: finalResults.length,
        page: Number(page),
        limit: Number(limit),
        query: queryTerm
      }
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Controller: Get 35 Genre-based Sections (Carousels)
 */
export const getGenreSections = async (req, res, next) => {
  try {
    let allBooks = [];
    try {
      allBooks = await Book.find().limit(120).lean();
    } catch (e) {
      allBooks = [];
    }

    // Auto seed fallback books if database has fewer than 5 books
    if (allBooks.length < 5) {
      allBooks = await upsertBooksToMongo(REAL_WORLD_FALLBACK_BOOKS);
    }

    // Combine with static fallbacks to ensure rich section coverage
    const combinedAll = [...allBooks];
    for (const fb of REAL_WORLD_FALLBACK_BOOKS) {
      if (!combinedAll.some(b => b.googleBooksId === fb.googleBooksId || b.isbn === fb.isbn)) {
        combinedAll.push(fb);
      }
    }

    const genreSectionsMap = {
      '📚 Fiction': [],
      '💕 Romance': [],
      '🔍 Mystery & Thriller': [],
      '🕵 Crime': [],
      '👻 Horror': [],
      '⚔ Military & War': [],
      '📜 History': [],
      '🧠 Psychology': [],
      '💼 Business': [],
      '💰 Finance': [],
      '📈 Self Help': [],
      '🧘 Philosophy': [],
      '🔬 Science': [],
      '💻 Technology': [],
      '🤖 Artificial Intelligence': [],
      '🌍 Travel': [],
      '🏛 Politics': [],
      '🎖 Defence & Military': [],
      '🚀 Science Fiction': [],
      '🐉 Fantasy': [],
      '📖 Biography': [],
      '👤 Autobiography': [],
      '🙏 Religion & Spirituality': [],
      '👶 Children': [],
      '🎓 Education': [],
      '❤️ Health & Fitness': [],
      '🍳 Cooking': [],
      '🎨 Art & Photography': [],
      '🎼 Music': [],
      '🌱 Nature': [],
      '🌍 Geography': [],
      '🏏 Sports': [],
      '😂 Humor': [],
      '🏠 Lifestyle': [],
      '📦 Others': []
    };

    for (const b of combinedAll) {
      const assignedGenres = categorizeBook(b);
      for (const g of assignedGenres) {
        if (genreSectionsMap[g] && genreSectionsMap[g].length < 10) {
          genreSectionsMap[g].push(b);
        }
      }
    }

    res.status(200).json({
      success: true,
      data: genreSectionsMap
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Controller: Get Curated Featured Collections
 */
export const getCuratedCollections = async (req, res, next) => {
  try {
    let allBooks = [];
    try {
      allBooks = await Book.find().limit(120).lean();
    } catch (e) {
      allBooks = [];
    }

    if (allBooks.length < 5) {
      allBooks = await upsertBooksToMongo(REAL_WORLD_FALLBACK_BOOKS);
    }

    const combinedAll = [...allBooks];
    for (const fb of REAL_WORLD_FALLBACK_BOOKS) {
      if (!combinedAll.some(b => b.googleBooksId === fb.googleBooksId || b.isbn === fb.isbn)) {
        combinedAll.push(fb);
      }
    }

    const chetanBhagat = combinedAll.filter(b => (b.authorName || '').toLowerCase().includes('chetan bhagat') || ['2 states', 'half girlfriend', 'revolution 2020', 'five point someone', 'one indian girl', '3 mistakes'].some(t => (b.title || '').toLowerCase().includes(t)));
    const defenceMilitary = combinedAll.filter(b => ['balidaan', 'operation khukri', 'fearless', 'four stars', 'military', 'war', 'army'].some(t => (b.title || '').toLowerCase().includes(t) || (b.description || '').toLowerCase().includes(t)));
    const indianAuthors = combinedAll.filter(b => ['arundhati roy', 'chetan bhagat', 'ramachandra guha', 'chitra banerjee', 'swapnil pandey', 'apj abdul kalam', 'jay shetty', 'durjoy', 'shvetabh'].some(a => (b.authorName || '').toLowerCase().includes(a)));
    const bestsellers = combinedAll.filter(b => (b.ratingsCount > 500 || b.averageRating >= 4.6));
    const highestRated = [...combinedAll].sort((a, b) => b.averageRating - a.averageRating).slice(0, 10);
    const trending = [...combinedAll].sort((a, b) => (b.trustScore || 90) - (a.trustScore || 90)).slice(0, 10);

    res.status(200).json({
      success: true,
      data: {
        trending,
        popularThisWeek: trending.slice().reverse(),
        highestRated,
        indianAuthors,
        chetanBhagatCollection: chetanBhagat,
        defenceMilitaryCollection: defenceMilitary,
        bestsellingBooks: bestsellers
      }
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Controller: Get book details by ID or Google Books ID
 */
export const getBookById = async (req, res, next) => {
  try {
    const { id } = req.params;
    let book = null;

    if (id.match(/^[0-9a-fA-F]{24}$/)) {
      book = await Book.findById(id).lean();
    } else {
      book = await Book.findOne({ googleBooksId: id }).lean();
    }

    if (!book) {
      book = REAL_WORLD_FALLBACK_BOOKS.find(b => b.googleBooksId === id || b.isbn === id);
    }

    if (!book) {
      const liveGoogleBook = await fetchGoogleBookById(id);
      if (liveGoogleBook) {
        const saved = await upsertBooksToMongo([liveGoogleBook]);
        book = saved[0] || liveGoogleBook;
      }
    }

    if (!book) {
      return res.status(404).json({ success: false, message: 'Book not found' });
    }

    let reviews = [];
    try {
      reviews = await Review.find({ book: book._id }).populate('user', 'name profileImage').lean();
    } catch (e) {
      reviews = [];
    }

    res.status(200).json({
      success: true,
      data: { book, reviews }
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Legacy CRUD helpers for compatibility
 */
export const getBooks = searchBooks;

export const createBook = async (req, res, next) => {
  try {
    const book = await Book.create(req.body);
    res.status(201).json({ success: true, data: book });
  } catch (error) {
    next(error);
  }
};

export const updateBook = async (req, res, next) => {
  try {
    const book = await Book.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.status(200).json({ success: true, data: book });
  } catch (error) {
    next(error);
  }
};

export const deleteBook = async (req, res, next) => {
  try {
    await Book.findByIdAndDelete(req.params.id);
    res.status(200).json({ success: true, message: 'Book deleted' });
  } catch (error) {
    next(error);
  }
};

export const getAuthors = async (req, res, next) => {
  res.status(200).json({ success: true, data: [] });
};

export const getGenres = async (req, res, next) => {
  res.status(200).json({ success: true, data: [] });
};
