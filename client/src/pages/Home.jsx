import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { gamesAPI } from '../services/api.js';
import GameCard from '../components/GameCard.jsx';

export default function Home() {
  const [search, setSearch] = useState('');
  const [genre, setGenre] = useState('');
  const [platform, setPlatform] = useState('');
  const [page, setPage] = useState(1);

  const { data, isLoading, isError } = useQuery({
    queryKey: ['games', { search, genre, platform, page }],
    queryFn: () => gamesAPI.getAll({ search, genre, platform, page }).then((r) => r.data),
  });

  return (
    <div>
      <h1>Browse Games</h1>
      <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1rem', flexWrap: 'wrap' }}>
        <input placeholder="Search..." value={search} onChange={(e) => { setSearch(e.target.value); setPage(1); }} />
        <input placeholder="Genre" value={genre} onChange={(e) => { setGenre(e.target.value); setPage(1); }} />
        <input placeholder="Platform" value={platform} onChange={(e) => { setPlatform(e.target.value); setPage(1); }} />
      </div>

      {isLoading && <p>Loading...</p>}
      {isError && <p>Failed to load games.</p>}

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem' }}>
        {data?.games?.map((game) => <GameCard key={game._id} game={game} />)}
      </div>

      {data?.pages > 1 && (
        <div style={{ marginTop: '1rem', display: 'flex', gap: '0.5rem' }}>
          <button disabled={page === 1} onClick={() => setPage((p) => p - 1)}>Prev</button>
          <span>Page {page} of {data.pages}</span>
          <button disabled={page === data.pages} onClick={() => setPage((p) => p + 1)}>Next</button>
        </div>
      )}
    </div>
  );
}
