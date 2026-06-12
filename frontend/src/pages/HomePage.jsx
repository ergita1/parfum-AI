import { Link } from 'react-router-dom';
import { useGetPerfumesQuery } from '../features/api/apiSlice';
import PerfumeCard from '../components/PerfumeCard';
import { Loader } from '../components/Loader';

export default function HomePage() {
  const { data: perfumes, isLoading } = useGetPerfumesQuery();

  return (
    <div className="container">
      <section className="hero">
        <span className="eyebrow">AI Perfume Matchmaker</span>
        <h1>Gjej aromën që të përshtatet vetëm ty</h1>
        <p>
          ParfumAI analizon preferencat e tua personale dhe parfumet që pëlqen, pastaj rekomandon
          aromën ideale me logjikë inteligjente — jo zgjedhje të rastësishme.
        </p>
        <div className="cta">
          <Link to="/quiz" className="btn btn-primary">
            Fillo testin aromatik →
          </Link>
          <Link to="/perfumes" className="btn btn-ghost">
            Shfleto koleksionin
          </Link>
        </div>

        <div className="feature-grid">
          <div className="feature">
            <div className="ic">🎯</div>
            <h3>Përputhje inteligjente</h3>
            <p>Algoritmi i peshuar krahason notat, sezonin, mood-in dhe buxhetin tënd.</p>
          </div>
          <div className="feature">
            <div className="ic">💜</div>
            <h3>Bazuar në ndjenjë</h3>
            <p>Zgjidh si dëshiron të ndihesh — elegant, sensual, i pastër apo i sigurt.</p>
          </div>
          <div className="feature">
            <div className="ic">🔐</div>
            <h3>Profil i mbrojtur</h3>
            <p>Të dhënat e tua ruhen me siguri përmes autentifikimit JWT.</p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="section-head">
          <div>
            <h2>Parfumet e fundit</h2>
            <p>Disa nga aromat e shtuara së fundmi në koleksion</p>
          </div>
          <Link to="/perfumes" className="btn btn-ghost btn-sm">
            Shiko të gjitha
          </Link>
        </div>
        {isLoading ? (
          <Loader />
        ) : (
          <div className="grid">
            {(perfumes || []).slice(0, 8).map((p) => (
              <PerfumeCard key={p._id} perfume={p} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
