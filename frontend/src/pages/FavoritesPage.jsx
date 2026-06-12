import { Link } from 'react-router-dom';
import { useGetFavoritesQuery } from '../features/api/apiSlice';
import PerfumeCard from '../components/PerfumeCard';
import { Loader } from '../components/Loader';

export default function FavoritesPage() {
  const { data: favorites, isLoading } = useGetFavoritesQuery();

  return (
    <div className="container section">
      <div className="section-head">
        <div>
          <h2>Të preferuarat e mia</h2>
          <p>Parfumet që ke ruajtur</p>
        </div>
      </div>
      {isLoading ? (
        <Loader />
      ) : favorites && favorites.length ? (
        <div className="grid">
          {favorites.map((p) => (
            <PerfumeCard key={p._id} perfume={p} isFavorite={true} />
          ))}
        </div>
      ) : (
        <div className="center">
          <p>Ende nuk ke parfume të preferuara.</p>
          <Link to="/perfumes" className="btn btn-primary" style={{ marginTop: 16 }}>
            Shfleto koleksionin
          </Link>
        </div>
      )}
    </div>
  );
}
