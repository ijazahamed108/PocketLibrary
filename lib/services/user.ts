import { ObjectId } from 'mongodb'
import bcrypt from 'bcrypt'
import clientPromise from '@/lib/mongodb'
import { User } from '@/types'

const DB_NAME = process.env.MONGODB_DB || 'pocket-library'

export async function createUser(userData: {
  email: string
  name: string
  password: string
  role: 'admin' | 'user'
}): Promise<User> {
  const client = await clientPromise
  const db = client.db(DB_NAME)
  
  const hashedPassword = await bcrypt.hash(userData.password, 12)
  
  const user = {
    email: userData.email,
    name: userData.name,
    password: hashedPassword,
    role: userData.role,
    createdAt: new Date(),
    updatedAt: new Date()
  }
  
  const result = await db.collection<User>('users').insertOne(user as User)
  
  return {
    ...user,
    _id: result.insertedId
  }
}

export async function getUserByEmail(email: string): Promise<User | null> {
  const client = await clientPromise
  const db = client.db(DB_NAME)
  
  return await db.collection<User>('users').findOne({ email })
}

export async function getUserById(id: string): Promise<User | null> {
  const client = await clientPromise
  const db = client.db(DB_NAME)
  
  return await db.collection<User>('users').findOne({ _id: new ObjectId(id) })
}

export async function getAllUsers(): Promise<User[]> {
  const client = await clientPromise
  const db = client.db(DB_NAME)
  
  const cursor = db.collection<User>('users').find({}).sort({ createdAt: -1 })
  return await cursor.toArray()
}

export async function updateUser(id: string, updates: {
  name?: string
  email?: string
  password?: string
  role?: 'admin' | 'user'
}): Promise<User | null> {
  const client = await clientPromise
  const db = client.db(DB_NAME)
  
  const updateData: any = {
    ...updates,
    updatedAt: new Date()
  }
  
  if (updates.password) {
    updateData.password = await bcrypt.hash(updates.password, 12)
  }
  
  const result = await db.collection<User>('users').findOneAndUpdate(
    { _id: new ObjectId(id) },
    { $set: updateData },
    { returnDocument: 'after' }
  )
  
  return result
}

export async function deleteUser(id: string): Promise<boolean> {
  const client = await clientPromise
  const db = client.db(DB_NAME)
  
  const result = await db.collection('users').deleteOne({ _id: new ObjectId(id) })
  return result.deletedCount > 0
}