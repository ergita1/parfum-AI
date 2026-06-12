import express from 'express';
import {
  registerUser,
  loginUser,
  getProfile,
  updateProfile,
  getFavorites,
  toggleFavorite,
} from '../controllers/authController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.post('/register', registerUser);
router.post('/login', loginUser);

router.route('/profile').get(protect, getProfile).put(protect, updateProfile);
router.get('/favorites', protect, getFavorites);
router.post('/favorites/:id', protect, toggleFavorite);

export default router;
