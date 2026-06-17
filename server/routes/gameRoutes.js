import { Router } from 'express';
import { body } from 'express-validator';
import { getGames, getGame, createGame, updateGame, deleteGame } from '../controllers/gameController.js';
import { protect, adminOnly } from '../middleware/authMiddleware.js';

const router = Router();

router.get('/', getGames);
router.get('/:id', getGame);
router.post('/', protect, adminOnly, [body('title').notEmpty()], createGame);
router.put('/:id', protect, adminOnly, updateGame);
router.delete('/:id', protect, adminOnly, deleteGame);

export default router;
