import User from '../models/User.js';
import Perfume from '../models/Perfume.js';
import generateToken from '../utils/generateToken.js';

export const registerUser = async (req, res, next) => {
  try {
    const { name, email, password } = req.body;

    const exists = await User.findOne({ email });
    if (exists) {
      res.status(400);
      throw new Error('Ky email eshte i regjistruar tashme');
    }

    const user = await User.create({ name, email, password });

    res.status(201).json({
      _id: user._id,
      name: user.name,
      email: user.email,
      isAdmin: user.isAdmin,
      token: generateToken(user._id),
    });
  } catch (err) {
    next(err);
  }
};

= async (req, res, next) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email }).select('+password');

    if (user && (await user.matchPassword(password))) {
      res.json({
        _id: user._id,
        name: user.name,
        email: user.email,
        isAdmin: user.isAdmin,
        token: generateToken(user._id),
      });
    } else {
      res.status(401);
      throw new Error('Email ose fjalekalim i pasakte');
    }
  } catch (err) {
    next(err);
  }
};

export const getProfile = async (req, res, next) => {
  try {
    const user = await User.findById(req.user._id).populate('favorites');
    if (!user) {
      res.status(404);
      throw new Error('Përdoruesi nuk u gjet');
    }
    res.json(user);
  } catch (err) {
    next(err);
  }
};

export const updateProfile = async (req, res, next) => {
  try {
    const user = await User.findById(req.user._id).select('+password');
    if (!user) {
      res.status(404);
      throw new Error('Përdoruesi nuk u gjet');
    }
    user.name = req.body.name || user.name;
    user.email = req.body.email || user.email;
    if (req.body.password) user.password = req.body.password;

    const updated = await user.save();
    res.json({
      _id: updated._id,
      name: updated.name,
      email: updated.email,
      isAdmin: updated.isAdmin,
      token: generateToken(updated._id),
    });
  } catch (err) {
    next(err);
  }
};

export const getFavorites = async (req, res, next) => {
  try {
    const user = await User.findById(req.user._id).populate('favorites');
    res.json(user.favorites);
  } catch (err) {
    next(err);
  }
};


export const toggleFavorite = async (req, res, next) => {
  try {
    const perfume = await Perfume.findById(req.params.id);
    if (!perfume) {
      res.status(404);
      throw new Error('Parfumi nuk u gjet');
    }
    const user = await User.findById(req.user._id);
    const idx = user.favorites.findIndex((f) => String(f) === String(perfume._id));
    if (idx >= 0) {
      user.favorites.splice(idx, 1); 
    } else {
      user.favorites.push(perfume._id); 
    }
    await user.save();
    const populated = await user.populate('favorites');
    res.json(populated.favorites);
  } catch (err) {
    next(err);
  }
};
