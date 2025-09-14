import { config } from 'dotenv'
import { resolve } from 'path'

config({ path: resolve(process.cwd(), '.env.local') })

import { createUser } from '../lib/services/user'

async function main() {
  try {
    console.log('🌱 Seeding database...')
    
    const clientPromise = (await import('../lib/mongodb')).default
    const client = await clientPromise
    const db = client.db(process.env.MONGODB_DB || 'pocket-library')

    // Create indexes
    await db.collection('users').createIndex({ email: 1 }, { unique: true })
    console.log('✅ Database indexes created')

    // Create users
    await createUser({
      email: 'admin@pocketlibrary.com',
      name: 'Admin User',
      password: 'admin123',
      role: 'admin'
    })
    console.log('✅ Admin user created')

    await createUser({
      email: 'user@pocketlibrary.com',
      name: 'Regular User',
      password: 'user123',
      role: 'user'
    })
    console.log('✅ Regular user created')
    
    console.log('✅ Database seeding completed!')
    console.log('\nDemo accounts:')
    console.log('Admin: admin@pocketlibrary.com / admin123')
    console.log('User: user@pocketlibrary.com / user123')
    
    process.exit(0)
  } catch (error: any) {
    if (error.code === 11000) {
      console.log('ℹ️ Users already exist, skipping...')
      process.exit(0)
    } else {
      console.error('❌ Seeding failed:', error)
      process.exit(1)
    }
  }
}

main()