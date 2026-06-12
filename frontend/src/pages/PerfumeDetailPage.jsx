import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import {
  useGetPerfumeQuery,
  useAddReviewMutation,
  useToggleFavoriteMutation,
  useGetFavoritesQuery,
} from '../features/api/apiSlice';
import { Loader, Alert } from '../components/Loader';

export default function PerfumeDetailPage() {
  const { id } = useParams();
  const { user } = useSelector((s) => s.auth);
  const { data: perfume, isLoading } = useGetPerfumeQuery(id);
  const { data: favorites } = useGetFavoritesQuery(undefined, { skip: !user });
  const [addReview, { isLoading: adding }] = useAddReviewMutation();
  const [toggleFavorite] = useToggleFavoriteMutation();

  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [msg, setMsg] = useState('');

  if (isLoading) return <div className="container"><Loader /></div>;
  if (!perfume) return <div className="container center">Parfumi nuk u gjet.</div>;

  const isFav = (favorites || []).some((f) => f._id === perfume._id);

  const submitReview = async (e) => {
    e.preventDefault();
    setMsg('');
    try {
      await addReview({ id, rating, comment }).unwrap();
      setComment('');
      setMsg('Vlerësimi u shtua me sukses!');
    } catch (e) {
      setMsg(e?.data?.message || 'Gabim gjatë shtimit të vlerësimit');
    }
  };

  return (
    <div className="container section">
      <Link to="/perfumes" className="btn btn-ghost btn-sm">
        ← Kthehu
      </Link>
      <div className="detail">
        <div>
          <div className="visual">🧴</div>
          {user && (
            <button
              className={`btn ${isFav ? 'btn-danger' : 'btn-ghost'}`}
              style={{ width: '100%', marginTop: 16 }}
              onClick={() => toggleFavorite(perfume._id)}
            >
              {isFav ? '♥ Hiq nga të preferuarat' : '♡ Shto te të preferuarat'}
            </button>
          )}
        </div>

        <div>
          <div className="brandline" style={{ color: 'var(--gold)', letterSpacing: 1 }}>
            {perfume.brand}
          </div>
          <h1 style={{ fontSize: '2.2rem', margin: '4px 0 10px' }}>{perfume.name}</h1>
          <p style={{ color: 'var(--muted)' }}>{perfume.description}</p>

          <div className="spec-grid">
            <div className="spec">
              <small>Çmimi</small>
              <strong>{perfume.price} €</strong>
            </div>
            <div className="spec">
              <small>Kohëzgjatja</small>
              <strong>{perfume.longevityHours} orë</strong>
            </div>
            <div className="spec">
              <small>Intensiteti</small>
              <strong>{perfume.strength}</strong>
            </div>
            <div className="spec">
              <small>Projeksioni</small>
              <strong>{perfume.projection}</strong>
            </div>
            <div className="spec">
              <small>Sezoni</small>
              <strong>{(perfume.season || []).join(', ')}</strong>
            </div>
            <div className="spec">
              <small>Rasti</small>
              <strong>{(perfume.occasion || []).join(', ')}</strong>
            </div>
          </div>

          <div className="pyramid">
            <div className="lvl">
              <small>Notat e sipërme</small>
              <div>{(perfume.topNotes || []).join(' · ') || '—'}</div>
            </div>
            <div className="lvl">
              <small>Notat e mesit</small>
              <div>{(perfume.middleNotes || []).join(' · ') || '—'}</div>
            </div>
            <div className="lvl">
              <small>Notat bazë</small>
              <div>{(perfume.baseNotes || []).join(' · ') || '—'}</div>
            </div>
          </div>

          <div className="notes">
            {(perfume.moods || []).map((m) => (
              <span className="chip gold" key={m}>
                {m}
              </span>
            ))}
          </div>

          {/* Vlerësimet */}
          <h3 style={{ margin: '26px 0 14px' }}>
            Vlerësimet ({perfume.numReviews || 0}){' '}
            {perfume.ratingAvg ? <span className="stars">★ {perfume.ratingAvg.toFixed(1)}</span> : ''}
          </h3>
          {(perfume.reviews || []).map((r) => (
            <div className="review" key={r._id}>
              <div className="head">
                <strong>{r.name}</strong>
                <span className="stars">{'★'.repeat(r.rating)}</span>
              </div>
              <div style={{ color: 'var(--muted)' }}>{r.comment}</div>
            </div>
          ))}

          {user ? (
            <form onSubmit={submitReview} style={{ marginTop: 16 }}>
              {msg && <Alert type={msg.includes('sukses') ? 'ok' : 'error'}>{msg}</Alert>}
              <div className="field">
                <label>Vlerësimi</label>
                <select value={rating} onChange={(e) => setRating(Number(e.target.value))}>
                  {[5, 4, 3, 2, 1].map((n) => (
                    <option key={n} value={n}>
                      {n} yje
                    </option>
                  ))}
                </select>
              </div>
              <div className="field">
                <label>Komenti</label>
                <textarea
                  rows={3}
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  required
                />
              </div>
              <button className="btn btn-primary" disabled={adding}>
                Shto vlerësim
              </button>
            </form>
          ) : (
            <p style={{ color: 'var(--muted)', marginTop: 14 }}>
              <Link to="/login" style={{ color: 'var(--gold)' }}>
                Hyr
              </Link>{' '}
              për të lënë një vlerësim.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
