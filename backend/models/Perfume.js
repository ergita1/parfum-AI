import mongoose from 'mongoose';

const reviewSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    name: { type: String, required: true },
    rating: { type: Number, required: true, min: 1, max: 5 },
    comment: { type: String, required: true, trim: true },
  },
  { timestamps: true }
);

const perfumeSchema = new mongoose.Schema(
  {
    name: { type: String, required: [true, 'Emri i parfumit është i detyrueshëm'], trim: true },
    brand: { type: String, required: [true, 'Brandi është i detyrueshëm'], trim: true },
    description: { type: String, default: '' },
    imageUrl: { type: String, default: '' },

    family: { type: [String], default: [] },

    topNotes: { type: [String], default: [] },
    middleNotes: { type: [String], default: [] },
    baseNotes: { type: [String], default: [] },

    accords: { type: [String], default: [] },

    gender: {
      type: String,
      enum: ['Unisex', 'Femra', 'Meshkuj'],
      default: 'Unisex',
    },

    season: { type: [String], default: [] },

    occasion: { type: [String], default: [] },

    strength: { type: String, enum: ['Leht', 'Mesatar', 'I fortë'], default: 'Mesatar' },

    longevityHours: { type: Number, default: 6 },

    projection: { type: String, enum: ['E ulët', 'Mesatare', 'E lartë'], default: 'Mesatare' },

    moods: { type: [String], default: [] },

    price: { type: Number, default: 0 },

    reviews: [reviewSchema],
    ratingAvg: { type: Number, default: 0 },
    numReviews: { type: Number, default: 0 },

    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  },
  { timestamps: true }
);

const Perfume = mongoose.model('Perfume', perfumeSchema);
export default Perfume;
