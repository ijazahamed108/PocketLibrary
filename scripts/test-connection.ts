import { config } from 'dotenv'
import { resolve } from 'path'

// Load environment variables from .env.local
config({ path: resolve(process.cwd(), '.env.local') })

async function testConnection() {
  try {
    console.log('🔍 Testing MongoDB connection...')
    console.log('📍 URI:', process.env.MONGODB_URI?.replace(/\/\/.*@/, '//***:***@') || 'Not set')
    
    if (!process.env.MONGODB_URI || process.env.MONGODB_URI.includes('your-mongodb-connection-string-here')) {
      throw new Error('Please update MONGODB_URI in .env.local with your actual connection string')
    }

    // Import after env is loaded
    const clientPromise = (await import('../lib/mongodb')).default
    const client = await clientPromise
    const db = client.db(process.env.MONGODB_DB || 'pocket-library')
    
    // Test the connection
    await db.admin().ping()
    console.log('✅ MongoDB connection successful!')
    
    // List collections
    const collections = await db.listCollections().toArray()
    console.log('📚 Collections:', collections.map(c => c.name).join(', ') || 'None')
    
    process.exit(0)
  } catch (error: any) {
    console.error('❌ MongoDB connection failed:')
    console.error('Error:', error.message)
    
    if (error.message.includes('ECONNREFUSED')) {
      console.log('\n💡 Suggestions:')
      console.log('- Check if MongoDB is running')
      console.log('- Verify your connection string')
      console.log('- For Atlas, check network access settings')
    }
    
    process.exit(1)
  }
}

testConnection()