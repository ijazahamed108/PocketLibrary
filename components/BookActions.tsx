'use client'

import { useState } from 'react'
import { useSession } from 'next-auth/react'
import { Book } from '@/types'

interface BookActionsProps {
  book: Book
}

export function BookActions({ book }: BookActionsProps) {
  const { data: session } = useSession()
  const [isLiked, setIsLiked] = useState(false)
  const [isBookmarked, setIsBookmarked] = useState(false)
  const [isLoading, setIsLoading] = useState(false)

  const handleRead = () => {
    if (book.downloadUrl) {
      window.open(book.downloadUrl, '_blank')
    }
  }

  const handleLike = async () => {
    if (!session) return
    
    setIsLoading(true)
    try {
      const response = await fetch('/api/books/like', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          bookId: book._id?.toString() || book.olid || book.gutenbergId?.toString()
        })
      })
      
      if (response.ok) {
        setIsLiked(!isLiked)
      }
    } catch (error) {
      console.error('Error liking book:', error)
    } finally {
      setIsLoading(false)
    }
  }

  const handleBookmark = async () => {
    if (!session) return
    
    setIsLoading(true)
    try {
      const response = await fetch('/api/books/bookmark', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          bookId: book._id?.toString() || book.olid || book.gutenbergId?.toString()
        })
      })
      
      if (response.ok) {
        setIsBookmarked(!isBookmarked)
      }
    } catch (error) {
      console.error('Error bookmarking book:', error)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-4">
        {book.downloadUrl && (
          <button
            onClick={handleRead}
            className="btn btn-primary"
          >
            Read Now
          </button>
        )}
        
        {session && (
          <>
            <button
              onClick={handleLike}
              disabled={isLoading}
              className={`btn ${isLiked ? 'btn-primary' : 'btn-secondary'}`}
            >
              {isLiked ? '❤️ Liked' : '🤍 Like'}
            </button>
            
            <button
              onClick={handleBookmark}
              disabled={isLoading}
              className={`btn ${isBookmarked ? 'btn-primary' : 'btn-secondary'}`}
            >
              {isBookmarked ? '🔖 Bookmarked' : '📖 Bookmark'}
            </button>
          </>
        )}
      </div>
      
      {!session && (
        <p className="text-sm text-gray-500">
          Sign in to like and bookmark books
        </p>
      )}
    </div>
  )
}