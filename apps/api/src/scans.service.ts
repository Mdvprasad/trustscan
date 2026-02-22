import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectQueue } from '@nestjs/bullmq';
import { Queue } from 'bullmq';
import { PrismaService } from './prisma.service';
import { UrlValidator } from './utils/url-validator';
import {
  ScanStatus,
  ScanJobData,
  Scan,
  ScanIssue,
  ScanMeta,
  IssueSeverity,
  IssueSummary,
  ShareScanResponse,
} from '@security-check-mvp/shared';
import { createId } from '@paralleldrive/cuid2';

@Injectable()
export class ScansService {
  constructor(
    private prisma: PrismaService,
    @InjectQueue('scans') private scansQueue: Queue,
  ) {}

  async createScan(url: string): Promise<{ id: string }> {
    const normalizedUrl = UrlValidator.normalize(url);
    const validation = UrlValidator.validate(normalizedUrl);

    if (!validation.valid) {
      throw new BadRequestException(validation.error);
    }

    const scanId = createId();

    const scan = await this.prisma.scan.create({
      data: {
        id: scanId,
        url,
        normalizedUrl,
        status: ScanStatus.QUEUED,
        issuesJson: [],
        metaJson: {},
      },
    });

    const jobData: ScanJobData = {
      scanId: scan.id,
      url: normalizedUrl,
    };

    await this.scansQueue.add('scan-job', jobData);

    return { id: scan.id };
  }

  async getScan(id: string): Promise<Scan> {
    const scan = await this.prisma.scan.findUnique({
      where: { id },
    });

    if (!scan) {
      throw new NotFoundException('Scan not found');
    }

    return this.mapToScan(scan);
  }

  async getShareScan(id: string): Promise<ShareScanResponse> {
    const scan = await this.prisma.scan.findUnique({
      where: { id },
    });

    if (!scan) {
      throw new NotFoundException('Scan not found');
    }

    const issues = (scan.issuesJson as unknown) as ScanIssue[];
    const issueSummary = this.computeSummary(issues);

    return {
      id: scan.id,
      normalizedUrl: scan.normalizedUrl,
      status: scan.status as ScanStatus,
      score: scan.score,
      issueSummary,
      createdAt: scan.createdAt,
    };
  }

  async getRecentScans(): Promise<Scan[]> {
    const scans = await this.prisma.scan.findMany({
      orderBy: { createdAt: 'desc' },
      take: 20,
    });

    return scans.map((scan) => this.mapToScan(scan));
  }

  private mapToScan(scan: any): Scan {
    const issues = (scan.issuesJson as unknown) as ScanIssue[];
    const issueSummary = this.computeSummary(issues);

    return {
      id: scan.id,
      url: scan.url,
      normalizedUrl: scan.normalizedUrl,
      status: scan.status as ScanStatus,
      score: scan.score,
      issues,
      issueSummary,
      meta: scan.metaJson as ScanMeta,
      createdAt: scan.createdAt,
      updatedAt: scan.updatedAt,
    };
  }

  private computeSummary(issues: ScanIssue[]): IssueSummary {
    return {
      high: issues.filter((i) => i.severity === IssueSeverity.HIGH).length,
      medium: issues.filter((i) => i.severity === IssueSeverity.MEDIUM).length,
      low: issues.filter((i) => i.severity === IssueSeverity.LOW).length,
    };
  }
}
