import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ScanForm } from '../components/ScanForm';

function HomePage() {
  const [lookupInput, setLookupInput] = useState('');
  const navigate = useNavigate();

  const handleLookup = () => {
    const input = lookupInput.trim();
    if (!input) return;

    // Support pasting full URL like /scan/abc123 or just the ID
    const match = input.match(/\/scan\/([a-zA-Z0-9]+)/);
    const scanId = match ? match[1] : input;
    navigate(`/scan/${scanId}`);
  };

  return (
    <div className="max-w-6xl mx-auto px-6 lg:px-8">
      {/* Hero */}
      <div className="text-center py-16 lg:py-24">
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-zinc-900 dark:text-zinc-100 tracking-tight leading-tight mb-6">
          Instant Website
          <br />
          <span className="text-blue-600 dark:text-blue-400">Security Check</span>
        </h1>
        <p className="text-lg text-zinc-500 dark:text-zinc-400 max-w-xl mx-auto mb-12">
          Scan any website for common security vulnerabilities. Fast, safe,
          and non-invasive. Get results in seconds.
        </p>

        {/* Scanner section */}
        <div id="scanner-section" className="max-w-2xl mx-auto mb-12">
          <ScanForm />
        </div>
      </div>

      {/* Lookup section */}
      <div className="max-w-2xl mx-auto mb-16">
        <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-3xl p-8">
          <p className="text-zinc-500 dark:text-zinc-400 text-sm mb-4 text-center">
            Already have a scan link or ID?
          </p>
          <div className="flex flex-col sm:flex-row gap-3">
            <input
              type="text"
              value={lookupInput}
              onChange={(e) => setLookupInput(e.target.value)}
              placeholder="Paste scan ID or URL (e.g. /scan/abc123)"
              className="flex-1 px-5 py-3 bg-zinc-100 dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100 rounded-xl border border-zinc-200 dark:border-zinc-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent placeholder:text-zinc-400 dark:placeholder:text-zinc-500 text-sm"
              onKeyDown={(e) => {
                if (e.key === 'Enter') handleLookup();
              }}
            />
            <button
              onClick={handleLookup}
              disabled={!lookupInput.trim()}
              className="px-6 py-3 bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900 hover:bg-zinc-800 dark:hover:bg-zinc-200 disabled:bg-zinc-300 dark:disabled:bg-zinc-700 disabled:text-zinc-500 disabled:cursor-not-allowed font-semibold rounded-xl transition-all duration-200 text-sm"
            >
              View Results
            </button>
          </div>
        </div>
      </div>

      {/* Features grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16 lg:mb-24">
        <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-3xl p-8 text-center">
          <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/30 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <svg className="w-6 h-6 text-blue-600 dark:text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
            </svg>
          </div>
          <h3 className="font-semibold text-zinc-900 dark:text-zinc-100 mb-2">Fast Scanning</h3>
          <p className="text-sm text-zinc-500 dark:text-zinc-400">
            Results in seconds. 14 security checks run in parallel for maximum speed.
          </p>
        </div>
        <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-3xl p-8 text-center">
          <div className="w-12 h-12 bg-green-100 dark:bg-green-900/30 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <svg className="w-6 h-6 text-green-600 dark:text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
            </svg>
          </div>
          <h3 className="font-semibold text-zinc-900 dark:text-zinc-100 mb-2">Non-Invasive</h3>
          <p className="text-sm text-zinc-500 dark:text-zinc-400">
            Safe, public checks only. No payload injection or destructive testing.
          </p>
        </div>
        <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-3xl p-8 text-center">
          <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900/30 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <svg className="w-6 h-6 text-purple-600 dark:text-purple-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
            </svg>
          </div>
          <h3 className="font-semibold text-zinc-900 dark:text-zinc-100 mb-2">PDF Reports</h3>
          <p className="text-sm text-zinc-500 dark:text-zinc-400">
            Download professional PDF reports. Share scan results with your team.
          </p>
        </div>
      </div>
    </div>
  );
}

export default HomePage;
