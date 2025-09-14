import { MongoClient } from 'mongodb'

// Check if we should use mock database for local development
const useMockDb = process.env.NODE_ENV === 'development' && 
  (!process.env.MONGODB_URI || 
   process.env.MONGODB_URI === 'mongodb://localhost:27017' ||
   process.env.MONGODB_URI === 'your-mongodb-connection-string-here')

async function createClientPromise() {
  if (useMockDb) {
    console.log('🔧 Using mock database for local development')
    console.log('💡 To use real MongoDB, update MONGODB_URI in .env.local')
    const mockModule = await import('./mongodb-mock')
    return mockModule.default
  }

  if (!process.env.MONGODB_URI) {
    throw new Error('Invalid/Missing environment variable: "MONGODB_URI"')
  }

  console.log('🍃 Connecting to MongoDB...')
  const uri = process.env.MONGODB_URI
  const options = {
    maxPoolSize: 10,
    serverSelectionTimeoutMS: 5000,
    socketTimeoutMS: 45000,
  }

  let client: MongoClient
  let clientPromise: Promise<MongoClient>

  if (process.env.NODE_ENV === 'development') {
    let globalWithMongo = global as typeof globalThis & {
      _mongoClientPromise?: Promise<MongoClient>
    }

    if (!globalWithMongo._mongoClientPromise) {
      client = new MongoClient(uri, options)
      globalWithMongo._mongoClientPromise = client.connect()
        .then(client => {
          console.log('✅ Connected to MongoDB')
          return client
        })
        .catch(error => {
          console.error('❌ MongoDB connection failed:', error.message)
          throw error
        })
    }
    clientPromise = globalWithMongo._mongoClientPromise
  } else {
    client = new MongoClient(uri, options)
    clientPromise = client.connect()
  }

  return clientPromise
}

const clientPromise = createClientPromise()

export default clientPromise