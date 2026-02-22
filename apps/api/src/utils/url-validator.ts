export class UrlValidator {
  private static BLOCKED_HOSTS = [
    'localhost',
    '0.0.0.0',
    '127.0.0.1',
  ];

  private static PRIVATE_IP_PATTERNS = [
    /^10\./,
    /^192\.168\./,
    /^172\.(1[6-9]|2[0-9]|3[0-1])\./,
    /^169\.254\./,
    /^::1$/,
    /^fc00:/,
    /^fe80:/,
  ];

  static normalize(url: string): string {
    let normalizedUrl = url.trim();

    if (!normalizedUrl.match(/^https?:\/\//i)) {
      normalizedUrl = `https://${normalizedUrl}`;
    }

    return normalizedUrl;
  }

  static validate(url: string): { valid: boolean; error?: string } {
    try {
      const parsedUrl = new URL(url);
      const hostname = parsedUrl.hostname.toLowerCase();

      if (hostname.endsWith('.local')) {
        return { valid: false, error: 'Local domains are not allowed' };
      }

      if (this.BLOCKED_HOSTS.includes(hostname)) {
        return { valid: false, error: 'Localhost scanning is not allowed' };
      }

      for (const pattern of this.PRIVATE_IP_PATTERNS) {
        if (pattern.test(hostname)) {
          return { valid: false, error: 'Private IP ranges are not allowed' };
        }
      }

      return { valid: true };
    } catch (error) {
      return { valid: false, error: 'Invalid URL format' };
    }
  }
}
