import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle2, Lock, Search, ShieldCheck } from 'lucide-react';
import PublicNavbar from '../../../shared/components/PublicNavbar';
import Footer from '../../../shared/components/Footer';

const HomePage = () => {
  const features = [
    {
      icon: CheckCircle2,
      title: 'Full Task Lifecycle',
      desc: 'Create, edit, delete, and toggle task status between Pending and Completed with due dates and priority levels.',
    },
    {
      icon: Search,
      title: 'Instant Search & Filters',
      desc: 'Filter tasks by Pending or Completed status, priority, and keyword search in real time.',
    },
    {
      icon: ShieldCheck,
      title: 'Role-Based Dashboards',
      desc: 'Dedicated User Panel for personal productivity and Admin Panel to monitor users and their tasks.',
    },
    {
      icon: Lock,
      title: 'Secure by Design',
      desc: 'JWT authentication, bcrypt password hashing, express-validator, and owner-scoped MongoDB queries.',
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50 bg-[radial-gradient(#e2e8f0_1px,transparent_1px)] [background-size:20px_20px]">
      <PublicNavbar />

      <main>
        <motion.section
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: 'easeOut' }}
          className="mx-auto max-w-6xl px-4 pt-16 pb-12 text-center sm:px-6 lg:pt-24"
        >
          <span className="inline-flex items-center rounded-full bg-indigo-50 px-3.5 py-1 text-xs font-semibold uppercase tracking-wide text-indigo-700 ring-1 ring-indigo-200">
            Smart Task Management • Built for Productivity
          </span>
          <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
            Organize your work with <span className="text-indigo-600">TaskFlow</span>
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-lg text-slate-600">
            A clean, responsive Task Management System built with React, Tailwind CSS, Node.js,
            Express, and MongoDB—featuring role-based access for Users and Admins.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/login"
              className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-6 py-3 text-base font-semibold text-white shadow-sm transition hover:bg-indigo-700"
            >
              <span>Get Started</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/about"
              className="rounded-xl border border-slate-300 bg-white px-6 py-3 text-base font-semibold text-slate-700 shadow-sm transition hover:bg-slate-50"
            >
              Learn More
            </Link>
          </div>
        </motion.section>

        <section className="mx-auto max-w-6xl px-4 pb-12 sm:px-6">
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((item, idx) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: 0.1 + idx * 0.07 }}
                className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm transition hover:shadow-md"
              >
                <div className="inline-flex rounded-xl bg-indigo-50 p-2.5 text-indigo-600">
                  <item.icon className="h-6 w-6" />
                </div>
                <h3 className="mt-4 text-base font-semibold text-slate-900">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-5xl px-4 pb-20 sm:px-6">
          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-lg">
            <div className="flex items-center justify-between border-b border-slate-100 bg-slate-50 px-5 py-3">
              <div className="flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-red-400" />
                <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
              </div>
              <span className="text-xs font-medium text-slate-400">TaskFlow Dashboard Preview</span>
              <div className="w-10" />
            </div>
            <div className="grid gap-4 p-6 sm:grid-cols-3">
              <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4">
                <p className="text-xs font-medium text-slate-500">Total Tasks</p>
                <p className="mt-1 text-2xl font-bold text-slate-900">12</p>
              </div>
              <div className="rounded-xl border border-slate-200 bg-amber-50/60 p-4">
                <p className="text-xs font-medium text-amber-700">Pending</p>
                <p className="mt-1 text-2xl font-bold text-amber-600">5</p>
              </div>
              <div className="rounded-xl border border-slate-200 bg-emerald-50/60 p-4">
                <p className="text-xs font-medium text-emerald-700">Completed</p>
                <p className="mt-1 text-2xl font-bold text-emerald-600">7</p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default HomePage;
