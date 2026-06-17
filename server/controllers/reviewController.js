import { validationResult } from 'express-validator';
import Review from '../models/Review.js';
import Game from '../models/Game.js';

const recalcScore = async (gameId) => {
  const stats = await Review.aggregate([
    { $match: { game: gameId } },
    { $group: { _id: '$game', avg: { $avg: '$score' }, count: { $sum: 1 } } },
  ]);
  const { avg = 0, count = 0 } = stats[0] || {};
  await Game.findByIdAndUpdate(gameId, { averageScore: Math.round(avg * 10) / 10, reviewCount: count });
};

export const getMyReviews = async (req, res) => {
  const reviews = await Review.find({ user: req.user._id }).populate('game', 'title');
  res.json(reviews);
};

export const getReviews = async (req, res) => {
  const { sort = '-createdAt' } = req.query;
  const reviews = await Review.find({ game: req.params.id })
    .populate('user', 'username')
    .sort(sort);
  res.json(reviews);
};

export const createReview = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

  const exists = await Review.findOne({ game: req.params.id, user: req.user._id });
  if (exists) return res.status(400).json({ message: 'Already reviewed this game' });

  const review = await Review.create({ ...req.body, game: req.params.id, user: req.user._id });
  await recalcScore(review.game);
  res.status(201).json(review);
};

export const updateReview = async (req, res) => {
  const review = await Review.findOne({ _id: req.params.reviewId, user: req.user._id });
  if (!review) return res.status(404).json({ message: 'Review not found or not owner' });

  Object.assign(review, req.body);
  await review.save();
  await recalcScore(review.game);
  res.json(review);
};

export const deleteReview = async (req, res) => {
  const review = await Review.findOne({ _id: req.params.reviewId, user: req.user._id });
  if (!review) return res.status(404).json({ message: 'Review not found or not owner' });

  await review.deleteOne();
  await recalcScore(review.game);
  res.json({ message: 'Review deleted' });
};
