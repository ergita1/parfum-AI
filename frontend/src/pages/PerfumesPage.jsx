import { useState } from 'react';
import { useGetPerfumesQuery, useGetFavoritesQuery } from '../features/api/apiSlice';
import { useSelector } from 'react-redux';
import PerfumeCard from '../components/PerfumeCard';
import { Loader } from '../components/Loader';

const FAMILIES = ['Floral', 'Oriental', 'Woody', 'Citrus', 'Fresh', 'Sweet', 'Aquatic'];

export default function PerfumesPage() {
  const [keyword, setKeyword] = useState('');
  const [family, setFamily] = useState('');
  const { user } = useSelector((s) => s.auth);

  const params = {};
  if (keyword) params.keyword = keyword;
  if (family) params.family = family;

  const { data: perfumes, isLoading } = useGetPerfumesQuery(params);
  const { data: favorites } = useGetFavoritesQuery(undefined, { skip: !user });
  const favIds = new Set((favorites || []).map((f) => f._id));

  return (
    <div className="container section">
      <div className="section-head">
        <div>
          <h2>Koleksioni i parfumeve</h2>
          <p>Shfleto, kërko dhe filtro sipas familjes aromatike</p>
        </div>
      </div>

      <div style={{ display: 'flex', gap: 12, marginBottom: 24, flexWrap: 'wrap' }}>
        <input
          className="field"
          style={{ flex: 1, minWidth: 220, padding: '11px 14px', background: 'var(--bg-soft)', border: '1px solid var(--line)', borderRadius: 10, color: 'var(--text)' }}
          placeholder="Kërko sipas emrit ose brandit..."
          value={keyword}
          onChange={(e) => setKeyword(e.target.value)}
        />
        <select
          style={{ padding: '11px 14px', background: 'var(--bg-soft)', border: '1px solid var(--line)', borderRadius: 10, color: 'var(--text)' }}
          value={family}
          onChange={(e) => setFamily(e.target.value)}
        >
          <option value="">Të gjitha familjet</option>
          {FAMILIES.map((f) => (
            <option key={f} value={f}>
              {f}
            </option>
          ))}
        </select>
      </div>

      {isLoading ? (
        <Loader />
      ) : perfumes && perfumes.length ? (
        <div className="grid">
          {perfumes.map((p) => (
            <PerfumeCard key={p._id} perfume={p} isFavorite={favIds.has(p._id)} />
          ))}
        </div>
      ) : (
        <div className="center">Nuk u gjet asnjë parfum që përputhet me kërkimin.</div>
      )}
    </div>
  );
}
