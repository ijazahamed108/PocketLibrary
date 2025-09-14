'use client'

import { useState, useEffect } from 'react'
import { BookUpload } from './BookUpload'
import { OfflineBook } from '@/lib/services/offline-books'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { TrashIcon, EyeIcon } from '@heroicons/react/24/outline'

export function BookManagement() {
  const [books, setBooks] = useState<OfflineBook[]>([])
  const [loading, setLoading] = useState(true)

  const fetchBooks = async () => {
    try {
      const response = await fetch('/api/admin/offline-books')
      if (response.ok) {
        const data = await response.json()
        setBooks(data)
      }
    } catch (error) {
      console.error('Error fetching books:', error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchBooks()
  }, [])

  const handleBookUploaded = () => {
    fetchBooks()
  }

  const handleDeleteBook = async (bookId: string) => {
    if (!confirm('Are you sure you want to delete this book?')) return

    try {
      const response = await fetch(`/api/admin/offline-books/${bookId}`, {
        method: 'DELETE'
      })

      if (response.ok) {
        setBooks(books.filter(book => book._id?.toString() !== bookId))
      } else {
        alert('Failed to delete book')
      }
    } catch (error) {
      alert('Error deleting book')
    }
  }

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes'
    const k = 1024
    const sizes = ['Bytes', 'KB', 'MB', 'GB']
    const i = Math.floor(Math.log(bytes) / Math.log(k))
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i]
  }

  return (
    <div className="space-y-8">
      <BookUpload onBookUploaded={handleBookUploaded} />

      <div>
        <h2 className="text-2xl font-semibold text-gray-900 mb-6">Uploaded Books ({books.length})</h2>
        
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="animate-pulse">
                <div className="bg-gray-200 h-80 rounded-lg"></div>
              </div>
            ))}
          </div>
        ) : books.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-500">No books uploaded yet</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {books.map((book) => (
              <Card key={book._id?.toString()} className="bg-white/80 backdrop-blur-sm overflow-hidden">
                <div className="relative h-48">
                  <img
                    src={book.posterUrl}
                    alt={book.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-2 right-2 flex gap-2">
                    <Button
                      size="sm"
                      variant="outline"
                      className="bg-white/90 backdrop-blur-sm"
                      onClick={() => window.open(book.pdfUrl, '_blank')}
                    >
                      <EyeIcon className="h-4 w-4" />
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      className="bg-white/90 backdrop-blur-sm text-red-600 hover:text-red-700"
                      onClick={() => handleDeleteBook(book._id!.toString())}
                    >
                      <TrashIcon className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
                
                <CardContent className="p-4">
                  <h3 className="font-semibold text-gray-900 mb-2 line-clamp-2">
                    {book.title}
                  </h3>
                  
                  <p className="text-sm text-gray-600 mb-2">
                    {book.authors.join(', ')}
                  </p>
                  
                  <div className="flex items-center justify-between text-xs text-gray-500 mb-2">
                    <span className="bg-gray-100 px-2 py-1 rounded">{book.genre}</span>
                    {book.fileSize && (
                      <span>{formatFileSize(book.fileSize)}</span>
                    )}
                  </div>
                  
                  {book.description && (
                    <p className="text-xs text-gray-500 line-clamp-2">
                      {book.description}
                    </p>
                  )}
                  
                  <p className="text-xs text-gray-400 mt-2">
                    Uploaded: {new Date(book.createdAt).toLocaleDateString()}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}