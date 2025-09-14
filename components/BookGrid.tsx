'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Book } from '@/types'

interface BookGridProps {
  books: Book[]
}

export function BookGrid({ books }: BookGridProps) {
  if (books.length === 0) {
    return (
      <div className="text-center py-16">
        <div className="h-16 w-16 text-gray-300 mx-auto mb-4">
          <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
          </svg>
        </div>
        <p className="text-xl text-gray-500 mb-2">No books found</p>
        <p className="text-gray-400">Try adjusting your search criteria</p>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {books.map((book, index) => (
        <BookCard key={book.olid || book.gutenbergId || index} book={book} index={index} />
      ))}
    </div>
  )
}

function BookCard({ book, index }: { book: Book; index: number }) {
  const [imageError, setImageError] = useState(false)
  
  const getBookUrl = () => {
    if (book.downloadUrl) return book.downloadUrl
    if (book.source === 'gutenberg' && book.gutenbergId) {
      return `https://www.gutenberg.org/ebooks/${book.gutenbergId}`
    }
    if (book.olid) {
      return `https://openlibrary.org/works/${book.olid}`
    }
    return '#'
  }

  const openBook = () => {
    const url = getBookUrl()
    if (url !== '#') {
      window.open(url, '_blank')
    }
  }

  const getSourceBadge = () => {
    switch (book.source) {
      case 'archive': return 'Internet Archive'
      case 'standard-ebooks': return 'Standard Ebooks'
      case 'hathitrust': return 'HathiTrust'
      case 'gutenberg': return 'Project Gutenberg'
      case 'openlibrary': return 'Open Library'
      default: return 'Free Book'
    }
  }

  const getSourceColor = () => {
    switch (book.source) {
      case 'archive': return 'bg-blue-100 text-blue-800'
      case 'standard-ebooks': return 'bg-green-100 text-green-800'
      case 'hathitrust': return 'bg-purple-100 text-purple-800'
      case 'gutenberg': return 'bg-orange-100 text-orange-800'
      case 'openlibrary': return 'bg-indigo-100 text-indigo-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -5 }}
      className="group"
    >
      <div className="overflow-hidden hover:shadow-xl transition-all duration-300 bg-white/80 backdrop-blur-sm border-gray-200/50 h-full rounded-xl border shadow">
        <div className="relative">
          {book.coverUrl && !imageError ? (
            <div className="relative h-64 overflow-hidden">
              <img
                src={book.coverUrl}
                alt={book.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                onError={() => setImageError(true)}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </div>
          ) : (
            <div className="h-64 bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center">
              <div className="text-center p-4">
                <div className="h-16 w-16 text-gray-400 mx-auto mb-2">
                  <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                  </svg>
                </div>
                <p className="text-sm text-gray-500 font-medium line-clamp-3">{book.title}</p>
                <p className="text-xs text-gray-400 mt-1">{book.authors[0]}</p>
              </div>
            </div>
          )}
          
          <div className="absolute top-3 right-3">
            <span className={`inline-flex items-center rounded-md px-2.5 py-0.5 text-xs font-semibold ${getSourceColor()}`}>
              {getSourceBadge()}
            </span>
          </div>

          {book.downloads && book.downloads > 1000 && (
            <div className="absolute top-3 left-3">
              <span className="inline-flex items-center rounded-md px-2.5 py-0.5 text-xs font-semibold bg-white/90 text-gray-700 backdrop-blur-sm">
                {book.downloads > 1000000 ? `${Math.floor(book.downloads/1000000)}M` : `${Math.floor(book.downloads/1000)}K`} downloads
              </span>
            </div>
          )}
        </div>
        
        <div className="p-4 flex flex-col flex-1">
          <h3 className="font-semibold text-gray-900 mb-2 line-clamp-2 flex-1">
            {book.title}
          </h3>
          
          <p className="text-sm text-gray-600 mb-3 line-clamp-1">
            {book.authors.slice(0, 2).join(', ')}
          </p>
          
          {book.description && (
            <p className="text-xs text-gray-500 mb-3 line-clamp-2">
              {book.description}
            </p>
          )}
          
          {book.subjects.length > 0 && (
            <div className="flex flex-wrap gap-1 mb-3">
              {book.subjects.slice(0, 3).map((subject) => (
                <span
                  key={subject}
                  className="inline-flex items-center rounded-md border px-2 py-1 text-xs font-medium text-gray-500 border-gray-200"
                >
                  {subject}
                </span>
              ))}
            </div>
          )}

          <button
            onClick={openBook}
            className="w-full bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white mt-auto h-8 rounded-md px-3 text-xs inline-flex items-center justify-center font-medium transition-colors"
          >
            {book.downloadUrl?.includes('.pdf') ? (
              <>
                <svg className="h-4 w-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                Read PDF
              </>
            ) : (
              <>
                <svg className="h-4 w-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                </svg>
                Read Online
              </>
            )}
          </button>
        </div>
      </div>
    </motion.div>
  )
}