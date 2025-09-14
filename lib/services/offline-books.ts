import { ObjectId } from 'mongodb'
import clientPromise from '@/lib/mongodb'

const DB_NAME = process.env.MONGODB_DB || 'pocket-library'

export interface OfflineBook {
  _id?: ObjectId
  title: string
  authors: string[]
  genre: string
  description?: string
  posterUrl: string
  pdfUrl: string
  fileSize?: number
  uploadMethod: 'file' | 'url'
  uploadedBy: ObjectId
  createdAt: Date
  updatedAt: Date
}

export async function createOfflineBook(bookData: Omit<OfflineBook, '_id' | 'createdAt' | 'updatedAt'>): Promise<OfflineBook> {
  const client = await clientPromise
  const db = client.db(DB_NAME)
  
  const book = {
    ...bookData,
    createdAt: new Date(),
    updatedAt: new Date()
  }
  
  const result = await db.collection<OfflineBook>('offlineBooks').insertOne(book as OfflineBook)
  
  return {
    ...book,
    _id: result.insertedId
  }
}

export async function getAllOfflineBooks(): Promise<OfflineBook[]> {
  const client = await clientPromise
  const db = client.db(DB_NAME)
  
  const cursor = db.collection<OfflineBook>('offlineBooks').find({}).sort({ createdAt: -1 })
  return await cursor.toArray()
}

export async function getOfflineBookById(id: string): Promise<OfflineBook | null> {
  const client = await clientPromise
  const db = client.db(DB_NAME)
  
  return await db.collection<OfflineBook>('offlineBooks').findOne({ _id: new ObjectId(id) })
}

export async function updateOfflineBook(id: string, updates: Partial<OfflineBook>): Promise<OfflineBook | null> {
  const client = await clientPromise
  const db = client.db(DB_NAME)
  
  const result = await db.collection<OfflineBook>('offlineBooks').findOneAndUpdate(
    { _id: new ObjectId(id) },
    { $set: { ...updates, updatedAt: new Date() } },
    { returnDocument: 'after' }
  )
  
  return result
}

export async function deleteOfflineBook(id: string): Promise<boolean> {
  const client = await clientPromise
  const db = client.db(DB_NAME)
  
  const result = await db.collection('offlineBooks').deleteOne({ _id: new ObjectId(id) })
  return result.deletedCount > 0
}