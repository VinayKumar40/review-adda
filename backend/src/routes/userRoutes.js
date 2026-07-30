import express from 'express';
import {
  getUserProfile,
  addToWishlist,
  removeFromWishlist,
  getWishlist,
  addToBookshelf,
  removeFromBookshelf
} from '../controllers/userController.js';
import requireAuth from '../middleware/requireAuth.js';

const router = express.Router();

router.get('/profile', requireAuth, getUserProfile);
router.get('/wishlist', requireAuth, getWishlist);
router.post('/wishlist/:bookId', requireAuth, addToWishlist);
router.delete('/wishlist/:bookId', requireAuth, removeFromWishlist);
router.post('/bookshelf/:bookId', requireAuth, addToBookshelf);
router.delete('/bookshelf/:bookId', requireAuth, removeFromBookshelf);

export default router;
