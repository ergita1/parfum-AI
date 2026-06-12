import express from 'express';
import {
  getPerfumes,
  getPerfumeById,
  createPerfume,
  updatePerfume,
  deletePerfume,
  addReview,
} from '../controllers/perfumeController.js';
import { protect, admin } from '../middleware/authMiddleware.js';

const router = express.Router();

router.route('/').get(getPerfumes).post(protect, admin, createPerfume);

router.post('/:id/reviews', protect, addReview);

router
  .route('/:id')
  .get(getPerfumeById)
  .put(protect, admin, updatePerfume)
  .delete(protect, admin, deletePerfume);

export default router;
