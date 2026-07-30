import { body, param } from 'express-validator';

export const reviewCreateValidator = [
  body('book').isMongoId().withMessage('Book ID is required'),
  body('rating').isInt({ min: 1, max: 5 }).withMessage('Rating must be between 1 and 5'),
  body('comment').trim().notEmpty().withMessage('Comment is required'),
  body('spoiler').optional().isBoolean().withMessage('Spoiler must be a boolean')
];

export const reviewUpdateValidator = [
  param('id').isMongoId().withMessage('Invalid review ID'),
  body('rating').optional().isInt({ min: 1, max: 5 }).withMessage('Rating must be between 1 and 5'),
  body('comment').optional().trim().notEmpty().withMessage('Comment cannot be empty'),
  body('spoiler').optional().isBoolean().withMessage('Spoiler must be a boolean')
];
