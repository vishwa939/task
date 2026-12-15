import 'dotenv/config';
import dns from 'dns';
import mongoose from 'mongoose';
import User from './modules/auth/user.model.js';
import Task from './modules/tasks/task.model.js';

dns.setServers(['8.8.8.8', '1.1.1.1']);

const demoTasksTemplate = [
  {
    title: 'Prepare project presentation',
    description: 'Create slides covering architecture, RBAC, and live demo flow.',
    daysOffset: 2,
    priority: 'High',
    status: 'Pending',
  },
  {
    title: 'Review REST API endpoints',
    description: 'Verify all auth, task, and admin routes with express-validator.',
    daysOffset: -1,
    priority: 'High',
    status: 'Pending',
  },
  {
    title: 'Update MongoDB indexes',
    description: 'Ensure compound index on user and status is active.',
    daysOffset: -3,
    priority: 'Medium',
    status: 'Completed',
  },
  {
    title: 'Test responsive mobile layout',
    description: 'Check dashboard KPI cards and modals on mobile viewport.',
    daysOffset: 5,
    priority: 'Low',
    status: 'Pending',
  },
  {
    title: 'Export weekly task report',
    description: 'Download CSV of completed tasks for team review.',
    daysOffset: -2,
    priority: 'Medium',
    status: 'Completed',
  },
  {
    title: 'Clean up old drafts',
    description: 'Archive or delete outdated task entries.',
    daysOffset: 7,
    priority: 'Low',
    status: 'Completed',
  },
  {
    title: 'Configure environment variables',
    description: 'Double-check .env settings for frontend and backend.',
    daysOffset: 1,
    priority: 'High',
    status: 'Pending',
  },
];

const seedDatabase = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    // 1. Ensure Admin exists
    const adminEmail = 'admin@gmail.com';
    const existingAdmin = await User.findOne({ email: adminEmail });
    if (!existingAdmin) {
      await User.create({
        name: 'System Admin',
        email: adminEmail,
        password: '12341234',
        role: 'admin',
      });
      console.log('Default admin created:', adminEmail, '/ 12341234');
    } else {
      console.log('Admin user already exists:', adminEmail);
    }

    // 2. Seed 10 Demo Users & Tasks
    const demoNames = [
      'Aarav Sharma',
      'Priya Patel',
      'Rohan Verma',
      'Sneha Iyer',
      'Vikram Singh',
      'Ananya Gupta',
      'Karan Mehta',
      'Neha Joshi',
      'Arjun Nair',
      'Pooja Reddy',
    ];

    for (let i = 0; i < 10; i++) {
      const email = `user${i + 1}@gmail.com`;
      let user = await User.findOne({ email });

      if (!user) {
        user = await User.create({
          name: demoNames[i],
          email,
          password: '123456',
          role: 'user',
        });
      }

      const existingCount = await Task.countDocuments({ user: user._id });
      if (existingCount === 0) {
        const tasksToCreate = demoTasksTemplate.map((t, idx) => {
          const dueDate = new Date();
          dueDate.setDate(dueDate.getDate() + t.daysOffset + (i % 3));
          return {
            title: `${t.title} (#${i + 1})`,
            description: t.description,
            dueDate,
            priority: t.priority,
            status: (idx + i) % 2 === 0 ? t.status : t.status === 'Pending' ? 'Completed' : 'Pending',
            user: user._id,
          };
        });
        await Task.insertMany(tasksToCreate);
      }
    }

    console.log('Seeded 10 demo users (user1@gmail.com .. user10@gmail.com / 123456) with tasks!');
    await mongoose.disconnect();
    process.exit(0);
  } catch (error) {
    console.error('Seed failed:', error.message);
    process.exit(1);
  }
};

seedDatabase();
