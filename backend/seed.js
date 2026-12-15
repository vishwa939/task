import 'dotenv/config';
import dns from 'dns';
import mongoose from 'mongoose';
import User from './modules/auth/user.model.js';

dns.setServers(['8.8.8.8', '1.1.1.1']);

const seedAdmin = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    const adminEmail = 'admin@gmail.com';
    const existingAdmin = await User.findOne({ email: adminEmail });

    if (existingAdmin) {
      console.log('Admin user already exists:', adminEmail);
    } else {
      await User.create({
        name: 'System Admin',
        email: adminEmail,
        password: '12341234',
        role: 'admin',
      });
      console.log('Default admin created:', adminEmail, '/ 12341234');
    }

    await mongoose.disconnect();
    process.exit(0);
  } catch (error) {
    console.error('Seed failed:', error.message);
    process.exit(1);
  }
};

seedAdmin();
