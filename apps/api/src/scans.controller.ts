import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Res,
  NotFoundException,
} from '@nestjs/common';
import { Response } from 'express';
import { ScansService } from './scans.service';
import { PdfService } from './pdf.service';
import { CreateScanDto } from './dto/create-scan.dto';

@Controller('api/scans')
export class ScansController {
  constructor(
    private readonly scansService: ScansService,
    private readonly pdfService: PdfService,
  ) {}

  @Post()
  async createScan(@Body() createScanDto: CreateScanDto) {
    return this.scansService.createScan(createScanDto.url);
  }

  @Get('recent')
  async getRecentScans() {
    const scans = await this.scansService.getRecentScans();
    return { scans };
  }

  @Get(':id/share')
  async getShareScan(@Param('id') id: string) {
    return this.scansService.getShareScan(id);
  }

  @Get(':id')
  async getScan(@Param('id') id: string) {
    return this.scansService.getScan(id);
  }

  @Get(':id/report.pdf')
  async downloadReport(@Param('id') id: string, @Res() res: Response) {
    const scan = await this.scansService.getScan(id);

    if (scan.status !== 'completed') {
      throw new NotFoundException('Report not available. Scan is not completed.');
    }

    const doc = this.pdfService.generateReport(scan);

    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader(
      'Content-Disposition',
      `attachment; filename=seccheck-report-${scan.id}.pdf`,
    );

    doc.pipe(res);
  }
}
