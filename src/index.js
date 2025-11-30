// Load environment variables
require('dotenv').config();

const { PrismaClient } = require('@prisma/client');
const { Queue } = require('bullmq');
const Redis = require('ioredis');

// Initialize Prisma client
const prisma = new PrismaClient();

// Initialize Redis connection
const redis = new Redis(process.env.REDIS_URL || 'redis://localhost:6379', {
  maxRetriesPerRequest: 1,
  retryDelayOnFailover: 100,
});

// Initialize job queue
const jobQueue = new Queue('job-crawler-queue', {
  connection: redis,
});

async function main() {
  console.log('🚀 Starting Job Crawler...');
  
  // Check if we're in demo mode (services not required)
  const isDemoMode = process.argv.includes('--demo');
  
  if (isDemoMode) {
    console.log('📋 Running in DEMO mode (services not required)');
    console.log('🎉 Hello World! Project setup is working');
    console.log('💡 To run with full services: start Docker with `docker-compose up -d`');
    return;
  }
  
  try {
    // Test database connection
    console.log('📊 Connecting to database...');
    await prisma.$connect();
    console.log('✅ Database connected successfully');
    
    // Test Redis connection
    console.log('🔄 Connecting to Redis...');
    await redis.ping();
    console.log('✅ Redis connected successfully');
    
    // Test job queue
    console.log('📋 Initializing job queue...');
    const queueHealth = await jobQueue.getWaiting();
    console.log('✅ Job queue initialized successfully');
    
    console.log('🎉 Hello World! Project setup is working');
    console.log(`📡 Server ready on port ${process.env.PORT || 3000}`);
    
  } catch (error) {
    console.error('❌ Error during startup:', error.message);
    console.log('\n💡 Quick fixes:');
    console.log('   1. Start Docker services: `docker-compose up -d`');
    console.log('   2. Run in demo mode: `npm run demo`');
    console.log('   3. Install PostgreSQL and Redis locally');
    process.exit(1);
  }
}

// Graceful shutdown
process.on('SIGINT', async () => {
  console.log('\n🛑 Shutting down gracefully...');
  
  try {
    await prisma.$disconnect();
    await redis.disconnect();
    await jobQueue.close();
    console.log('✅ All connections closed');
    process.exit(0);
  } catch (error) {
    console.error('❌ Error during shutdown:', error);
    process.exit(1);
  }
});

process.on('SIGTERM', async () => {
  console.log('\n🛑 Received SIGTERM, shutting down gracefully...');
  
  try {
    await prisma.$disconnect();
    await redis.disconnect();
    await jobQueue.close();
    console.log('✅ All connections closed');
    process.exit(0);
  } catch (error) {
    console.error('❌ Error during shutdown:', error);
    process.exit(1);
  }
});

// Start the application
main();