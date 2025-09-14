import { ObjectId } from 'mongodb'

export interface User {
  _id?: ObjectId
  email: string
  name: string
  password?: string
  role: 'admin' | 'user'
  createdAt: Date
  updatedAt: Date
}

export interface Book {
  _id?: ObjectId
  olid?: string
  gutenbergId?: number
  title: string
  authors: string[]
  subjects: string[]
  languages: string[]
  source: 'openlibrary' | 'gutenberg' | 'archive' | 'standard-ebooks' | 'hathitrust'
  coverUrl?: string
  downloadUrl?: string
  description?: string
  publishedDate?: string
  downloads?: number
  featured?: boolean
  category?: string
  createdAt: Date
  updatedAt: Date
}

export interface UserLibrary {
  _id?: ObjectId
  userId: ObjectId
  bookId: ObjectId
  status: 'reading' | 'completed' | 'want-to-read'
  createdAt: Date
  updatedAt: Date
}

export interface Like {
  _id?: ObjectId
  userId: ObjectId
  bookId: ObjectId
  createdAt: Date
}

export interface Bookmark {
  _id?: ObjectId
  userId: ObjectId
  bookId: ObjectId
  page?: number
  location?: string
  note?: string
  createdAt: Date
  updatedAt: Date
}

export interface ReadingProgress {
  _id?: ObjectId
  userId: ObjectId
  bookId: ObjectId
  currentPage: number
  totalPages: number
  percentage: number
  lastReadAt: Date
  createdAt: Date
  updatedAt: Date
}

export interface Metric {
  _id?: ObjectId
  event: 'book_view' | 'book_download' | 'search' | 'user_signup' | 'user_login'
  userId?: ObjectId
  bookId?: ObjectId
  metadata?: Record<string, any>
  timestamp: Date
}