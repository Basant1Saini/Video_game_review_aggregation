import { Router } from 'express';
import { body } from 'express-validator';
import { getReviews, getMyReviews, createReview, updateReview, deleteReview } from '../controllers/reviewController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = Router();

router.get('/reviews/mine', protect, getMyReviews);
router.get('/:id/reviews', getReviews);
router.post('/:id/reviews', protect, [body('score').isInt({ min: 1, max: 10 }), body('body').notEmpty()], createReview);
router.put('/:id/reviews/:reviewId', protect, updateReview);
router.delete('/:id/reviews/:reviewId', protect, deleteReview);

export default router;
