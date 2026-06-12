import Perfume from '../models/Perfume.js';
import User from '../models/User.js';
import { recommendPerfumes } from '../utils/recommendationEngine.js';

// @desc    Gjeneron rekomandime të personalizuara bazuar në kuiz + të preferuarat
// @route   POST /api/recommendations
// @access  Privat
// body: { selectedPerfumeIds: [..], answers: {..} }
export const getRecommendations = async (req, res, next) => {
  try {
    const { selectedPerfumeIds = [], answers = {} } = req.body;

    // Marrim të gjitha parfumet e koleksionit
    const allPerfumes = await Perfume.find({}).lean();

    // Marrim parfumet e zgjedhura si të preferuara (deri në 3)
    const favoritePerfumes = allPerfumes.filter((p) =>
      selectedPerfumeIds.map(String).includes(String(p._id))
    );

    // Thirrim motorin inteligjent të rekomandimeve
    const result = recommendPerfumes(allPerfumes, answers, favoritePerfumes, 6);

    // Ruajmë profilin aromatik te përdoruesi për përdorim të ardhshëm
    await User.findByIdAndUpdate(req.user._id, {
      scentProfile: { answers, selectedPerfumeIds, updatedAt: new Date() },
    });

    res.json(result);
  } catch (err) {
    next(err);
  }
};
