import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ApiClient } from '../services/api';

interface ScanFormProps {
  onScanCreated?: () => void;
}

export function ScanForm({ onScanCreated }: ScanFormProps) {
  const [url, setUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const { id } = await ApiClient.createScan({ url });
      onScanCreated?.();
      setUrl('');
      navigate(`/scan/${id}`);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to create scan');
    } finally {
      setLoading(false);
    }
  };

  const handleTryExample = () => {
    setUrl('https://example.com');
  };

  return (
    <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-3xl shadow-sm p-8">
      <form onSubmit={handleSubmit}>
        <div className="flex flex-col sm:flex-row gap-3">
          <input
            type="text"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            placeholder="Enter URL (e.g. example.com)"
            className="flex-1 px-5 py-3.5 bg-zinc-100 dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100 rounded-xl border border-zinc-200 dark:border-zinc-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent placeholder:text-zinc-400 dark:placeholder:text-zinc-500 text-sm"
            disabled={loading}
            required
          />
          <button
            type="submit"
            disabled={loading || !url}
            className="px-8 py-3.5 bg-blue-600 hover:bg-blue-700 active:bg-blue-800 disabled:bg-zinc-300 dark:disabled:bg-zinc-700 disabled:cursor-not-allowed text-white font-semibold rounded-xl transition-all duration-200 text-sm shadow-sm hover:shadow-md"
          >
            {loading ? (
              <span className="flex items-center justify-center gap-2">
                <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                </svg>
                Scanning...
              </span>
            ) : (
              'Scan Now'
            )}
          </button>
        </div>

        <div className="flex items-center justify-between mt-3">
          <p className="text-xs text-zinc-400 dark:text-zinc-500">
            We check HTTPS, headers, cookies, and 14 other security signals.
          </p>
          <button
            type="button"
            onClick={handleTryExample}
            className="text-xs text-blue-600 dark:text-blue-400 hover:underline font-medium"
          >
            Try example.com
          </button>
        </div>

        {error && (
          <div className="mt-4 px-4 py-3 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-xl">
            <p className="text-red-600 dark:text-red-400 text-sm">{error}</p>
          </div>
        )}
      </form>
    </div>
  );
}
