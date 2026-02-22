# Instant Website Security Check - MVP

A complete production-ready SaaS-style application for scanning websites for common security vulnerabilities. Built with a modern monorepo architecture using Node.js, React, NestJS, and Docker.

## Features

- **Simple User Experience**: Paste a URL, click Scan, and get instant security feedback
- **Real-time Status Updates**: Watch scan progress from queued → running → completed
- **Security Score**: Get a comprehensive score (0-100) based on security issues found
- **Detailed Reports**: View issues categorized by severity (high, medium, low)
- **PDF Export**: Download professional security reports
- **No Login Required**: Quick and easy access for everyone
- **Safe Scanning Only**: Performs only safe, public security checks

## Security Checks Performed

The scanner performs the following non-invasive security checks:

- ✅ HTTPS protocol usage
- ✅ Strict-Transport-Security (HSTS) header
- ✅ Content-Security-Policy header
- ✅ X-Frame-Options header
- ✅ X-Content-Type-Options header
- ✅ Referrer-Policy header
- ✅ Permissions-Policy header
- ✅ Cookie flags (Secure, HttpOnly, SameSite)
- ✅ robots.txt presence
- ✅ sitemap.xml presence
- ✅ Server header exposure
- ✅ X-Powered-By header exposure
- ✅ HTTP status codes
- ✅ Redirect chain analysis

## Architecture

```
security-check-mvp/
├── apps/
│   ├── web/          # React + TypeScript + Tailwind frontend
│   ├── api/          # NestJS API server
│   └── worker/       # NestJS worker for processing scans
├── packages/
│   └── shared/       # Shared TypeScript types
├── docker-compose.yml
└── package.json
```

### Technology Stack

- **Frontend**: React 18, TypeScript, Tailwind CSS, Vite
- **Backend**: NestJS, Prisma ORM
- **Queue**: BullMQ with Redis
- **Database**: PostgreSQL
- **PDF Generation**: PDFKit
- **Infrastructure**: Docker, Docker Compose

## Prerequisites

- Node.js 18+ (LTS recommended)
- npm 9+
- Docker Desktop (for Windows)
- Git

## Quick Start

### 1. Clone or navigate to the repository

```bash
cd security-check-mvp
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Start Docker Services

Start PostgreSQL and Redis:

```bash
npm run docker:up
```

Wait for the services to be healthy (10-15 seconds).

### 4. Run Database Migration

```bash
npm run prisma:migrate
```

When prompted for a migration name, enter: `init`

### 5. Start All Applications

Run all services concurrently:

```bash
npm run dev
```

This will start:
- **Web**: http://localhost:5173
- **API**: http://localhost:3001
- **Worker**: Processing scan jobs in background

## Individual Commands

If you prefer to run services separately:

```bash
# Start web app only
npm run dev:web

# Start API only
npm run dev:api

# Start worker only
npm run dev:worker
```

## Stopping Services

To stop Docker containers:

```bash
npm run docker:down
```

## API Endpoints

- `POST /api/scans` - Create a new scan
  - Body: `{ "url": "example.com" }`
  - Returns: `{ "id": "scan-id" }`

- `GET /api/scans/:id` - Get scan details
  - Returns: Complete scan data with status, score, and issues

- `GET /api/scans/recent` - Get 20 most recent scans
  - Returns: `{ "scans": [...] }`

- `GET /api/scans/:id/report.pdf` - Download PDF report
  - Returns: PDF file download

## Security Features

### URL Validation

The application blocks scanning of:
- `localhost`, `127.0.0.1`, `0.0.0.0`
- `*.local` domains
- Private IP ranges: `10.x.x.x`, `192.168.x.x`, `172.16-31.x.x`
- Link-local addresses: `169.254.x.x`
- IPv6 localhost and private ranges

### Safe Scanning Only

This scanner performs ONLY safe, public checks:
- No brute-force attempts
- No authentication bypass attempts
- No crawling behind login pages
- No destructive testing
- No vulnerability exploitation

## Scoring System

- Start at 100 points
- **High severity issue**: -20 points
- **Medium severity issue**: -10 points
- **Low severity issue**: -3 points
- Final score clamped between 0-100

## Database Schema

Single `Scan` table with fields:
- `id` (cuid) - Primary key
- `url` - Original URL
- `normalizedUrl` - URL with https:// added if missing
- `status` - queued | running | completed | failed
- `score` - Integer 0-100
- `issuesJson` - JSON array of issues
- `metaJson` - JSON metadata (duration, headers, etc.)
- `createdAt` - Timestamp
- `updatedAt` - Timestamp

## Development Tools

### Prisma Studio

View and manage database records:

```bash
npm run prisma:studio
```

Opens at http://localhost:5555

### Generate Prisma Client

After schema changes:

```bash
npm run prisma:generate
```

## Project Structure

### Shared Package (`packages/shared`)

Contains TypeScript types shared across all apps:
- `ScanStatus` enum
- `IssueSeverity` enum
- `Scan` interface
- `ScanIssue` interface
- DTOs for API communication

### API App (`apps/api`)

NestJS application providing REST API:
- `ScansController` - HTTP endpoints
- `ScansService` - Business logic
- `PrismaService` - Database connection
- `PdfService` - PDF report generation
- `UrlValidator` - Security validation

### Worker App (`apps/worker`)

NestJS application processing scan jobs:
- `ScanProcessor` - BullMQ job processor
- `SecurityChecker` - Performs all security checks
- `PrismaService` - Database updates

### Web App (`apps/web`)

React application with modern dark UI:
- `App.tsx` - Main application
- `ScanForm` - URL input and submission
- `ScanResults` - Real-time results with polling
- `ScoreCard` - Visual score display
- `IssueCard` - Individual issue display

## Environment Variables

### API (`apps/api/.env`)

```
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/security_check?schema=public"
REDIS_HOST=localhost
REDIS_PORT=6379
PORT=3001
```

### Worker (`apps/worker/.env`)

```
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/security_check?schema=public"
REDIS_HOST=localhost
REDIS_PORT=6379
```

## Troubleshooting

### Docker containers won't start

```bash
# Check if ports 5432 or 6379 are already in use
netstat -ano | findstr :5432
netstat -ano | findstr :6379

# Stop conflicting services or change ports in docker-compose.yml
```

### Database connection errors

```bash
# Ensure Docker containers are running
docker ps

# Check container logs
docker logs security-check-postgres
docker logs security-check-redis
```

### Prisma migration fails

```bash
# Reset database (WARNING: deletes all data)
npm run docker:down
npm run docker:up
npm run prisma:migrate
```

### Cannot find module '@security-check-mvp/shared'

```bash
# Rebuild shared package
cd packages/shared
npm run build
```

## Production Deployment

For production deployment:

1. Use environment-specific `.env` files
2. Set `NODE_ENV=production`
3. Use managed PostgreSQL and Redis services
4. Add proper authentication/authorization
5. Implement rate limiting
6. Add monitoring and logging
7. Use HTTPS with valid certificates
8. Consider horizontal scaling for workers

## License

MIT

## Support

For issues or questions, please open an issue on GitHub.
