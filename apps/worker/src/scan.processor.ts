import { Processor, WorkerHost } from '@nestjs/bullmq';
import { Job } from 'bullmq';
import { PrismaService } from './prisma.service';
import { SecurityChecker } from './security-checker.service';
import { ScanJobData, ScanStatus } from '@security-check-mvp/shared';

@Processor('scans')
export class ScanProcessor extends WorkerHost {
  constructor(
    private prisma: PrismaService,
    private securityChecker: SecurityChecker,
  ) {
    super();
  }

  async process(job: Job<ScanJobData>): Promise<void> {
    const { scanId, url } = job.data;

    console.log(`Processing scan ${scanId} for ${url}...`);

    await this.prisma.scan.update({
      where: { id: scanId },
      data: { status: ScanStatus.RUNNING },
    });

    try {
      const result = await this.securityChecker.performChecks(url);

      await this.prisma.scan.update({
        where: { id: scanId },
        data: {
          status: ScanStatus.COMPLETED,
          score: result.score,
          issuesJson: result.issues as any,
          metaJson: result.meta as any,
        },
      });

      console.log(`✅ Scan ${scanId} completed with score ${result.score}`);
    } catch (error) {
      console.error(`❌ Scan ${scanId} failed:`, error);

      await this.prisma.scan.update({
        where: { id: scanId },
        data: {
          status: ScanStatus.FAILED,
          metaJson: { error: error.message } as any,
        },
      });
    }
  }
}
