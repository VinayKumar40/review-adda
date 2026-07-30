import express from 'express';
import requireAuth from '../middleware/requireAuth.js';
import { requireAdmin } from '../middleware/requireAdmin.js';
import {
  getAdminDashboard,
  getUsers,
  updateUserRole,
  deleteUser,
  getAllReviews,
  getAuthors,
  createAuthor,
  deleteAuthor,
  getGenres,
  createGenre,
  deleteGenre
} from '../controllers/adminController.js';

const router = express.Router();

router.use(requireAuth, requireAdmin);

router.get('/dashboard', getAdminDashboard);
router.get('/users', getUsers);
router.put('/users/:id/role', updateUserRole);
router.delete('/users/:id', deleteUser);
router.get('/reviews', getAllReviews);
router.get('/authors', getAuthors);
router.post('/authors', createAuthor);
router.delete('/authors/:id', deleteAuthor);
router.get('/genres', getGenres);
router.post('/genres', createGenre);
router.delete('/genres/:id', deleteGenre);

export default router;
