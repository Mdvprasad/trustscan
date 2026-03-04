import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { BullModule } from '@nestjs/bullmq';
import { PrismaService } from './prisma.service';
import { ScanProcessor } from './scan.processor';
import { SecurityChecker } from './security-checker.service';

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
  providers: [PrismaService, ScanProcessor, SecurityChecker],
})
export class AppModule {}
