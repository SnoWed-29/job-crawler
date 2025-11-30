# Job Crawler

A Node.js job crawler application built with Prisma, BullMQ, and PostgreSQL.

## 🚀 Quick Start

### Prerequisites
- Node.js (v18 or later)
- Docker and Docker Compose

### Installation

1. **Clone and setup the project:**
   ```bash
   npm install
   ```

2. **Start the database and Redis services:**
   ```bash
   docker-compose up -d
   ```

3. **Generate Prisma client:**
   ```bash
   npm run db:generate
   ```

4. **Push the database schema:**
   ```bash
   npm run db:push
   ```

5. **Run the application:**
   ```bash
   npm run dev
   ```

You should see: `🎉 Hello World! Project setup is working`

## 📁 Project Structure

```
job-crawler/
├─ src/
│  ├─ crawler/jobSites/     # Job site specific crawlers
│  ├─ queue/                # BullMQ job queue management
│  ├─ database/             # Database utilities and connections
│  ├─ services/             # Business logic services
│  ├─ api/                  # Express API routes
│  └─ utils/                # Utility functions
├─ tests/                   # Test files
├─ prisma/                  # Prisma schema and migrations
│  └─ schema.prisma         # Database schema
├─ package.json
├─ docker-compose.yml       # PostgreSQL + Redis setup
└─ .env                     # Environment variables
```

## 🛠️ Available Scripts

- `npm run dev` - Start the development server
- `npm run db:generate` - Generate Prisma client
- `npm run db:migrate` - Run database migrations
- `npm run db:push` - Push schema changes to database
- `npm run db:studio` - Open Prisma Studio (database GUI)

## 🐳 Docker Services

The `docker-compose.yml` includes:

- **PostgreSQL** (port 5432) - Main database
- **Redis** (port 6379) - Job queue storage
- **pgAdmin** (port 8080) - PostgreSQL GUI
  - Email: `admin@jobcrawler.com`
  - Password: `admin123`
- **Redis Commander** (port 8081) - Redis GUI

## 🔧 Configuration

Environment variables in `.env`:

```env
DATABASE_URL="postgresql://job_crawler:password123@localhost:5432/job_crawler_db?schema=public"
REDIS_URL="redis://localhost:6379"
PORT=3000
NODE_ENV=development
```

## 📊 Database Models

- **Job** - Stores crawled job listings
- **CrawlSession** - Tracks crawling sessions and statistics

## 🚦 Next Steps

1. Implement job site crawlers in `src/crawler/jobSites/`
2. Set up job queue workers in `src/queue/`
3. Add API endpoints in `src/api/`
4. Create tests in `tests/`

## 📝 Technologies Used

- **Node.js** - Runtime environment
- **Prisma** - Database ORM
- **PostgreSQL** - Primary database
- **BullMQ** - Job queue management
- **Redis** - Queue storage and caching
- **Axios** - HTTP requests
- **Cheerio** - HTML parsing
- **Express** - Web framework (optional)
- **Docker** - Container deployment