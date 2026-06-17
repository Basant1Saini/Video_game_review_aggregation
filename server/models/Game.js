import mongoose from 'mongoose';

const gameSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    genre: [{ type: String }],
    platform: [{ type: String }],
    releaseDate: { type: Date },
    description: { type: String },
    coverImage: { type: String },
    averageScore: { type: Number, default: 0 },
    reviewCount: { type: Number, default: 0 },
  },
  { timestamps: true }
);

gameSchema.index({ title: 'text' });

export default mongoose.model('Game', gameSchema);
