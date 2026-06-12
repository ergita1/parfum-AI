import dotenv from 'dotenv';
import connectDB from './config/db.js';
import User from './models/User.js';
import Perfume from './models/Perfume.js';
import perfumes from './data/perfumes.js';

dotenv.config();



const importData = async () => {
  try {
    await connectDB();
    await Perfume.deleteMany();
    await User.deleteMany();

        const admin = await User.create({
      name: 'Administratori',
      email: 'admin@parfumai.com',
      password: 'admin123',
      isAdmin: true,
    });
    await User.create({
      name: 'Përdorues Demo',
      email: 'demo@parfumai.com',
      password: 'demo123',
    });

    const sample = perfumes.map((p) => ({ ...p, createdBy: admin._id }));
    await Perfume.insertMany(sample);

    console.log('Te dhenat u importuan me sukses!');
    process.exit();
  } catch (error) {
    console.error(`Gabim: ${error.message}`);
    process.exit(1);
  }
};

const destroyData = async () => {
  try {
    await connectDB();
    await Perfume.deleteMany();
    await User.deleteMany();
    console.log('Te dhenat u fshine!');
    process.exit();
  } catch (error) {
    console.error(`Gabim: ${error.message}`);
    process.exit(1);
  }
};

if (process.argv[2] === '-d') {
  destroyData();
} else {
  importData();
}
