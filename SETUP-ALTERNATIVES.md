# Alternative Setup (Without Docker)

If you don't have Docker running, you can test the application setup with a simplified version:

## Option 1: Test without database connections

Run the app in test mode (connections will fail gracefully):
```bash
npm run dev
```

## Option 2: Install PostgreSQL and Redis locally

### Windows:
1. **PostgreSQL**: Download from https://www.postgresql.org/download/windows/
   - Create database: `job_crawler_db`
   - User: `job_crawler`, Password: `password123`

2. **Redis**: Download from https://github.com/microsoftarchive/redis/releases
   - Or use Windows Subsystem for Linux (WSL)

### macOS:
```bash
# Using Homebrew
brew install postgresql redis
brew services start postgresql
brew services start redis
```

### Linux:
```bash
# Ubuntu/Debian
sudo apt update
sudo apt install postgresql postgresql-contrib redis-server
sudo systemctl start postgresql
sudo systemctl start redis-server
```

## Option 3: Use Docker Desktop

1. Install Docker Desktop for Windows/Mac
2. Start Docker Desktop
3. Run: `docker-compose up -d`

## Testing the Setup

Once you have the services running:

```bash
# Push database schema
npm run db:push

# Run the application
npm run dev
```

You should see the "Hello World! Project setup is working" message.