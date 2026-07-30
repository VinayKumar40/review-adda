import Review from '../models/Review.js';
import Book from '../models/Book.js';

const updateBookRating = async (bookId) => {
  const reviews = await Review.find({ book: bookId });
  if (reviews.length === 0) {
    await Book.findByIdAndUpdate(bookId, { averageRating: 0, ratingsCount: 0 });
    return;
  }
  const ratingsCount = reviews.length;
  const averageRating = reviews.reduce((sum, review) => sum + review.rating, 0) / ratingsCount;
  await Book.findByIdAndUpdate(bookId, { averageRating: Number(averageRating.toFixed(1)), ratingsCount });
};

export const createReview = async (req, res, next) => {
  try {
    const { book, rating, comment, spoiler } = req.body;
    const existingReview = await Review.findOne({ book, user: req.user._id });
    if (existingReview) {
      return res.status(409).json({ success: false, message: 'You have already reviewed this book' });
    }
    const review = await Review.create({ book, user: req.user._id, rating, comment, spoiler });
    await updateBookRating(book);
    res.status(201).json({ success: true, data: review });
  } catch (error) {
    next(error);
  }
};

export const updateReview = async (req, res, next) => {
  try {
    const review = await Review.findById(req.params.id);
    if (!review) {
      return res.status(404).json({ success: false, message: 'Review not found' });
    }
    if (!review.user.equals(req.user._id) && req.user.role !== 'admin') {
      return res.status(403).json({ success: false, message: 'Not authorized to update this review' });
    }
    review.rating = req.body.rating ?? review.rating;
    review.comment = req.body.comment ?? review.comment;
    review.spoiler = req.body.spoiler ?? review.spoiler;
    await review.save();
    await updateBookRating(review.book);
    res.status(200).json({ success: true, data: review });
  } catch (error) {
    next(error);
  }
};

export const deleteReview = async (req, res, next) => {
  try {
    const review = await Review.findById(req.params.id);
    if (!review) {
      return res.status(404).json({ success: false, message: 'Review not found' });
    }
    if (!review.user.equals(req.user._id) && req.user.role !== 'admin') {
      return res.status(403).json({ success: false, message: 'Not authorized to delete this review' });
    }
    await review.remove();
    await updateBookRating(review.book);
    res.status(200).json({ success: true, message: 'Review deleted successfully' });
  } catch (error) {
    next(error);
  }
};
