'use client'

import { useState, useEffect } from 'react'
import { useSession } from 'next-auth/react'
import { motion } from 'framer-motion'
import { OfflineBook } from '@/lib/services/offline-books'
import { Button } from '@/components/ui/button'
import { PDFViewer } from './PDFViewer'
import { DocumentArrowDownIcon, BookOpenIcon, EyeIcon, LinkIcon, DocumentIcon } from '@heroicons/react/24/outline'

export function OfflineBooksSection() {
  const { data: session } = useSession()
  const [books, setBooks] = useState<OfflineBook[]>([])
  const [loading, setLoading] = useState(true)
  const [selectedBook, setSelectedBook] = useState<OfflineBook | null>(null)

  useEffect(() => {
    const fetchBooks = async () => {
      try {
        const response = await fetch('/api/admin/offline-books')
        if (response.ok) {
          const data = await response.json()
          setBooks(data)
        }
      } catch (error) {
        console.error('Error fetching offline books:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchBooks()
  }, [])

  const handleReadBook = (book: OfflineBook) => {
    if (!session) {
      window.location.href = '/login'
      return
    }
    setSelectedBook(book)
  }

  const handleCloseViewer = () => {
    setSelectedBook(null)
  }

  if (loading) {
    return (
      <section className="py-12">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">Offline Books</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className="animate-pulse bg-gray-200 h-80 rounded-lg"></div>
            ))}
          </div>
        </div>
      </section>
    )
  }

  if (books.length === 0) {
    return (
      <section className="py-12">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">Offline Books</h2>
          <div className="text-center py-12">
            <BookOpenIcon className="h-16 w-16 text-gray-300 mx-auto mb-4" />
            <p className="text-xl text-gray-500 mb-2">No offline books available</p>
            <p className="text-gray-400">Check back later for new uploads</p>
          </div>
        </div>
      </section>
    )
  }

  return (
    <>
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-3xl font-bold text-gray-900">Offline Books</h2>
            <span className="text-gray-500">{books.length} books available</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 gap-6">
            {books.map((book, index) => (
              <OfflineBookCard 
                key={book._id?.toString()} 
                book={book} 
                index={index}
                onRead={() => handleReadBook(book)}
                isLoggedIn={!!session}
              />
            ))}
          </div>
        </div>
      </section>

      {/* PDF Viewer */}
      {selectedBook && (
        <PDFViewer
          pdfUrl={selectedBook.pdfUrl}
          bookTitle={selectedBook.title}
          onClose={handleCloseViewer}
        />
      )}
    </>
  )
}

function OfflineBookCard({ 
  book, 
  index, 
  onRead, 
  isLoggedIn 
}: { 
  book: OfflineBook
  index: number
  onRead: () => void
  isLoggedIn: boolean
}) {
  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes'
    const k = 1024
    const sizes = ['Bytes', 'KB', 'MB', 'GB']
    const i = Math.floor(Math.log(bytes) / Math.log(k))
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i]
  }

  const getUploadMethodIcon = () => {
    return book.uploadMethod === 'url' ? (
      <LinkIcon className="h-4 w-4" />
    ) : (
      <DocumentIcon className="h-4 w-4" />
    )
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -5 }}
      className="group cursor-pointer"
    >
      <div className="bg-white/80 backdrop-blur-sm rounded-lg border border-gray-200/50 hover:shadow-lg transition-all duration-300 overflow-hidden h-full">
        <div className="relative h-64">
          <img
            src={book.posterUrl}
            alt={book.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            onError={(e) => {
              const target = e.target as HTMLImageElement
              target.src = '/placeholder-book.png'
            }}
          />
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300"></div>
          
          <div className="absolute top-3 right-3 flex gap-2">
            <span className="inline-flex items-center rounded-md px-2.5 py-0.5 text-xs font-semibold bg-green-100 text-green-800">
              Offline
            </span>
          </div>

          <div className="absolute top-3 left-3 flex gap-2">
            <span className="inline-flex items-center rounded-md px-2.5 py-0.5 text-xs font-semibold bg-white/90 text-gray-700 backdrop-blur-sm">
              {getUploadMethodIcon()}
              <span className="ml-1">{book.uploadMethod === 'url' ? 'URL' : 'File'}</span>
            </span>
            {book.fileSize && (
              <span className="inline-flex items-center rounded-md px-2.5 py-0.5 text-xs font-semibold bg-white/90 text-gray-700 backdrop-blur-sm">
                {formatFileSize(book.fileSize)}
              </span>
            )}
          </div>
        </div>
        
        <div className="p-4">
          <h3 className="font-semibold text-gray-900 mb-2 line-clamp-2">
            {book.title}
          </h3>
          
          <p className="text-sm text-gray-600 mb-2 line-clamp-1">
            {book.authors.join(', ')}
          </p>
          
          <div className="flex items-center justify-between mb-3">
            <span className="inline-flex items-center rounded-md border px-2 py-1 text-xs font-medium text-gray-500 border-gray-200">
              {book.genre}
            </span>
          </div>

          {book.description && (
            <p className="text-xs text-gray-500 mb-3 line-clamp-2">
              {book.description}
            </p>
          )}

          <div className="flex gap-2">
            <Button
              onClick={onRead}
              className="flex-1 bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white"
              size="sm"
            >
              <EyeIcon className="h-4 w-4 mr-2" />
              {isLoggedIn ? 'Read Now' : 'Login to Read'}
            </Button>
            
            <Button
              onClick={(e) => {
                e.stopPropagation()
                window.open(book.pdfUrl, '_blank')
              }}
              variant="outline"
              size="sm"
              className="px-3"
            >
              <DocumentArrowDownIcon className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
    </motion.div>
  )
}