import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Lock, Search, ShieldCheck } from 'lucide-react';
import PublicNavbar from '../../../shared/components/PublicNavbar';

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
    <div className="min-h-screen bg-slate-50">
      <PublicNavbar />

      <main>
        <section className="mx-auto max-w-6xl px-4 py-20 text-center sm:px-6 lg:py-28">
          <span className="inline-flex items-center rounded-full bg-indigo-50 px-3.5 py-1 text-xs font-semibold uppercase tracking-wide text-indigo-700 ring-1 ring-indigo-200">
            MERN Stack • Modular Monolith
          </span>
          <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
            Organize your work with <span className="text-indigo-600">TaskFlow</span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-slate-600">
            A clean, responsive Task Management System built with React, Tailwind CSS, Node.js,
            Express, and MongoDB—featuring role-based access for Users and Admins.
          </p>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/login"
              className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-6 py-3 text-base font-semibold text-white shadow-sm transition hover:bg-indigo-700"
            >
              <span>Get Started</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/about"
              className="rounded-xl border border-slate-300 bg-white px-6 py-3 text-base font-semibold text-slate-700 transition hover:bg-slate-50"
            >
              Learn More
            </Link>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-4 pb-20 sm:px-6">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:shadow-md"
              >
                <item.icon className="h-8 w-8 text-indigo-600" />
                <h3 className="mt-4 text-lg font-semibold text-slate-900">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
};

export default HomePage;
