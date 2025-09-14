import { ObjectId } from 'mongodb'
import clientPromise from '@/lib/mongodb'
import { Metric } from '@/types'

const DB_NAME = process.env.MONGODB_DB || 'pocket-library'

export async function recordMetric(
  event: Metric['event'],
  userId?: string,
  bookId?: string,
  metadata?: Record<string, any>
): Promise<void> {
  try {
    const client = await clientPromise
    const db = client.db(DB_NAME)
    
    const metric: Omit<Metric, '_id'> = {
      event,
      userId: userId ? new ObjectId(userId) : undefined,
      bookId: bookId ? new ObjectId(bookId) : undefined,
      metadata,
      timestamp: new Date()
    }
    
    await db.collection<Metric>('metrics').insertOne(metric as Metric)
  } catch (error) {
    console.error('Error recording metric:', error)
  }
}

export async function getDailyMetrics(days: number = 7) {
  try {
    const client = await clientPromise
    const db = client.db(DB_NAME)
    
    const startDate = new Date()
    startDate.setDate(startDate.getDate() - days)
    
    const cursor = db.collection<Metric>('metrics').aggregate([
      { $match: { timestamp: { $gte: startDate } } },
      {
        $group: {
          _id: {
            date: { $dateToString: { format: '%Y-%m-%d', date: '$timestamp' } },
            event: '$event'
          },
          count: { $sum: 1 }
        }
      },
      { $sort: { '_id.date': -1, '_id.event': 1 } }
    ])
    
    return await cursor.toArray()
  } catch (error) {
    console.error('Error getting daily metrics:', error)
    return []
  }
}