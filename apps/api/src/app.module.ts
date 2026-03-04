import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { BullModule } from '@nestjs/bullmq';
import { PrismaService } from './prisma.service';
import { ScansController } from './scans.controller';
import { ScansService } from './scans.service';
import { PdfService } from './pdf.service';
import { ScanProcessor } from './scan.processor';
import { SecurityCheckerService } from './security-checker.service';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    BullModule.forRoot({
      connection: {
        url: process.env.REDIS_URL,
      },
    }),
    BullModule.registerQueue({
      name: 'scans',
    }),
  ],
  controllers: [ScansController],
  providers: [PrismaService, ScansService, PdfService, ScanProcessor, SecurityCheckerService],
})
export class AppModule {}
