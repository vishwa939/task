import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUp, CheckCircle2, CheckSquare, Mail } from 'lucide-react';
import { useToast } from '../context/ToastContext';

const Footer = () => {
  const { showToast } = useToast();
  const [email, setEmail] = useState('');
  const [emailError, setEmailError] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email.trim() || !/\S+@\S+\.\S+/.test(email)) {
      setEmailError('Please enter a valid email address');
      return;
    }
    setEmailError('');
    setSubscribed(true);
    showToast('Subscribed to TaskFlow updates!');
    setEmail('');
    setTimeout(() => setSubscribed(false), 3500);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4">
            <Link to="/" className="inline-flex items-center gap-2 text-lg font-bold text-slate-900">
              <CheckSquare className="h-6 w-6 text-indigo-600" />
              <span>TaskFlow</span>
            </Link>
            <p className="text-sm leading-relaxed text-slate-600">
              Organize your daily work, track priorities, and stay on top of deadlines with a clean,
              role-based workspace.
            </p>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-900">
              Product
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-600">
              <li>
                <Link to="/" className="transition hover:text-indigo-600">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="transition hover:text-indigo-600">
                  About TaskFlow
                </Link>
              </li>
              <li>
                <Link to="/dashboard" className="transition hover:text-indigo-600">
                  User Dashboard
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-900">
              Account
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-600">
              <li>
                <Link to="/login" className="transition hover:text-indigo-600">
                  Sign In
                </Link>
              </li>
              <li>
                <Link to="/register" className="transition hover:text-indigo-600">
                  Create Account
                </Link>
              </li>
              <li>
                <Link to="/admin" className="transition hover:text-indigo-600">
                  Admin Panel
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-900">
              Stay Updated
            </h3>
            <p className="mt-4 text-sm text-slate-600">
              Get productivity tips and TaskFlow updates.
            </p>
            <form onSubmit={handleSubscribe} className="mt-3 flex gap-2">
              <div className="relative flex-1">
                <Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full rounded-lg border border-slate-300 py-2 pl-9 pr-3 text-sm focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-200"
                />
              </div>
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                type="submit"
                className="rounded-lg bg-indigo-600 px-3.5 py-2 text-sm font-semibold text-white transition hover:bg-indigo-700"
              >
                Join
              </motion.button>
            </form>
            {emailError && <p className="mt-1.5 text-xs text-red-600">{emailError}</p>}
            {subscribed && (
              <p className="mt-2 inline-flex items-center gap-1 text-xs font-medium text-emerald-600">
                <CheckCircle2 className="h-3.5 w-3.5" />
                <span>Thanks for subscribing!</span>
              </p>
            )}
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-4 border-t border-slate-200 pt-5 sm:flex-row">
          <p className="text-xs text-slate-500">
            © {new Date().getFullYear()} TaskFlow. Built for productivity.
          </p>

          <motion.button
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.95 }}
            onClick={scrollToTop}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 shadow-sm transition hover:bg-slate-50"
          >
            <ArrowUp className="h-3.5 w-3.5" />
            <span>Back to top</span>
          </motion.button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
