import { validationResult } from 'express-validator';
import Game from '../models/Game.js';

export const getGames = async (req, res) => {
  const { search, genre, platform, page = 1, limit = 10 } = req.query;
  const query = {};

  if (search) query.$text = { $search: search };
  if (genre) query.genre = genre;
  if (platform) query.platform = platform;

  const skip = (page - 1) * limit;
  const [games, total] = await Promise.all([
    Game.find(query).skip(skip).limit(Number(limit)).sort({ createdAt: -1 }),
    Game.countDocuments(query),
  ]);

  res.json({ games, total, page: Number(page), pages: Math.ceil(total / limit) });
};

export const getGame = async (req, res) => {
  const game = await Game.findById(req.params.id);
  if (!game) return res.status(404).json({ message: 'Game not found' });
  res.json(game);
};

export const createGame = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

  const game = await Game.create(req.body);
  res.status(201).json(game);
};

export const updateGame = async (req, res) => {
  const game = await Game.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
  if (!game) return res.status(404).json({ message: 'Game not found' });
  res.json(game);
};

export const deleteGame = async (req, res) => {
  const game = await Game.findByIdAndDelete(req.params.id);
  if (!game) return res.status(404).json({ message: 'Game not found' });
  res.json({ message: 'Game deleted' });
};
