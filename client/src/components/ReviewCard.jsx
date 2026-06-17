export default function ReviewCard({ review, onDelete, currentUserId }) {
  return (
    <div style={{ border: '1px solid #eee', borderRadius: '8px', padding: '1rem', marginBottom: '0.5rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between' }}>
        <strong>{review.user?.username}</strong>
        <span>⭐ {review.score}/10</span>
      </div>
      <p>{review.body}</p>
      <small>{new Date(review.createdAt).toLocaleDateString()}</small>
      {currentUserId === review.user?._id && (
        <button onClick={() => onDelete(review._id)} style={{ marginLeft: '1rem', color: 'red', cursor: 'pointer' }}>
          Delete
        </button>
      )}
    </div>
  );
}
