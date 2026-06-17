import { useNavigate } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { useAuth } from '../context/AuthContext.jsx';
import { reviewsAPI } from '../services/api.js';
import api from '../services/api.js';

export default function Profile() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const { data: reviews = [], isLoading } = useQuery({
    queryKey: ['userReviews', user?.id],
    queryFn: () => api.get('/reviews/mine').then((r) => r.data),
    enabled: !!user,
  });

  if (!user) {
    navigate('/login');
    return null;
  }

  return (
    <div>
      <h1>{user.username}'s Profile</h1>
      <p>Email: {user.email}</p>
      <button onClick={() => { logout(); navigate('/'); }}>Logout</button>

      <h2>My Reviews</h2>
      {isLoading && <p>Loading...</p>}
      {reviews.length === 0 && !isLoading && <p>No reviews yet.</p>}
      {reviews.map((r) => (
        <div key={r._id} style={{ border: '1px solid #eee', borderRadius: '8px', padding: '1rem', marginBottom: '0.5rem' }}>
          <strong>{r.game?.title}</strong>
          <span style={{ marginLeft: '1rem' }}>⭐ {r.score}/10</span>
          <p>{r.body}</p>
          <small>{new Date(r.createdAt).toLocaleDateString()}</small>
        </div>
      ))}
    </div>
  );
}
