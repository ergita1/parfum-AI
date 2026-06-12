import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Emri është i detyrueshëm'],
      trim: true,
    },
    email: {
      type: String,
      required: [true, 'Email-i është i detyrueshëm'],
      unique: true,
      lowercase: true,
      trim: true,
      match: [/^\S+@\S+\.\S+$/, 'Email-i nuk është i vlefshëm'],
    },
    password: {
      type: String,
      required: [true, 'Fjalëkalimi është i detyrueshëm'],
      minlength: [6, 'Fjalëkalimi duhet të ketë të paktën 6 karaktere'],
      select: false, 
    },
    isAdmin: {
      type: Boolean,
      default: false,
    },
    
    favorites: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Perfume',
      },
    ],
   
    scentProfile: {
      type: Object,
      default: null,
    },
  },
  { timestamps: true }
);


userSchema.pre('save', async function (next) {
  if (!this.isModified('password')) return next();
  const salt = await bcrypt.genSalt(10); 
  this.password = await bcrypt.hash(this.password, salt);
  next();
});

userSchema.methods.matchPassword = async function (enteredPassword) {
  return bcrypt.compare(enteredPassword, this.password);
};

const User = mongoose.model('User', userSchema);
export default User;
