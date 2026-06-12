import Perfume from '../models/Perfume.js';

// @desc    Merr të gjitha parfumet (me kërkim/filtër opsional)
// @route   GET /api/perfumes?keyword=&family=
// @access  Publik
export const getPerfumes = async (req, res, next) => {
  try {
    const { keyword, family } = req.query;
    const filter = {};
    if (keyword) {
      filter.$or = [
        { name: { $regex: keyword, $options: 'i' } },
        { brand: { $regex: keyword, $options: 'i' } },
      ];
    }
    if (family) filter.family = family;

    const perfumes = await Perfume.find(filter).sort({ createdAt: -1 });
    res.json(perfumes);
  } catch (err) {
    next(err);
  }
};

// @desc    Merr një parfum sipas ID
// @route   GET /api/perfumes/:id
// @access  Publik
export const getPerfumeById = async (req, res, next) => {
  try {
    const perfume = await Perfume.findById(req.params.id);
    if (!perfume) {
      res.status(404);
      throw new Error('Parfumi nuk u gjet');
    }
    res.json(perfume);
  } catch (err) {
    next(err);
  }
};

// @desc    Krijon një parfum të ri
// @route   POST /api/perfumes
// @access  Privat / Admin
export const createPerfume = async (req, res, next) => {
  try {
    const perfume = new Perfume({ ...req.body, createdBy: req.user._id });
    const created = await perfume.save();
    res.status(201).json(created);
  } catch (err) {
    next(err);
  }
};

// @desc    Përditëson një parfum ekzistues
// @route   PUT /api/perfumes/:id
// @access  Privat / Admin
export const updatePerfume = async (req, res, next) => {
  try {
    const perfume = await Perfume.findById(req.params.id);
    if (!perfume) {
      res.status(404);
      throw new Error('Parfumi nuk u gjet');
    }
    Object.assign(perfume, req.body);
    const updated = await perfume.save();
    res.json(updated);
  } catch (err) {
    next(err);
  }
};

// @desc    Fshin një parfum
// @route   DELETE /api/perfumes/:id
// @access  Privat / Admin
export const deletePerfume = async (req, res, next) => {
  try {
    const perfume = await Perfume.findById(req.params.id);
    if (!perfume) {
      res.status(404);
      throw new Error('Parfumi nuk u gjet');
    }
    await perfume.deleteOne();
    res.json({ message: 'Parfumi u fshi me sukses' });
  } catch (err) {
    next(err);
  }
};

// @desc    Shton një vlerësim/koment për një parfum
// @route   POST /api/perfumes/:id/reviews
// @access  Privat
export const addReview = async (req, res, next) => {
  try {
    const { rating, comment } = req.body;
    const perfume = await Perfume.findById(req.params.id);
    if (!perfume) {
      res.status(404);
      throw new Error('Parfumi nuk u gjet');
    }

    const already = perfume.reviews.find((r) => String(r.user) === String(req.user._id));
    if (already) {
      res.status(400);
      throw new Error('E ke vlerësuar tashmë këtë parfum');
    }

    perfume.reviews.push({
      user: req.user._id,
      name: req.user.name,
      rating: Number(rating),
      comment,
    });
    perfume.numReviews = perfume.reviews.length;
    perfume.ratingAvg =
      perfume.reviews.reduce((acc, r) => acc + r.rating, 0) / perfume.reviews.length;

    await perfume.save();
    res.status(201).json({ message: 'Vlerësimi u shtua', reviews: perfume.reviews });
  } catch (err) {
    next(err);
  }
};
