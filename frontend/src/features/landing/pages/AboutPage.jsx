import { motion } from 'framer-motion';
import { CheckCircle2, Clock, ShieldCheck, Users } from 'lucide-react';
import PublicNavbar from '../../../shared/components/PublicNavbar';
import Footer from '../../../shared/components/Footer';

const AboutPage = () => {
  const pillars = [
    {
      icon: CheckCircle2,
      title: 'Stay Organized Every Day',
      desc: 'TaskFlow helps individuals capture tasks with clear titles, descriptions, due dates, and priority levels so nothing slips through the cracks.',
    },
    {
      icon: Clock,
      title: 'Track Progress Effortlessly',
      desc: 'Switch tasks between Pending and Completed in one click, spot overdue items immediately, and filter or sort your workload in seconds.',
    },
    {
      icon: Users,
      title: 'Built for Both Users & Admins',
      desc: 'Every team member gets a focused personal workspace, while administrators can monitor overall activity and inspect user task lists.',
    },
    {
      icon: ShieldCheck,
      title: 'Private & Reliable Workspace',
      desc: 'Your tasks stay private to your account with secure sign-in, password management, and instant CSV exports whenever you need a report.',
    },
  ];

  return (
    <div className="flex min-h-screen flex-col bg-slate-50">
      <PublicNavbar />

      <main className="mx-auto max-w-5xl flex-1 px-4 py-16 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
        >
          <h1 className="text-3xl font-bold text-slate-900 sm:text-4xl">About TaskFlow</h1>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-slate-600">
            TaskFlow is a modern task management platform built to bring clarity to your daily
            work. Whether you are managing personal deadlines or overseeing a team, TaskFlow keeps
            priorities visible, progress measurable, and workflows distraction-free.
          </p>
        </motion.div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2">
          {pillars.map((item, idx) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: idx * 0.08 }}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
            >
              <div className="inline-flex rounded-xl bg-indigo-50 p-2.5 text-indigo-600">
                <item.icon className="h-6 w-6" />
              </div>
              <h2 className="mt-4 text-lg font-semibold text-slate-900">{item.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default AboutPage;
