import User from '../models/User.js';
import Bookshelf from '../models/Bookshelf.js';
import Wishlist from '../models/Wishlist.js';
import Review from '../models/Review.js';
import Book from '../models/Book.js';

export const getUserProfile = async (req, res, next) => {
  try {
    const user = await User.findById(req.user._id).select('-password');
    const wishlist = await Wishlist.findOne({ user: req.user._id }).populate('books');
    const bookshelf = await Bookshelf.findOne({ user: req.user._id }).populate('wantToRead currentlyReading read');
    const reviews = await Review.find({ user: req.user._id }).populate('book', 'title coverImage');

    res.status(200).json({
      success: true,
      data: {
        user,
        wishlistCount: wishlist?.books.length || 0,
        bookshelf,
        reviews
      }
    });
  } catch (error) {
    next(error);
  }
};

export const addToWishlist = async (req, res, next) => {
  try {
    const userId = req.user._id;
    const bookId = req.params.bookId;
    const book = await Book.findById(bookId);
    if (!book) {
      return res.status(404).json({ success: false, message: 'Book not found' });
    }
    const wishlist = await Wishlist.findOneAndUpdate(
      { user: userId },
      { $addToSet: { books: bookId } },
      { new: true, upsert: true }
    ).populate('books');
    res.status(200).json({ success: true, data: wishlist });
  } catch (error) {
    next(error);
  }
};

export const removeFromWishlist = async (req, res, next) => {
  try {
    const wishlist = await Wishlist.findOneAndUpdate(
      { user: req.user._id },
      { $pull: { books: req.params.bookId } },
      { new: true }
    ).populate('books');
    res.status(200).json({ success: true, data: wishlist });
  } catch (error) {
    next(error);
  }
};

export const getWishlist = async (req, res, next) => {
  try {
    const wishlist = await Wishlist.findOne({ user: req.user._id }).populate('books');
    res.status(200).json({ success: true, data: wishlist?.books || [] });
  } catch (error) {
    next(error);
  }
};

export const addToBookshelf = async (req, res, next) => {
  try {
    const { shelf } = req.body;
    const bookId = req.params.bookId;
    const validShelves = ['wantToRead', 'currentlyReading', 'read'];
    if (!validShelves.includes(shelf)) {
      return res.status(400).json({ success: false, message: 'Invalid shelf category' });
    }
    const bookshelf = await Bookshelf.findOne({ user: req.user._id }) || new Bookshelf({ user: req.user._id });
    validShelves.forEach((category) => {
      if (category === shelf) {
        const hasBook = bookshelf[category].some((id) => id.toString() === bookId);
        if (!hasBook) {
          bookshelf[category].push(bookId);
        }
      } else {
        bookshelf[category] = bookshelf[category].filter((id) => id.toString() !== bookId);
      }
    });
    await bookshelf.save();
    res.status(200).json({ success: true, data: bookshelf });
  } catch (error) {
    next(error);
  }
};

export const removeFromBookshelf = async (req, res, next) => {
  try {
    const { shelf } = req.body;
    const bookId = req.params.bookId;
    const validShelves = ['wantToRead', 'currentlyReading', 'read'];
    if (!validShelves.includes(shelf)) {
      return res.status(400).json({ success: false, message: 'Invalid shelf category' });
    }
    const bookshelf = await Bookshelf.findOneAndUpdate(
      { user: req.user._id },
      { $pull: { [shelf]: bookId } },
      { new: true }
    );
    res.status(200).json({ success: true, data: bookshelf });
  } catch (error) {
    next(error);
  }
};
