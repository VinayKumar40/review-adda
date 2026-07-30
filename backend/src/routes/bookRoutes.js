import express from 'express';
import {
  searchBooks,
  getGenreSections,
  getCuratedCollections,
  getBookById,
  createBook,
  updateBook,
  deleteBook
} from '../controllers/bookController.js';

const router = express.Router();

// Search & Collections Endpoints
router.get('/search', searchBooks);
router.get('/genres', getGenreSections);
router.get('/collections', getCuratedCollections);

// Details & CRUD
router.get('/:id', getBookById);
router.get('/', searchBooks);

router.post('/', createBook);
router.put('/:id', updateBook);
router.delete('/:id', deleteBook);

export default router;
