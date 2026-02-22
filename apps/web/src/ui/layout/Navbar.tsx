import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Logo } from '../brand/Logo';
import { ThemeToggle } from '../theme/ThemeToggle';

export function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();

  const handleRunScan = () => {
    if (location.pathname === '/') {
      const el = document.getElementById('scanner-section');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    navigate('/');
    setTimeout(() => {
      const el = document.getElementById('scanner-section');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };

  const linkClass = (path: string) =>
    `text-sm font-medium transition-colors ${
      location.pathname === path
        ? 'text-blue-600 dark:text-blue-400'
        : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100'
    }`;

  return (
    <nav className="sticky top-0 z-50 bg-white/80 dark:bg-zinc-950/80 backdrop-blur-md border-b border-zinc-200 dark:border-zinc-800">
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center gap-2.5 hover:opacity-80 transition-opacity">
            <Logo className="w-8 h-8" />
            <span className="text-lg font-bold text-zinc-900 dark:text-zinc-100 tracking-tight">
              SecCheck
            </span>
          </Link>

          <div className="flex items-center gap-8">
            <Link to="/" className={linkClass('/')}>Home</Link>
            <Link to="/pricing" className={linkClass('/pricing')}>Pricing</Link>
            <Link to="/faq" className={linkClass('/faq')}>FAQ</Link>

            <ThemeToggle />

            <button
              onClick={handleRunScan}
              className="px-5 py-2 bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white text-sm font-semibold rounded-xl transition-all duration-200 shadow-sm hover:shadow-md"
            >
              Run Scan
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}
