import { useLocation, Link } from 'react-router-dom';
import PerfumeCard from '../components/PerfumeCard';

export default function RecommendationPage() {
  const { state } = useLocation();

  if (!state || !state.recommendations) {
    return (
      <div className="container center">
        <p>Nuk ka rekomandime për të shfaqur.</p>
        <Link to="/quiz" className="btn btn-primary" style={{ marginTop: 16 }}>
          Fillo testin aromatik
        </Link>
      </div>
    );
  }

  const { recommendations, description } = state;

  return (
    <div className="container section">
      <div className="result-banner">
        <h2>✨ Profili yt aromatik</h2>
        <p>{description}</p>
      </div>

      <div className="section-head">
        <div>
          <h2>Rekomandimet e personalizuara</h2>
          <p>Renditur sipas përqindjes së përputhjes me preferencat e tua</p>
        </div>
        <Link to="/quiz" className="btn btn-ghost btn-sm">
          Riprovo testin
        </Link>
      </div>

      <div className="grid">
        {recommendations.map((rec) => (
          <PerfumeCard key={rec.perfume._id} perfume={rec.perfume} matchScore={rec.matchScore} />
        ))}
      </div>
    </div>
  );
}
