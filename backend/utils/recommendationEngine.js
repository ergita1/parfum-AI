
const WEIGHTS = {
  notes: 30, 
  family: 15, 
  mood: 15, 
  season: 10, 
  occasion: 10, 
  strength: 8, 
  longevity: 7, 
  budget: 5, 
};

const TOTAL_WEIGHT = Object.values(WEIGHTS).reduce((a, b) => a + b, 0);

const norm = (s) => String(s || '').trim().toLowerCase();

const overlapRatio = (wanted, have) => {
  if (!wanted || wanted.length === 0) return 0.5; 
  const haveSet = new Set(have.map(norm));
  const hits = wanted.filter((w) => haveSet.has(norm(w))).length;
  return hits / wanted.length;
};

const buildPreferredNotes = (answers, favoritePerfumes) => {
  const fromAnswers = answers.favoriteNotes || [];
  const fromFavorites = [];
  favoritePerfumes.forEach((p) => {
    fromFavorites.push(...(p.accords || []));
    fromFavorites.push(...(p.topNotes || []));
    fromFavorites.push(...(p.middleNotes || []));
    fromFavorites.push(...(p.baseNotes || []));
  });

  return [...new Set([...fromAnswers, ...fromFavorites].map((n) => n))];
};


export const scorePerfume = (perfume, answers, preferredNotes) => {
  let weighted = 0;
  const breakdown = {};

  const perfumeNotes = [
    ...(perfume.accords || []),
    ...(perfume.topNotes || []),
    ...(perfume.middleNotes || []),
    ...(perfume.baseNotes || []),
  ];
  const notesScore = overlapRatio(preferredNotes, perfumeNotes);
  breakdown.notes = notesScore;
  weighted += notesScore * WEIGHTS.notes;

   const wantedFamilies = [];
  if (answers.scentType === 'E ëmbël') wantedFamilies.push('Sweet', 'Oriental', 'Vanilla');
  if (answers.scentType === 'E freskët') wantedFamilies.push('Fresh', 'Citrus', 'Aquatic');
  if (Array.isArray(answers.families)) wantedFamilies.push(...answers.families);
  const familyScore = overlapRatio(wantedFamilies, perfume.family);
  breakdown.family = familyScore;
  weighted += familyScore * WEIGHTS.family;

  const moodScore = answers.mood
    ? perfume.moods?.map(norm).includes(norm(answers.mood))
      ? 1
      : 0
    : 0.5;
  breakdown.mood = moodScore;
  weighted += moodScore * WEIGHTS.mood;

  // 4) Sezoni
  const seasonScore = answers.season
    ? perfume.season?.map(norm).includes(norm(answers.season))
      ? 1
      : 0.2
    : 0.5;
  breakdown.season = seasonScore;
  weighted += seasonScore * WEIGHTS.season;

  // 5) Rasti i përdorimit
  const occasionScore = answers.occasion
    ? perfume.occasion?.map(norm).includes(norm(answers.occasion))
      ? 1
      : 0.3
    : 0.5;
  breakdown.occasion = occasionScore;
  weighted += occasionScore * WEIGHTS.occasion;

  // 6) Intensiteti
  const strengthScore = answers.strength
    ? norm(perfume.strength) === norm(answers.strength)
      ? 1
      : 0.4
    : 0.5;
  breakdown.strength = strengthScore;
  weighted += strengthScore * WEIGHTS.strength;

  // 7) Kohëzgjatja (longevity) — krahasim me intervalet e kuizit
  let longevityScore = 0.5;
  if (answers.longevity) {
    const h = perfume.longevityHours || 0;
    if (answers.longevity === '4-6 orë') longevityScore = h >= 4 && h <= 7 ? 1 : 0.4;
    else if (answers.longevity === '6-12 orë') longevityScore = h >= 6 && h <= 12 ? 1 : 0.4;
    else if (answers.longevity === '12+ orë') longevityScore = h >= 12 ? 1 : 0.3;
  }
  breakdown.longevity = longevityScore;
  weighted += longevityScore * WEIGHTS.longevity;

  // 8) Buxheti
  let budgetScore = 0.5;
  if (answers.budget) {
    const price = perfume.price || 0;
    if (answers.budget === 'Ekonomik') budgetScore = price <= 60 ? 1 : 0.3;
    else if (answers.budget === 'Mesatar') budgetScore = price > 60 && price <= 120 ? 1 : 0.5;
    else if (answers.budget === 'Premium') budgetScore = price > 120 ? 1 : 0.5;
  }
  breakdown.budget = budgetScore;
  weighted += budgetScore * WEIGHTS.budget;

  const score = Math.round((weighted / TOTAL_WEIGHT) * 100);
  return { score, breakdown };
};


export const buildPersonalDescription = (answers, topPerfume) => {
  const moodMap = {
    Elegant: 'aroma elegante, të rafinuara dhe me prezencë të qëndrueshme',
    Seductive: 'aroma sensuale, të ngrohta dhe intriguese',
    Clean: 'aroma të freskëta, minimaliste dhe të pastra',
    Confident: 'aroma të forta, të sigurta dhe me projeksion të lartë',
    Soft: 'aroma të buta, komode dhe delikate',
  };
  const moodText = moodMap[answers.mood] || 'aroma të balancuara dhe të personalizuara';
  const notes = (answers.favoriteNotes || []).slice(0, 3).join(', ') || 'nota harmonike';
  return (
    `Ti je një person që pëlqen ${moodText}. Preferencat e tua tregojnë se ` +
    `tërhiqesh nga parfumet me nota ${notes}, të cilat krijojnë një prezencë ` +
    `të dallueshme dhe të personalizuar. Parfumi që të përshtatet më shumë për ` +
    `ty është "${topPerfume.name}" nga ${topPerfume.brand}.`
  );
};

export const recommendPerfumes = (perfumes, answers = {}, favoritePerfumes = [], limit = 6) => {
  const preferredNotes = buildPreferredNotes(answers, favoritePerfumes);
  const favoriteIds = new Set(favoritePerfumes.map((p) => String(p._id)));

  const scored = perfumes
    .filter((p) => !favoriteIds.has(String(p._id))) // mos rekomando ato që u zgjodhën
    .map((p) => {
      const { score, breakdown } = scorePerfume(p, answers, preferredNotes);
      return { perfume: p, matchScore: score, breakdown };
    })
    .sort((a, b) => b.matchScore - a.matchScore)
    .slice(0, limit);

  const description = scored.length
    ? buildPersonalDescription(answers, scored[0].perfume)
    : 'Nuk u gjet asnjë parfum që përputhet me preferencat e dhëna.';

  return { recommendations: scored, description, preferredNotes };
};
