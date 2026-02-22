import { useParams, Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { ApiClient } from '../services/api';
import { Scan, ScanStatus, ScanQuality } from '@security-check-mvp/shared';
import { IssueCard } from '../components/IssueCard';

function ScanDetailsPage() {
  const { id } = useParams<{ id: string }>();
  const [scan, setScan] = useState<Scan | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [polling, setPolling] = useState(false);
  const [copied, setCopied] = useState<string | null>(null);

  useEffect(() => {
    const fetchScan = async () => {
      try {
        if (!id) {
          setError('No scan ID provided');
          setLoading(false);
          return;
        }
        const fetchedScan = await ApiClient.getScan(id);
        setScan(fetchedScan);
        if (
          fetchedScan.status === ScanStatus.QUEUED ||
          fetchedScan.status === ScanStatus.RUNNING
        ) {
          setPolling(true);
        } else {
          setLoading(false);
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to fetch scan');
        setLoading(false);
      }
    };
    fetchScan();
  }, [id]);

  useEffect(() => {
    if (!polling || !scan) return;
    const interval = setInterval(async () => {
      try {
        if (!id) return;
        const updatedScan = await ApiClient.getScan(id);
        setScan(updatedScan);
        if (
          updatedScan.status === ScanStatus.COMPLETED ||
          updatedScan.status === ScanStatus.FAILED
        ) {
          setPolling(false);
          setLoading(false);
        }
      } catch (e) {
        console.error('Error polling scan:', e);
      }
    }, 1000);
    return () => clearInterval(interval);
  }, [polling, scan, id]);

  const copyToClipboard = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    setCopied(label);
    setTimeout(() => setCopied(null), 2000);
  };

  const downloadReport = () => {
    if (id) window.open(ApiClient.getReportUrl(id), '_blank');
  };

  const getScoreBadge = (score: number | null) => {
    if (score === null) return null;
    if (score >= 90) return { label: 'Excellent', color: 'bg-green-100 text-green-800 dark:bg-green-900/40 dark:text-green-300' };
    if (score >= 75) return { label: 'Good', color: 'bg-blue-100 text-blue-800 dark:bg-blue-900/40 dark:text-blue-300' };
    if (score >= 55) return { label: 'Needs Attention', color: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/40 dark:text-yellow-300' };
    return { label: 'High Risk', color: 'bg-red-100 text-red-800 dark:bg-red-900/40 dark:text-red-300' };
  };

  const getScoreColor = (score: number) => {
    if (score >= 90) return 'text-green-600 dark:text-green-400';
    if (score >= 75) return 'text-blue-600 dark:text-blue-400';
    if (score >= 55) return 'text-yellow-600 dark:text-yellow-400';
    return 'text-red-600 dark:text-red-400';
  };

  const getScanQualityInfo = (quality?: ScanQuality) => {
    switch (quality) {
      case ScanQuality.GOOD:
        return { label: 'Full Scan', color: 'bg-green-100 text-green-800 dark:bg-green-900/40 dark:text-green-300', alert: null };
      case ScanQuality.PARTIAL:
        return { label: 'Partial Scan', color: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/40 dark:text-yellow-300', alert: 'Scan is incomplete due to access restrictions.' };
      case ScanQuality.BLOCKED:
        return { label: 'Blocked', color: 'bg-red-100 text-red-800 dark:bg-red-900/40 dark:text-red-300', alert: 'Scan was blocked by bot protection (e.g., Cloudflare). Results may be incomplete.' };
      default:
        return { label: 'Unknown', color: 'bg-zinc-100 text-zinc-800 dark:bg-zinc-800 dark:text-zinc-300', alert: null };
    }
  };

  if (loading) {
    return (
      <div className="max-w-4xl mx-auto px-6 lg:px-8 py-24">
        <div className="flex flex-col items-center justify-center">
          <div className="animate-spin rounded-full h-10 w-10 border-2 border-blue-600 border-t-transparent mb-4"></div>
          <p className="text-zinc-500 dark:text-zinc-400 text-sm">
            {polling ? 'Processing scan...' : 'Loading scan results...'}
          </p>
          {scan && (
            <p className="text-zinc-400 dark:text-zinc-500 text-xs mt-2 capitalize">
              Status: {scan.status}
            </p>
          )}
        </div>
      </div>
    );
  }

  if (error || !scan) {
    return (
      <div className="max-w-4xl mx-auto px-6 lg:px-8 py-24">
        <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-3xl p-8 text-center">
          <p className="text-red-600 dark:text-red-400 font-semibold mb-2">Error</p>
          <p className="text-zinc-600 dark:text-zinc-400 text-sm mb-6">{error || 'Scan not found'}</p>
          <Link
            to="/"
            className="inline-block px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl transition-colors text-sm"
          >
            Back to Home
          </Link>
        </div>
      </div>
    );
  }

  const scoreBadge = getScoreBadge(scan.score);
  const qualityInfo = getScanQualityInfo(scan.meta.scanQuality);

  return (
    <div className="max-w-4xl mx-auto px-6 lg:px-8 py-10">
      {/* Breadcrumbs */}
      <nav className="flex items-center gap-2 text-sm text-zinc-400 dark:text-zinc-500 mb-8">
        <Link to="/" className="hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors">Home</Link>
        <span>/</span>
        <span className="text-zinc-900 dark:text-zinc-100 font-medium">Scan Results</span>
      </nav>

      {/* Quality alert */}
      {qualityInfo.alert && (
        <div className="bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 rounded-2xl px-5 py-4 mb-6">
          <p className="text-amber-700 dark:text-amber-300 text-sm">
            {qualityInfo.alert}
          </p>
        </div>
      )}

      {/* Main card */}
      <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-3xl p-8 mb-6">
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-8">
          <div>
            <h1 className="text-2xl font-bold text-zinc-900 dark:text-zinc-100 mb-1">Scan Results</h1>
            <p className="text-zinc-500 dark:text-zinc-400 text-sm break-all">{scan.url}</p>
          </div>
          {scan.score !== null && (
            <div className="flex items-center gap-3">
              <span className={`text-5xl font-bold ${getScoreColor(scan.score)}`}>
                {scan.score}
              </span>
              <div>
                <span className="text-zinc-400 dark:text-zinc-500 text-xs">/100</span>
                {scoreBadge && (
                  <span className={`block mt-1 px-2.5 py-0.5 rounded-full text-xs font-semibold ${scoreBadge.color}`}>
                    {scoreBadge.label}
                  </span>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Info grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-zinc-50 dark:bg-zinc-800/50 rounded-2xl p-4">
            <p className="text-zinc-400 dark:text-zinc-500 text-xs uppercase tracking-wider mb-1">Status</p>
            <p className="text-zinc-900 dark:text-zinc-100 font-semibold text-sm capitalize">{scan.status}</p>
          </div>
          <div className="bg-zinc-50 dark:bg-zinc-800/50 rounded-2xl p-4">
            <p className="text-zinc-400 dark:text-zinc-500 text-xs uppercase tracking-wider mb-1">Quality</p>
            <span className={`inline-block px-2.5 py-0.5 rounded-full text-xs font-semibold ${qualityInfo.color}`}>
              {qualityInfo.label}
            </span>
          </div>
          <div className="bg-zinc-50 dark:bg-zinc-800/50 rounded-2xl p-4">
            <p className="text-zinc-400 dark:text-zinc-500 text-xs uppercase tracking-wider mb-1">Scanned</p>
            <p className="text-zinc-900 dark:text-zinc-100 font-semibold text-sm">
              {new Date(scan.createdAt).toLocaleDateString()}
            </p>
          </div>
          <div className="bg-zinc-50 dark:bg-zinc-800/50 rounded-2xl p-4">
            <p className="text-zinc-400 dark:text-zinc-500 text-xs uppercase tracking-wider mb-1">Scan ID</p>
            <p className="text-zinc-900 dark:text-zinc-100 font-mono text-xs truncate">{scan.id}</p>
          </div>
        </div>

        {/* Actions */}
        <div className="flex flex-wrap gap-3">
          <button
            onClick={downloadReport}
            disabled={scan.status !== ScanStatus.COMPLETED}
            className="flex-1 min-w-[160px] px-5 py-3 bg-blue-600 hover:bg-blue-700 disabled:bg-zinc-200 dark:disabled:bg-zinc-800 disabled:text-zinc-400 disabled:cursor-not-allowed text-white font-semibold rounded-xl transition-all text-sm"
          >
            Download PDF Report
          </button>
          <button
            onClick={() => copyToClipboard(`${window.location.origin}/scan/${scan.id}`, 'link')}
            className="px-5 py-3 bg-zinc-100 dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100 hover:bg-zinc-200 dark:hover:bg-zinc-700 font-semibold rounded-xl transition-all text-sm border border-zinc-200 dark:border-zinc-700"
          >
            {copied === 'link' ? 'Copied!' : 'Copy Share Link'}
          </button>
          <button
            onClick={() => copyToClipboard(scan.id, 'id')}
            className="px-5 py-3 bg-zinc-100 dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100 hover:bg-zinc-200 dark:hover:bg-zinc-700 font-semibold rounded-xl transition-all text-sm border border-zinc-200 dark:border-zinc-700"
          >
            {copied === 'id' ? 'Copied!' : 'Copy Scan ID'}
          </button>
        </div>
      </div>

      {/* Summary counts */}
      {scan.issueSummary && (
        <div className="grid grid-cols-3 gap-4 mb-6">
          <div className="bg-white dark:bg-zinc-900 border border-red-200 dark:border-red-800/50 rounded-3xl p-6 text-center">
            <p className="text-3xl font-bold text-red-600 dark:text-red-400">{scan.issueSummary.high}</p>
            <p className="text-zinc-500 dark:text-zinc-400 text-sm mt-1">High</p>
          </div>
          <div className="bg-white dark:bg-zinc-900 border border-amber-200 dark:border-amber-800/50 rounded-3xl p-6 text-center">
            <p className="text-3xl font-bold text-amber-600 dark:text-amber-400">{scan.issueSummary.medium}</p>
            <p className="text-zinc-500 dark:text-zinc-400 text-sm mt-1">Medium</p>
          </div>
          <div className="bg-white dark:bg-zinc-900 border border-blue-200 dark:border-blue-800/50 rounded-3xl p-6 text-center">
            <p className="text-3xl font-bold text-blue-600 dark:text-blue-400">{scan.issueSummary.low}</p>
            <p className="text-zinc-500 dark:text-zinc-400 text-sm mt-1">Low</p>
          </div>
        </div>
      )}

      {/* Issues */}
      {scan.issues.length > 0 && (
        <div className="space-y-4 mb-8">
          <h2 className="text-xl font-bold text-zinc-900 dark:text-zinc-100">
            Issues Found ({scan.issues.length})
          </h2>
          {scan.issues.map((issue) => (
            <IssueCard key={issue.id} issue={issue} />
          ))}
        </div>
      )}

      {scan.status === ScanStatus.COMPLETED && scan.issues.length === 0 && (
        <div className="bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-3xl p-8 text-center mb-8">
          <p className="text-green-700 dark:text-green-300 font-semibold text-lg">
            No issues found! Your website looks secure.
          </p>
        </div>
      )}

      {scan.status === ScanStatus.FAILED && (
        <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-3xl p-8 mb-8">
          <p className="text-red-600 dark:text-red-400 font-semibold">Scan Failed</p>
          {scan.meta.error && (
            <p className="text-zinc-500 dark:text-zinc-400 text-sm mt-2">{scan.meta.error}</p>
          )}
        </div>
      )}

      {/* Run another scan CTA */}
      <div className="text-center py-8">
        <Link
          to="/"
          className="inline-block px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl transition-all text-sm shadow-sm hover:shadow-md"
        >
          Run Another Scan
        </Link>
      </div>
    </div>
  );
}

export default ScanDetailsPage;
