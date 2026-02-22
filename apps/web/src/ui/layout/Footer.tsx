import { Link } from 'react-router-dom';
import { Logo } from '../brand/Logo';

export function Footer() {
  return (
    <footer className="bg-white dark:bg-zinc-950 border-t border-zinc-200 dark:border-zinc-800 mt-auto">
      <div className="max-w-6xl mx-auto px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2.5 mb-3">
              <Logo className="w-6 h-6" />
              <span className="text-base font-bold text-zinc-900 dark:text-zinc-100 tracking-tight">
                SecCheck
              </span>
            </div>
            <p className="text-zinc-500 dark:text-zinc-500 text-sm leading-relaxed max-w-xs">
              Automated website security scanning. Fast, safe, and non-invasive checks for modern teams.
            </p>
          </div>

          <div>
            <h3 className="font-semibold text-zinc-900 dark:text-zinc-100 text-sm mb-3">Product</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100 text-sm transition-colors">
                  Scanner
                </Link>
              </li>
              <li>
                <Link to="/pricing" className="text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100 text-sm transition-colors">
                  Pricing
                </Link>
              </li>
              <li>
                <Link to="/faq" className="text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100 text-sm transition-colors">
                  FAQ
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-zinc-900 dark:text-zinc-100 text-sm mb-3">Legal</h3>
            <ul className="space-y-2">
              <li>
                <span className="text-zinc-400 text-sm">Privacy Policy</span>
              </li>
              <li>
                <span className="text-zinc-400 text-sm">Terms of Service</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-zinc-200 dark:border-zinc-800">
          <p className="text-center text-zinc-400 text-xs">
            &copy; {new Date().getFullYear()} SecCheck. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
