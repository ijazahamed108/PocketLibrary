import { ObjectId } from 'mongodb'
import clientPromise from '@/lib/mongodb'
import { Book } from '@/types'

const DB_NAME = process.env.MONGODB_DB || 'pocket-library'

export async function createBook(bookData: Omit<Book, '_id' | 'createdAt' | 'updatedAt'>): Promise<Book> {
  const client = await clientPromise
  const db = client.db(DB_NAME)
  
  const book: Omit<Book, '_id'> = {
    ...bookData,
    createdAt: new Date(),
    updatedAt: new Date()
  }
  
  const result = await db.collection<Book>('books').insertOne(book as Book)
  return { ...book, _id: result.insertedId }
}

export async function getBookById(id: string): Promise<Book | null> {
  const client = await clientPromise
  const db = client.db(DB_NAME)
  
  return await db.collection<Book>('books').findOne({ _id: new ObjectId(id) })
}

export async function getBookByOlid(olid: string): Promise<Book | null> {
  const client = await clientPromise
  const db = client.db(DB_NAME)
  
  return await db.collection<Book>('books').findOne({ olid })
}

export async function getBookByGutenbergId(gutenbergId: number): Promise<Book | null> {
  const client = await clientPromise
  const db = client.db(DB_NAME)
  
  return await db.collection<Book>('books').findOne({ gutenbergId })
}

export async function upsertBook(book: Omit<Book, '_id' | 'createdAt' | 'updatedAt'>): Promise<Book> {
  const client = await clientPromise
  const db = client.db(DB_NAME)
  
  const filter = book.olid ? { olid: book.olid } : { gutenbergId: book.gutenbergId }
  
  const result = await db.collection<Book>('books').findOneAndUpdate(
    filter,
    {
      $set: { ...book, updatedAt: new Date() },
      $setOnInsert: { createdAt: new Date() }
    },
    { upsert: true, returnDocument: 'after' }
  )
  
  return result!
}