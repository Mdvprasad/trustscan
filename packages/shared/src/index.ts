export enum ScanStatus {
  QUEUED = 'queued',
  RUNNING = 'running',
  COMPLETED = 'completed',
  FAILED = 'failed',
}

export enum IssueSeverity {
  HIGH = 'high',
  MEDIUM = 'medium',
  LOW = 'low',
}

export enum ScanQuality {
  GOOD = 'good',
  PARTIAL = 'partial',
  BLOCKED = 'blocked',
}

export interface ScanIssue {
  id: string;
  severity: IssueSeverity;
  title: string;
  description: string;
  recommendation: string;
}

export interface IssueSummary {
  high: number;
  medium: number;
  low: number;
}

export interface ScanMeta {
  duration?: number;
  checkedAt?: string;
  httpStatus?: number;
  responseTimeMs?: number;
  finalUrl?: string;
  serverHeader?: string;
  poweredByHeader?: string;
  scanQuality?: ScanQuality;
  redirectChain?: string[];
  headers?: Record<string, string>;
  error?: string;
}

export interface Scan {
  id: string;
  url: string;
  normalizedUrl: string;
  status: ScanStatus;
  score: number | null;
  issues: ScanIssue[];
  issueSummary?: IssueSummary;
  meta: ScanMeta;
  createdAt: Date;
  updatedAt: Date;
}

export interface CreateScanDto {
  url: string;
}

export interface CreateScanResponse {
  id: string;
}

export interface GetScanResponse extends Scan {}

export interface GetRecentScansResponse {
  scans: Scan[];
}

export interface ShareScanResponse {
  id: string;
  normalizedUrl: string;
  status: ScanStatus;
  score: number | null;
  issueSummary?: IssueSummary;
  createdAt: Date;
}

export interface ScanJobData {
  scanId: string;
  url: string;
}
