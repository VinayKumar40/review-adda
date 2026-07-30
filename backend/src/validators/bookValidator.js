import { body, param, query } from 'express-validator';

export const bookCreateValidator = [
  body('title').trim().notEmpty().withMessage('Title is required'),
  body('description').trim().notEmpty().withMessage('Description is required'),
  body('author').trim().notEmpty().withMessage('Author ID is required'),
  body('genre').trim().notEmpty().withMessage('Genre ID is required'),
  body('isbn').trim().notEmpty().withMessage('ISBN is required'),
  body('publicationYear').optional().isNumeric().withMessage('Publication year must be a number'),
  body('price').optional().isNumeric().withMessage('Price must be a number')
];

export const bookUpdateValidator = [
  param('id').isMongoId().withMessage('Invalid book ID'),
  body('title').optional().trim().notEmpty().withMessage('Title must not be empty'),
  body('description').optional().trim().notEmpty().withMessage('Description must not be empty'),
  body('isbn').optional().trim().notEmpty().withMessage('ISBN must not be empty')
];

export const bookQueryValidator = [
  query('search').optional().trim(),
  query('author').optional().trim(),
  query('genre').optional().trim(),
  query('page').optional().isInt({ min: 1 }).toInt(),
  query('limit').optional().isInt({ min: 1 }).toInt()
];
