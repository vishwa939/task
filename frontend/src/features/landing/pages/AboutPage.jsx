import PublicNavbar from '../../../shared/components/PublicNavbar';
import { Database, Layers, Server, Layout } from 'lucide-react';

const AboutPage = () => {
  const stack = [
    {
      icon: Layout,
      name: 'Frontend — React.js + Tailwind CSS',
      desc: 'Feature-based modular structure with React Router, Context API, Axios interceptors, and responsive Tailwind UI.',
    },
    {
      icon: Server,
      name: 'Backend — Node.js + Express.js',
      desc: 'ES Modules Modular Monolith with auth, tasks, and admin modules, express-validator, Helmet, CORS, and rate limiting.',
    },
    {
      icon: Database,
      name: 'Database — MongoDB + Mongoose',
      desc: 'Indexed Task and User schemas with bcrypt password hashing and aggregation pipelines for admin analytics.',
    },
    {
      icon: Layers,
      name: 'RBAC & Security',
      desc: 'JWT authentication with role-based route protection (User Panel & Admin Panel) and strict resource ownership checks.',
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50">
      <PublicNavbar />

      <main className="mx-auto max-w-4xl px-4 py-16 sm:px-6">
        <h1 className="text-3xl font-bold text-slate-900 sm:text-4xl">About TaskFlow</h1>
        <p className="mt-4 text-base leading-relaxed text-slate-600">
          TaskFlow is a full-stack MERN Task Management System designed with a clean Modular
          Monolith architecture. It separates public landing pages, authentication, user task
          management, and admin oversight into well-structured modules.
        </p>

        <div className="mt-10 grid gap-6 sm:grid-cols-2">
          {stack.map((item) => (
            <div key={item.name} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <item.icon className="h-7 w-7 text-indigo-600" />
              <h2 className="mt-4 text-lg font-semibold text-slate-900">{item.name}</h2>
              <p className="mt-2 text-sm text-slate-600">{item.desc}</p>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
};

export default AboutPage;
