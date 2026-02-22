import { Injectable } from '@nestjs/common';
import { ScanIssue, IssueSeverity, ScanMeta, ScanQuality } from '@security-check-mvp/shared';
import { createId } from '@paralleldrive/cuid2';

interface CheckResult {
  issues: ScanIssue[];
  meta: ScanMeta;
  score: number;
}

const BOT_PROTECTION_STRINGS = [
  'cf-ray',
  'cloudflare',
  'attention required',
  'captcha',
  'verify you are human',
  'access denied',
  'blocked',
  'bot',
];

@Injectable()
export class SecurityChecker {
  async performChecks(url: string): Promise<CheckResult> {
    const startTime = Date.now();
    const issues: ScanIssue[] = [];
    const meta: ScanMeta = {
      checkedAt: new Date().toISOString(),
    };

    try {
      const response = await fetch(url, {
        method: 'HEAD',
        redirect: 'follow',
      });

      const responseTimeMs = Date.now() - startTime;
      meta.httpStatus = response.status;
      meta.responseTimeMs = responseTimeMs;
      meta.finalUrl = response.url;
      meta.headers = Object.fromEntries(response.headers.entries());
      meta.serverHeader = response.headers.get('server') || undefined;
      meta.poweredByHeader = response.headers.get('x-powered-by') || undefined;

      // Detect bot protection
      const scanQuality = this.detectBotProtection(response, meta);
      meta.scanQuality = scanQuality;

      if (scanQuality === ScanQuality.BLOCKED) {
        // Add blocked issue
        issues.push(this.createIssue(
          IssueSeverity.MEDIUM,
          'Automated scan blocked',
          'This website appears to block automated scanners (e.g., Cloudflare). Results may be incomplete.',
          'Try scanning the main domain again, or use a manual browser-based security audit.'
        ));
      } else {
        // Only check HTTP status if not blocked
        if (response.status >= 400) {
          issues.push(this.createIssue(
            IssueSeverity.LOW,
            'Non-success HTTP status',
            `The site returned HTTP status ${response.status}. Some checks may be incomplete.`,
            'Verify the URL and ensure the site is accessible publicly.'
          ));
        }
      }

      // Only evaluate security headers if scanQuality is good
      if (scanQuality === ScanQuality.GOOD) {
        this.checkSecurityHeaders(response, issues);
      }

      // Always check robots and sitemap
      const robotsUrl = new URL('/robots.txt', url).toString();
      const robotsResponse = await fetch(robotsUrl);
      if (robotsResponse.status === 404) {
        issues.push(this.createIssue(
          IssueSeverity.LOW,
          'Missing robots.txt',
          'No robots.txt file found',
          'Create a robots.txt file to control search engine crawling'
        ));
      }

      const sitemapUrl = new URL('/sitemap.xml', url).toString();
      const sitemapResponse = await fetch(sitemapUrl);
      if (sitemapResponse.status === 404) {
        issues.push(this.createIssue(
          IssueSeverity.LOW,
          'Missing sitemap.xml',
          'No sitemap.xml file found',
          'Create a sitemap.xml to help search engines discover your content'
        ));
      }

      const score = this.calculateScore(issues, scanQuality);
      meta.duration = Date.now() - startTime;

      return { issues, meta, score };
    } catch (error) {
      meta.error = error.message;
      meta.duration = Date.now() - startTime;
      meta.scanQuality = ScanQuality.GOOD;

      issues.push(this.createIssue(
        IssueSeverity.HIGH,
        'Connection Failed',
        `Failed to connect to the website: ${error.message}`,
        'Ensure the URL is correct and the website is accessible'
      ));

      return { issues, meta, score: 0 };
    }
  }

  private detectBotProtection(response: Response, meta: ScanMeta): ScanQuality {
    // Check for 403 or 429
    if (response.status === 403 || response.status === 429) {
      return ScanQuality.BLOCKED;
    }

    // Check Server header for cloudflare
    const serverHeader = meta.serverHeader?.toLowerCase() || '';
    if (serverHeader.includes('cloudflare')) {
      return ScanQuality.BLOCKED;
    }

    // Check headers for cf-ray (Cloudflare indicator)
    const headers = meta.headers || {};
    for (const [key, value] of Object.entries(headers)) {
      const headerLower = `${key}: ${value}`.toLowerCase();
      if (headerLower.includes('cf-ray')) {
        return ScanQuality.BLOCKED;
      }
    }

    return ScanQuality.GOOD;
  }

