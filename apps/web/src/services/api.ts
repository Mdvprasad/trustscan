import {
  CreateScanDto,
  CreateScanResponse,
  GetScanResponse,
  GetRecentScansResponse,
} from '@security-check-mvp/shared';

const API_BASE_URL = import.meta.env.VITE_API_URL;

export class ApiClient {
  static async createScan(data: CreateScanDto): Promise<CreateScanResponse> {
    const response = await fetch(`${API_BASE_URL}/api/scans`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || 'Failed to create scan');
    }

    return response.json();
  }

  static async getScan(id: string): Promise<GetScanResponse> {
    const response = await fetch(`${API_BASE_URL}/api/scans/${id}`);

    if (!response.ok) {
      throw new Error('Failed to fetch scan');
    }

    return response.json();
  }

  static async getRecentScans(): Promise<GetRecentScansResponse> {
    const response = await fetch(`${API_BASE_URL}/api/scans/recent`);

    if (!response.ok) {
      throw new Error('Failed to fetch recent scans');
    }

    return response.json();
  }

  static getReportUrl(id: string): string {
    return `${API_BASE_URL}/api/scans/${id}/report.pdf`;
  }
}
