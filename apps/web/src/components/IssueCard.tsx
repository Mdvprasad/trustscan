import { ScanIssue, IssueSeverity } from '@security-check-mvp/shared';

interface IssueCardProps {
  issue: ScanIssue;
}

export function IssueCard({ issue }: IssueCardProps) {
  const getSeverityStyles = (severity: IssueSeverity) => {
    switch (severity) {
      case IssueSeverity.HIGH:
        return {
          border: 'border-red-200 dark:border-red-800/50',
          bg: 'bg-red-50 dark:bg-red-900/20',
          badge: 'bg-red-100 text-red-800 dark:bg-red-900/40 dark:text-red-300',
        };
      case IssueSeverity.MEDIUM:
        return {
          border: 'border-amber-200 dark:border-amber-800/50',
          bg: 'bg-amber-50 dark:bg-amber-900/20',
          badge: 'bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-300',
        };
      case IssueSeverity.LOW:
        return {
          border: 'border-blue-200 dark:border-blue-800/50',
          bg: 'bg-blue-50 dark:bg-blue-900/20',
          badge: 'bg-blue-100 text-blue-800 dark:bg-blue-900/40 dark:text-blue-300',
        };
    }
  };

  const styles = getSeverityStyles(issue.severity);

  return (
    <div className={`${styles.bg} ${styles.border} border rounded-2xl p-6`}>
      <div className="flex items-start justify-between mb-3">
        <h4 className="text-zinc-900 dark:text-zinc-100 font-semibold">{issue.title}</h4>
        <span className={`${styles.badge} px-2.5 py-0.5 rounded-full text-xs font-semibold uppercase ml-3 flex-shrink-0`}>
          {issue.severity}
        </span>
      </div>
      <p className="text-zinc-600 dark:text-zinc-400 text-sm mb-3">{issue.description}</p>
      <div className="bg-white/60 dark:bg-zinc-800/50 rounded-xl p-4">
        <p className="text-zinc-500 dark:text-zinc-400 text-xs font-semibold mb-1 uppercase tracking-wider">
          Recommendation
        </p>
        <p className="text-zinc-700 dark:text-zinc-300 text-sm">{issue.recommendation}</p>
      </div>
    </div>
  );
}