  private checkSecurityHeaders(response: Response, issues: ScanIssue[]): void {
    const headers = response.headers;

    if (!response.url.startsWith('https://')) {
      issues.push(this.createIssue(
        IssueSeverity.HIGH,
        'HTTPS Not Used',
        'The website is not using HTTPS protocol',
        'Enable HTTPS to encrypt data in transit and protect user privacy'
      ));
    }

    if (!headers.get('strict-transport-security')) {
      issues.push(this.createIssue(
        IssueSeverity.MEDIUM,
        'Missing HSTS Header',
        'Strict-Transport-Security header is not set',
        'Add the Strict-Transport-Security header to force HTTPS connections'
      ));
    }

    if (!headers.get('content-security-policy')) {
      issues.push(this.createIssue(
        IssueSeverity.MEDIUM,
        'Missing CSP Header',
        'Content-Security-Policy header is not set',
        'Implement a Content-Security-Policy to prevent XSS and injection attacks'
      ));
    }

    if (!headers.get('x-frame-options')) {
      issues.push(this.createIssue(
        IssueSeverity.MEDIUM,
        'Missing X-Frame-Options',
        'X-Frame-Options header is not set',
        'Add X-Frame-Options header to prevent clickjacking attacks'
      ));
    }

    if (!headers.get('x-content-type-options')) {
      issues.push(this.createIssue(
        IssueSeverity.LOW,
        'Missing X-Content-Type-Options',
        'X-Content-Type-Options header is not set',
        'Set X-Content-Type-Options: nosniff to prevent MIME-type sniffing'
      ));
    }

    if (!headers.get('referrer-policy')) {
      issues.push(this.createIssue(
        IssueSeverity.LOW,
        'Missing Referrer-Policy',
        'Referrer-Policy header is not set',
        'Set a Referrer-Policy to control referrer information sent with requests'
      ));
    }

    if (!headers.get('permissions-policy')) {
      issues.push(this.createIssue(
        IssueSeverity.LOW,
        'Missing Permissions-Policy',
        'Permissions-Policy header is not set',
        'Implement Permissions-Policy to control which browser features can be used'
      ));
    }

    const setCookie = headers.get('set-cookie');
    if (setCookie) {
      if (!setCookie.includes('Secure')) {
        issues.push(this.createIssue(
          IssueSeverity.MEDIUM,
          'Cookie Missing Secure Flag',
          'Cookies are set without the Secure flag',
          'Add the Secure flag to cookies to ensure they are only sent over HTTPS'
        ));
      }

      if (!setCookie.includes('HttpOnly')) {
        issues.push(this.createIssue(
          IssueSeverity.MEDIUM,
          'Cookie Missing HttpOnly Flag',
          'Cookies are set without the HttpOnly flag',
          'Add the HttpOnly flag to cookies to prevent JavaScript access'
        ));
      }

      if (!setCookie.includes('SameSite')) {
        issues.push(this.createIssue(
          IssueSeverity.LOW,
          'Cookie Missing SameSite Flag',
          'Cookies are set without the SameSite attribute',
          'Add SameSite attribute to cookies to prevent CSRF attacks'
        ));
      }
    }

    if (headers.get('server')) {
      issues.push(this.createIssue(
        IssueSeverity.LOW,
        'Server Header Exposed',
        `Server header reveals server information: ${headers.get('server')}`,
        'Remove or obfuscate the Server header to reduce information disclosure'
      ));
    }

    if (headers.get('x-powered-by')) {
      issues.push(this.createIssue(
        IssueSeverity.LOW,
        'X-Powered-By Header Exposed',
        `X-Powered-By header reveals technology stack: ${headers.get('x-powered-by')}`,
        'Remove the X-Powered-By header to reduce information disclosure'
      ));
    }
  }

  private createIssue(
    severity: IssueSeverity,
    title: string,
    description: string,
    recommendation: string
  ): ScanIssue {
    return {
      id: createId(),
      severity,
      title,
      description,
      recommendation,
    };
  }

  private calculateScore(issues: ScanIssue[], scanQuality: ScanQuality): number {
    let score = 100;

    for (const issue of issues) {
      switch (issue.severity) {
        case IssueSeverity.HIGH:
          score -= 20;
          break;
        case IssueSeverity.MEDIUM:
          score -= 10;
          break;
        case IssueSeverity.LOW:
          score -= 3;
          break;
      }
    }

    score = Math.max(0, Math.min(100, score));

    // Cap score at 85 if blocked
    if (scanQuality === ScanQuality.BLOCKED) {
      score = Math.min(score, 85);
    }

    return score;
  }
}
