# BAE Platform - Web Application

Energy Intelligence Dashboard for industrial and commercial enterprises.

## Quick Start

### Development

```bash
# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

### Docker

```bash
# Build image
docker build -t bae-web-app .

# Run container
docker run -p 3000:3000 bae-web-app
```

## Demo Logins

| Role | Email | Password |
|------|-------|----------|
| Phi2 Admin | admin@phi2.de | demo123 |
| Client Admin | hans.mueller@mueller-mfg.de | demo123 |
| Manager | manager@mueller-mfg.de | demo123 |
| Viewer | viewer@mueller-mfg.de | demo123 |

## Features

- Dashboard with KPIs and charts
- Consumption data visualization (15-min intervals)
- EPEX SPOT market price tracking
- Alert management (price, budget, consumption)
- Invoice management and verification
- User and tenant management
- AI-powered energy assistant
- German/English language support
- Role-based access control

## Tech Stack

- Next.js 16.1
- React 19
- TypeScript
- Tailwind CSS 4
- Recharts
- Lucide Icons
