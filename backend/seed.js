import 'dotenv/config';
import mongoose from 'mongoose';
import User from './modules/auth/user.model.js';

const seedAdmin = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    const adminEmail = 'admin@taskflow.com';
    const existingAdmin = await User.findOne({ email: adminEmail });

    if (existingAdmin) {
      console.log('Admin user already exists:', adminEmail);
    } else {
      await User.create({
        name: 'System Admin',
        email: adminEmail,
        password: 'Admin@123',
        role: 'admin',
      });
      console.log('Default admin created:', adminEmail, '/ Admin@123');
    }

    await mongoose.disconnect();
    process.exit(0);
  } catch (error) {
    console.error('Seed failed:', error.message);
    process.exit(1);
  }
};

seedAdmin();
