import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav style={{ display: 'flex', gap: '1rem', padding: '1rem', background: '#1a1a2e', color: '#fff' }}>
      <Link to="/" style={{ color: '#fff', fontWeight: 'bold' }}>🎮 GameReviews</Link>
      <div style={{ marginLeft: 'auto', display: 'flex', gap: '1rem' }}>
        {user ? (
          <>
            <Link to="/profile" style={{ color: '#fff' }}>{user.username}</Link>
            <button onClick={handleLogout} style={{ cursor: 'pointer' }}>Logout</button>
          </>
        ) : (
          <>
            <Link to="/login" style={{ color: '#fff' }}>Login</Link>
            <Link to="/register" style={{ color: '#fff' }}>Register</Link>
          </>
        )}
      </div>
    </nav>
  );
}
