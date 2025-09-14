import { config } from 'dotenv'
import { resolve } from 'path'
import { MongoClient } from 'mongodb'
import bcrypt from 'bcrypt'

config({ path: resolve(process.cwd(), '.env.local') })

const DB_NAME = process.env.MONGODB_DB || 'pocket-library'

async function setupDatabase() {
  let client: MongoClient | null = null
  
  try {
    console.log('🚀 Setting up Pocket Library Database...')
    
    if (!process.env.MONGODB_URI) {
      throw new Error('MONGODB_URI not found in .env.local')
    }

    // Connect to MongoDB
    client = new MongoClient(process.env.MONGODB_URI)
    await client.connect()
    console.log('✅ Connected to MongoDB')

    const db = client.db(DB_NAME)
    
    // Create collections
    console.log('📚 Creating collections...')
    
    const collections = [
      'users',
      'books', 
      'likes',
      'bookmarks',
      'readingProgress',
      'userLibraries',
      'metrics',
      'offlineBooks'
    ]

    for (const collectionName of collections) {
      try {
        await db.createCollection(collectionName)
        console.log(`  ✅ Created collection: ${collectionName}`)
      } catch (error: any) {
        if (error.code === 48) {
          console.log(`  ℹ️  Collection ${collectionName} already exists`)
        } else {
          throw error
        }
      }
    }

    // Create indexes
    console.log('🔍 Creating indexes...')
    
    // Users indexes
    await db.collection('users').createIndex({ email: 1 }, { unique: true })
    console.log('  ✅ Users email index')

    // Books indexes
    await db.collection('books').createIndex({ olid: 1 }, { sparse: true })
    await db.collection('books').createIndex({ gutenbergId: 1 }, { sparse: true })
    await db.collection('books').createIndex({ title: 'text', authors: 'text', subjects: 'text' })
    console.log('  ✅ Books indexes')

    // Offline books indexes
    await db.collection('offlineBooks').createIndex({ title: 'text', authors: 'text', genre: 'text' })
    await db.collection('offlineBooks').createIndex({ uploadedBy: 1 })
    await db.collection('offlineBooks').createIndex({ createdAt: -1 })
    console.log('  ✅ Offline books indexes')

    // User interactions indexes
    await db.collection('likes').createIndex({ userId: 1, bookId: 1 }, { unique: true })
    await db.collection('bookmarks').createIndex({ userId: 1, bookId: 1 })
    await db.collection('readingProgress').createIndex({ userId: 1, bookId: 1 }, { unique: true })
    await db.collection('userLibraries').createIndex({ userId: 1, bookId: 1 }, { unique: true })
    console.log('  ✅ User interaction indexes')

    // Metrics indexes
    await db.collection('metrics').createIndex({ timestamp: -1 })
    await db.collection('metrics').createIndex({ event: 1, timestamp: -1 })
    await db.collection('metrics').createIndex({ userId: 1, timestamp: -1 })
    console.log('  ✅ Metrics indexes')

    // Create admin user
    console.log('👤 Creating admin user...')
    const adminPassword = await bcrypt.hash('admin123', 12)
    
    try {
      await db.collection('users').insertOne({
        email: 'admin@pocketlibrary.com',
        name: 'Admin User',
        password: adminPassword,
        role: 'admin',
        createdAt: new Date(),
        updatedAt: new Date()
      })
      console.log('  ✅ Admin user created')
    } catch (error: any) {
      if (error.code === 11000) {
        console.log('  ℹ️  Admin user already exists')
      } else {
        throw error
      }
    }

    // Create regular user
    console.log('👤 Creating regular user...')
    const userPassword = await bcrypt.hash('user123', 12)
    
    try {
      await db.collection('users').insertOne({
        email: 'user@pocketlibrary.com',
        name: 'Regular User',
        password: userPassword,
        role: 'user',
        createdAt: new Date(),
        updatedAt: new Date()
      })
      console.log('  ✅ Regular user created')
    } catch (error: any) {
      if (error.code === 11000) {
        console.log('  ℹ️  Regular user already exists')
      } else {
        throw error
      }
    }

    console.log('\n🎉 Database setup completed successfully!')
    console.log('\n📋 Demo Accounts:')
    console.log('┌─────────────────────────────────────────┐')
    console.log('│ Admin: admin@pocketlibrary.com          │')
    console.log('│ Password: admin123                      │')
    console.log('│ Role: Administrator                     │')
    console.log('├─────────────────────────────────────────┤')
    console.log('│ User: user@pocketlibrary.com            │')
    console.log('│ Password: user123                       │')
    console.log('│ Role: Regular User                      │')
    console.log('└─────────────────────────────────────────┘')
    console.log('\n🚀 You can now start the application with: npm run dev')
    console.log('📚 Admin can upload offline books at: /admin/books')

  } catch (error) {
    console.error('❌ Database setup failed:', error)
    process.exit(1)
  } finally {
    if (client) {
      await client.close()
    }
  }
}

setupDatabase()