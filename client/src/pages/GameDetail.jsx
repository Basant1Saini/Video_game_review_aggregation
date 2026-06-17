import { useState } from 'react';
import { useParams } from 'react-router-dom';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { gamesAPI, reviewsAPI } from '../services/api.js';
import { useAuth } from '../context/AuthContext.jsx';
import ReviewCard from '../components/ReviewCard.jsx';
import StarRating from '../components/StarRating.jsx';

export default function GameDetail() {
  const { id } = useParams();
  const { user } = useAuth();
  const qc = useQueryClient();
  const [score, setScore] = useState(5);
  const [body, setBody] = useState('');
  const [sort, setSort] = useState('-createdAt');

  const { data: game, isLoading } = useQuery({
    queryKey: ['game', id],
    queryFn: () => gamesAPI.getOne(id).then((r) => r.data),
  });

  const { data: reviews = [] } = useQuery({
    queryKey: ['reviews', id, sort],
    queryFn: () => reviewsAPI.getAll(id, { sort }).then((r) => r.data),
  });

  const invalidate = () => {
    qc.invalidateQueries({ queryKey: ['reviews', id] });
    qc.invalidateQueries({ queryKey: ['game', id] });
  };

  const addReview = useMutation({
    mutationFn: (data) => reviewsAPI.create(id, data),
    onSuccess: () => { invalidate(); setBody(''); setScore(5); },
  });

  const deleteReview = useMutation({
    mutationFn: (reviewId) => reviewsAPI.remove(id, reviewId),
    onSuccess: invalidate,
  });

  if (isLoading) return <p>Loading...</p>;
  if (!game) return <p>Game not found.</p>;

  return (
    <div>
      <h1>{game.title}</h1>
      {game.coverImage && <img src={game.coverImage} alt={game.title} style={{ maxWidth: '300px' }} />}
      <p>{game.description}</p>
      <p>Genre: {game.genre?.join(', ')} | Platform: {game.platform?.join(', ')}</p>
      <p>⭐ Average Score: {game.averageScore} / 10 ({game.reviewCount} reviews)</p>

      <h2>Reviews</h2>
      <select value={sort} onChange={(e) => setSort(e.target.value)}>
        <option value="-createdAt">Newest</option>
        <option value="createdAt">Oldest</option>
        <option value="-score">Highest Score</option>
        <option value="score">Lowest Score</option>
      </select>

      {reviews.map((r) => (
        <ReviewCard
          key={r._id}
          review={r}
          currentUserId={user?.id}
          onDelete={(reviewId) => deleteReview.mutate(reviewId)}
        />
      ))}

      {user && (
        <form
          onSubmit={(e) => { e.preventDefault(); addReview.mutate({ score, body }); }}
          style={{ marginTop: '1rem', display: 'flex', flexDirection: 'column', gap: '0.5rem', maxWidth: '400px' }}
        >
          <h3>Write a Review</h3>
          <StarRating value={score} onChange={setScore} />
          <textarea
            value={body}
            onChange={(e) => setBody(e.target.value)}
            placeholder="Your review..."
            rows={4}
            required
          />
          <button type="submit" disabled={addReview.isPending}>
            {addReview.isPending ? 'Submitting...' : 'Submit Review'}
          </button>
          {addReview.isError && <p style={{ color: 'red' }}>{addReview.error?.response?.data?.message}</p>}
        </form>
      )}
    </div>
  );
}
