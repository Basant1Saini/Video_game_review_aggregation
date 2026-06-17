import { Link } from 'react-router-dom';

export default function GameCard({ game }) {
  return (
    <div style={{ border: '1px solid #ccc', borderRadius: '8px', padding: '1rem', width: '200px' }}>
      {game.coverImage && <img src={game.coverImage} alt={game.title} style={{ width: '100%', borderRadius: '4px' }} />}
      <h3>{game.title}</h3>
      <p>{game.genre?.join(', ')}</p>
      <p>⭐ {game.averageScore} ({game.reviewCount} reviews)</p>
      <Link to={`/games/${game._id}`}>View Details →</Link>
    </div>
  );
}
