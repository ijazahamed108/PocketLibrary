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

    const { bookId, page, location, note } = await request.json()
    if (!bookId) {
      return NextResponse.json({ error: 'Book ID required' }, { status: 400 })
    }

    const client = await clientPromise
    const db = client.db(DB_NAME)
    
    const userId = new ObjectId(session.user.id)
    const bookObjectId = ObjectId.isValid(bookId) ? new ObjectId(bookId) : null

    // Check if already bookmarked
    const existingBookmark = await db.collection('bookmarks').findOne({
      userId,
      $or: bookObjectId ? [{ bookId: bookObjectId }] : [{ bookId }]
    })

    if (existingBookmark) {
      // Remove bookmark
      await db.collection('bookmarks').deleteOne({ _id: existingBookmark._id })
    } else {
      // Add bookmark
      await db.collection('bookmarks').insertOne({
        userId,
        bookId: bookObjectId || bookId,
        page,
        location,
        note,
        createdAt: new Date()
      })
      
      // Record metric
      await recordMetric('bookmark', session.user.id, bookId)
    }

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Bookmark error:', error)
    return NextResponse.json({ error: 'Internal error' }, { status: 500 })
  }
}