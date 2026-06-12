import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useGetPerfumesQuery, useGetRecommendationsMutation } from '../features/api/apiSlice';
import { Loader, Alert } from '../components/Loader';

const STEPS = [
  { key: 'select', title: 'Zgjidh deri në 3 parfume që pëlqen', sub: 'Këto na ndihmojnë të kuptojmë shijen tënde.' },
  {
    key: 'scentType',
    title: 'Preferon aroma të ëmbla apo të freskëta?',
    sub: 'Zgjidh prirjen tënde kryesore.',
    options: ['E ëmbël', 'E freskët'],
  },
  {
    key: 'favoriteNotes',
    title: 'Cilat nota aromatike të tërheqin më shumë?',
    sub: 'Mund të zgjedhësh disa.',
    multi: true,
    options: ['Floral', 'Oriental', 'Woody', 'Citrus', 'Vanilla', 'Musk', 'Amber', 'Fresh'],
  },
  {
    key: 'occasion',
    title: 'Për cilin rast e dëshiron parfumin?',
    sub: '',
    options: ['Ditor', 'Mbrëmje', 'Evente speciale'],
  },
  {
    key: 'strength',
    title: 'Sa i fortë preferon të jetë parfumi?',
    sub: '',
    options: ['Leht', 'Mesatar', 'I fortë'],
  },
  {
    key: 'budget',
    title: 'Cili është buxheti yt?',
    sub: '',
    options: ['Ekonomik', 'Mesatar', 'Premium'],
  },
  {
    key: 'longevity',
    title: 'Sa gjatë duhet të zgjasë parfumi?',
    sub: 'Kohëzgjatja (longevity).',
    options: ['4-6 orë', '6-12 orë', '12+ orë'],
  },
  {
    key: 'mood',
    title: 'Si dua të ndihem?',
    sub: 'Zgjidh gjendjen emocionale.',
    options: ['Elegant', 'Seductive', 'Clean', 'Confident', 'Soft'],
  },
  {
    key: 'season',
    title: 'Për cilin sezon?',
    sub: '',
    options: ['Pranverë', 'Verë', 'Vjeshtë', 'Dimër'],
  },
];

export default function QuizPage() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState({ favoriteNotes: [] });
  const [selected, setSelected] = useState([]);
  const [err, setErr] = useState('');
  const navigate = useNavigate();

  const { data: perfumes, isLoading } = useGetPerfumesQuery();
  const [getRecommendations, { isLoading: recommending }] = useGetRecommendationsMutation();

  const current = STEPS[step];
  const progress = ((step + 1) / STEPS.length) * 100;

  const toggleSelect = (id) => {
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : prev.length < 3 ? [...prev, id] : prev
    );
  };

  const pickOption = (opt) => {
    if (current.multi) {
      const arr = answers[current.key] || [];
      setAnswers({
        ...answers,
        [current.key]: arr.includes(opt) ? arr.filter((x) => x !== opt) : [...arr, opt],
      });
    } else {
      setAnswers({ ...answers, [current.key]: opt });
    }
  };

  const isSelected = (opt) => {
    if (current.multi) return (answers[current.key] || []).includes(opt);
    return answers[current.key] === opt;
  };

  const next = async () => {
    setErr('');
    if (step < STEPS.length - 1) {
      setStep(step + 1);
      return;
    }
    // Hapi i fundit -> dërgo te motori i rekomandimeve
    try {
      const result = await getRecommendations({
        selectedPerfumeIds: selected,
        answers,
      }).unwrap();
      navigate('/recommendations', { state: result });
    } catch (e) {
      if (e?.status === 401) {
        setErr('Duhet të jesh i loguar për të marrë rekomandime. Hyr ose regjistrohu.');
      } else {
        setErr(e?.data?.message || 'Gabim gjatë gjenerimit të rekomandimeve');
      }
    }
  };

  return (
    <div className="container">
      <div className="quiz-card">
        <div className="progress">
          <div style={{ width: `${progress}%` }} />
        </div>
        <div className="q-title">{current.title}</div>
        {current.sub && <div className="q-sub">{current.sub}</div>}
        {err && <Alert>{err}</Alert>}

        {current.key === 'select' ? (
          isLoading ? (
            <Loader />
          ) : (
            <div className="select-perfume-grid">
              {(perfumes || []).map((p) => (
                <div
                  key={p._id}
                  className={`mini-perfume ${selected.includes(p._id) ? 'sel' : ''}`}
                  onClick={() => toggleSelect(p._id)}
                >
                  <div className="e">🧴</div>
                  <strong style={{ fontSize: '0.9rem' }}>{p.name}</strong>
                  <div style={{ color: 'var(--muted)', fontSize: '0.78rem' }}>{p.brand}</div>
                </div>
              ))}
            </div>
          )
        ) : (
          <div className="options">
            {current.options.map((opt) => (
              <div
                key={opt}
                className={`option ${isSelected(opt) ? 'sel' : ''}`}
                onClick={() => pickOption(opt)}
              >
                {opt}
              </div>
            ))}
          </div>
        )}

        <div className="quiz-nav">
          <button
            className="btn btn-ghost"
            onClick={() => setStep((s) => Math.max(0, s - 1))}
            disabled={step === 0}
          >
            ← Prapa
          </button>
          <button className="btn btn-primary" onClick={next} disabled={recommending}>
            {step === STEPS.length - 1
              ? recommending
                ? 'Duke analizuar...'
                : 'Merr rekomandimet ✨'
              : 'Vazhdo →'}
          </button>
        </div>
      </div>
    </div>
  );
}
