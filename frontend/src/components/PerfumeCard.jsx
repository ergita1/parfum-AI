import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { useToggleFavoriteMutation } from '../features/api/apiSlice';

export default function PerfumeCard({ perfume, matchScore, isFavorite, onToggleLocal }) {
  const { user } = useSelector((s) => s.auth);
  const [toggleFavorite, { isLoading }] = useToggleFavoriteMutation();

  const handleFav = async (e) => {
    e.preventDefault();
    if (!user) return;
    await toggleFavorite(perfume._id);
    if (onToggleLocal) onToggleLocal(perfume._id);
  };

  return (
    <Link to={`/perfumes/${perfume._id}`} className="pcard">
      {typeof matchScore === 'number' && <span className="match-badge">{matchScore}% match</span>}
      {user && (
        <button
          className={`fav-btn ${isFavorite ? 'on' : ''}`}
          onClick={handleFav}
          disabled={isLoading}
          title="Shto te të preferuarat"
        >
          {isFavorite ? '♥' : '♡'}
        </button>
      )}
      <div className="bottle">🧴</div>
      <div className="body">
        <div className="brandline">{perfume.brand}</div>
        <h3>{perfume.name}</h3>
        <div className="notes">
          {(perfume.family || []).slice(0, 3).map((f) => (
            <span className="chip gold" key={f}>
              {f}
            </span>
          ))}
        </div>
        <div className="foot">
          <span className="price">{perfume.price} €</span>
          <span className="chip">{perfume.longevityHours}h</span>
        </div>
      </div>
    </Link>
  );
}
