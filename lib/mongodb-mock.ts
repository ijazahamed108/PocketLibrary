// Mock MongoDB for local testing without actual database
class MockCollection {
  private data: any[] = []
  private name: string

  constructor(name: string) {
    this.name = name
    // Pre-populate with demo users (passwords are bcrypt hashed)
    if (name === 'users') {
      this.data = [
        {
          _id: { toString: () => '507f1f77bcf86cd799439011' },
          email: 'admin@pocketlibrary.com',
          name: 'Admin User',
          // bcrypt hash of 'admin123'
          password: '$2b$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewdBPj/RK.s5uO8G',
          role: 'admin',
          createdAt: new Date(),
          updatedAt: new Date()
        },
        {
          _id: { toString: () => '507f1f77bcf86cd799439012' },
          email: 'user@pocketlibrary.com',
          name: 'Regular User',
          // bcrypt hash of 'user123'
          password: '$2b$12$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi',
          role: 'user',
          createdAt: new Date(),
          updatedAt: new Date()
        }
      ]
    }
  }

  async findOne(query: any) {
    const result = this.data.find(item => {
      if (query.email) return item.email === query.email
      if (query._id) {
        const queryId = typeof query._id === 'string' ? query._id : query._id.toString()
        return item._id.toString() === queryId
      }
      return false
    })
    return result || null
  }

  async insertOne(doc: any) {
    const newDoc = { 
      ...doc, 
      _id: { toString: () => Date.now().toString() },
      createdAt: new Date(),
      updatedAt: new Date()
    }
    this.data.push(newDoc)
    return { insertedId: newDoc._id }
  }

  find(query: any = {}) {
    let results = this.data
    
    if (query.userId || query.bookId) {
      results = this.data.filter(item => {
        if (query.userId && item.userId) {
          const itemUserId = typeof item.userId === 'string' ? item.userId : item.userId.toString()
          const queryUserId = typeof query.userId === 'string' ? query.userId : query.userId.toString()
          return itemUserId === queryUserId
        }
        return true
      })
    }
    
    // Return a cursor-like object
    return {
      toArray: async () => results,
      limit: (n: number) => ({
        toArray: async () => results.slice(0, n)
      }),
      sort: (sortObj: any) => ({
        toArray: async () => results
      })
    }
  }

  async createIndex() {
    return true
  }

  async countDocuments() {
    return this.data.length
  }

  async deleteOne(query: any) {
    const index = this.data.findIndex(item => {
      if (query._id) {
        const queryId = typeof query._id === 'string' ? query._id : query._id.toString()
        return item._id.toString() === queryId
      }
      return false
    })
    
    if (index > -1) {
      this.data.splice(index, 1)
      return { deletedCount: 1 }
    }
    return { deletedCount: 0 }
  }

  async findOneAndUpdate(filter: any, update: any, options: any = {}) {
    let item = this.data.find(item => {
      if (filter.olid) return item.olid === filter.olid
      if (filter.gutenbergId) return item.gutenbergId === filter.gutenbergId
      if (filter._id) {
        const filterId = typeof filter._id === 'string' ? filter._id : filter._id.toString()
        return item._id.toString() === filterId
      }
      return false
    })

    if (!item && options.upsert) {
      item = { 
        ...update.$set, 
        ...update.$setOnInsert,
        _id: { toString: () => Date.now().toString() },
        createdAt: new Date(),
        updatedAt: new Date()
      }
      this.data.push(item)
    } else if (item && update.$set) {
      Object.assign(item, update.$set, { updatedAt: new Date() })
    }

    return item
  }

  aggregate(pipeline: any[]) {
    // Return a cursor-like object for aggregation
    return {
      toArray: async () => []
    }
  }
}

class MockDb {
  collection(name: string) {
    return new MockCollection(name)
  }
}

class MockClient {
  db(name: string) {
    return new MockDb()
  }

  async connect() {
    console.log('📦 Connected to mock database')
    return this
  }
}

const mockClientPromise = Promise.resolve(new MockClient())

export default mockClientPromise