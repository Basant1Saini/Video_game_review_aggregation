import { useState } from 'react';

export default function StarRating({ value, onChange, max = 10 }) {
  const [hovered, setHovered] = useState(0);

  return (
    <div style={{ display: 'flex', gap: '2px', cursor: 'pointer' }}>
      {Array.from({ length: max }, (_, i) => i + 1).map((star) => (
        <span
          key={star}
          style={{ fontSize: '1.5rem', color: star <= (hovered || value) ? '#f5c518' : '#ccc' }}
          onClick={() => onChange(star)}
          onMouseEnter={() => setHovered(star)}
          onMouseLeave={() => setHovered(0)}
        >
          ★
        </span>
      ))}
    </div>
  );
}
