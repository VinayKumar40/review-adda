import express from 'express';
import { createReview, updateReview, deleteReview } from '../controllers/reviewController.js';
import requireAuth from '../middleware/requireAuth.js';
import { reviewCreateValidator, reviewUpdateValidator } from '../validators/reviewValidator.js';
import { validateRequest } from '../middleware/validateRequest.js';

const router = express.Router();

router.post('/', requireAuth, reviewCreateValidator, validateRequest, createReview);
router.put('/:id', requireAuth, reviewUpdateValidator, validateRequest, updateReview);
router.delete('/:id', requireAuth, deleteReview);

export default router;
