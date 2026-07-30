import mongoose from 'mongoose';

const bookshelfSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, unique: true },
    wantToRead: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Book' }],
    currentlyReading: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Book' }],
    read: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Book' }]
  },
  { timestamps: true }
);

const Bookshelf = mongoose.model('Bookshelf', bookshelfSchema);
export default Bookshelf;
