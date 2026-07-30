import mongoose from 'mongoose';

const bookSchema = new mongoose.Schema(
  {
    googleBooksId: { type: String, unique: true, sparse: true, index: true },
    title: { type: String, required: true, trim: true },
    subtitle: { type: String, trim: true, default: '' },
    authors: [{ type: String, trim: true }],
    authorName: { type: String, trim: true, default: 'Unknown Author' },
    author: { type: mongoose.Schema.Types.ObjectId, ref: 'Author', required: false },
    description: { type: String, trim: true, default: 'No description available.' },
    categories: [{ type: String, trim: true }],
    genre: { type: String, trim: true, default: 'Others' },
    publisher: { type: String, trim: true, default: 'Unknown Publisher' },
    publishedDate: { type: String, trim: true, default: '' },
    publicationYear: { type: Number, default: null },
    isbn10: { type: String, trim: true, default: '' },
    isbn13: { type: String, trim: true, default: '' },
    isbn: { type: String, trim: true, default: '' },
    language: { type: String, trim: true, default: 'en' },
    pageCount: { type: Number, default: 0 },
    averageRating: { type: Number, default: 4.5 },
    ratingsCount: { type: Number, default: 10 },
    coverImage: { type: String, default: '' },
    thumbnail: { type: String, default: '' },
    highResCover: { type: String, default: '' },
    previewLink: { type: String, default: '' },
    infoLink: { type: String, default: '' },
    buyLink: { type: String, default: '' },
    maturityRating: { type: String, default: 'NOT_MATURE' },
    price: { type: Number, default: 499 },
    currency: { type: String, default: '₹' }
  },
  { timestamps: true }
);

bookSchema.index({ title: 'text', authorName: 'text', description: 'text', categories: 'text' });

const Book = mongoose.model('Book', bookSchema);
export default Book;
