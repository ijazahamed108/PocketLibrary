import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { ObjectId } from 'mongodb'
import { authOptions } from '@/lib/auth/config'
import clientPromise from '@/lib/mongodb'
import { recordMetric } from '@/lib/services/metrics'

const DB_NAME = process.env.MONGODB_DB || 'pocket-library'

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { bookId } = await request.json()
    if (!bookId) {
      return NextResponse.json({ error: 'Book ID required' }, { status: 400 })
    }

    const client = await clientPromise
    const db = client.db(DB_NAME)
    
    const userId = new ObjectId(session.user.id)
    const bookObjectId = ObjectId.isValid(bookId) ? new ObjectId(bookId) : null

    // Check if already liked
    const existingLike = await db.collection('likes').findOne({
      userId,
      $or: bookObjectId ? [{ bookId: bookObjectId }] : [{ bookId }]
    })

    if (existingLike) {
      // Unlike
      await db.collection('likes').deleteOne({ _id: existingLike._id })
    } else {
      // Like
      await db.collection('likes').insertOne({
        userId,
        bookId: bookObjectId || bookId,
        createdAt: new Date()
      })
      
      // Record metric
      await recordMetric('like', session.user.id, bookId)
    }

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Like error:', error)
    return NextResponse.json({ error: 'Internal error' }, { status: 500 })
  }
}