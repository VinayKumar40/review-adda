import express from 'express';
import { register, login, logout, getProfile, updateProfile } from '../controllers/authController.js';
import { registerValidator, loginValidator, updateProfileValidator } from '../validators/authValidator.js';
import { validateRequest } from '../middleware/validateRequest.js';
import requireAuth from '../middleware/requireAuth.js';
import { upload } from '../middleware/uploadMiddleware.js';

const router = express.Router();

router.post('/register', registerValidator, validateRequest, register);
router.post('/login', loginValidator, validateRequest, login);
router.post('/logout', logout);
router.get('/profile', requireAuth, getProfile);
router.put('/profile', requireAuth, upload.single('profileImage'), updateProfileValidator, validateRequest, updateProfile);

export default router;
