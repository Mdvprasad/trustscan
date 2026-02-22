import { useEffect, useState } from 'react';
import { Scan, ScanStatus } from '@security-check-mvp/shared';
import { ApiClient } from '../services/api';
import { ScoreCard } from './ScoreCard';
import { IssueCard } from './IssueCard';

interface ScanResultsProps {
  scan: Scan;
  onScanUpdated: (scan: Scan) => void;
}

export function ScanResults({ scan, onScanUpdated }: ScanResultsProps) {
  const [polling, setPolling] = useState(false);

  useEffect(() => {
    if (
      scan.status === ScanStatus.QUEUED ||
      scan.status === ScanStatus.RUNNING
    ) {
      setPolling(true);
      const interval = setInterval(async () => {
        try {
          const updatedScan = await ApiClient.getScan(scan.id);
          onScanUpdated(updatedScan);

          if (
            updatedScan.status === ScanStatus.COMPLETED ||
            updatedScan.status === ScanStatus.FAILED
          ) {
            setPolling(false);
            clearInterval(interval);
          }
        } catch (error) {
          console.error('Error polling scan:', error);
        }
      }, 1000);

      return () => clearInterval(interval);
    }
  }, [scan.id, scan.status, onScanUpdated]);

  const copyToClipboard = () => {
    navigator.clipboard.writeText(scan.id);
  };

  const downloadReport = () => {
    window.open(ApiClient.getReportUrl(scan.id), '_blank');
  };

  return (
    <div className="space-y-6">
      <div className="bg-gray-800 rounded-lg shadow-2xl p-8">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6">
          <div>
            <h2 className="text-2xl font-bold text-white mb-2">Scan Results</h2>
            <p className="text-gray-400 text-sm break-all">{scan.url}</p>
          </div>
          <div className="mt-4 md:mt-0">
            <button
              onClick={copyToClipboard}
              className="text-sm text-blue-400 hover:text-blue-300"
            >
              Copy Scan ID
            </button>
          </div>
        </div>

        <div className="mb-6">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-gray-400">Status:</span>
            <StatusBadge status={scan.status} />
          </div>
        </div>

        {scan.score !== null && <ScoreCard score={scan.score} />}

        {scan.status === ScanStatus.COMPLETED && (
          <button
            onClick={downloadReport}
            className="w-full mt-6 px-6 py-3 bg-green-600 hover:bg-green-700 text-white font-semibold rounded-lg transition-colors duration-200"
          >
            Download PDF Report
          </button>
        )}
      </div>

      {scan.issues.length > 0 && (
        <div className="space-y-4">
          <h3 className="text-xl font-bold text-white">
            Issues Found ({scan.issues.length})
          </h3>
          {scan.issues.map((issue) => (
            <IssueCard key={issue.id} issue={issue} />
          ))}
        </div>
      )}

      {scan.status === ScanStatus.COMPLETED && scan.issues.length === 0 && (
        <div className="bg-green-900 bg-opacity-20 border border-green-500 rounded-lg p-6 text-center">
          <p className="text-green-400 font-semibold text-lg">
            No issues found! Your website looks secure.
          </p>
        </div>
      )}

      {scan.status === ScanStatus.FAILED && (
        <div className="bg-red-900 bg-opacity-20 border border-red-500 rounded-lg p-6">
          <p className="text-red-400 font-semibold">Scan Failed</p>
          {scan.meta.error && (
            <p className="text-gray-400 text-sm mt-2">{scan.meta.error}</p>
          )}
        </div>
      )}
    </div>
  );
}

function StatusBadge({ status }: { status: ScanStatus }) {
  const styles = {
    [ScanStatus.QUEUED]: 'bg-yellow-900 text-yellow-300',
    [ScanStatus.RUNNING]: 'bg-blue-900 text-blue-300 animate-pulse',
    [ScanStatus.COMPLETED]: 'bg-green-900 text-green-300',
    [ScanStatus.FAILED]: 'bg-red-900 text-red-300',
  };

  return (
    <span
      className={`px-3 py-1 rounded-full text-xs font-semibold uppercase ${styles[status]}`}
    >
      {status}
    </span>
  );
}
