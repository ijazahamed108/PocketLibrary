import { getServerSession } from 'next-auth'
import { redirect } from 'next/navigation'
import { ObjectId } from 'mongodb'
import { authOptions } from '@/lib/auth/config'
import { Navigation } from '@/components/Navigation'
import { BookGrid } from '@/components/BookGrid'
import clientPromise from '@/lib/mongodb'
import { Book } from '@/types'

const DB_NAME = process.env.MONGODB_DB || 'pocket-library'

async function getUserLibrary(userId: string) {
  try {
    const client = await clientPromise
    const db = client.db(DB_NAME)
    
    // Get user's liked books
    const likesResult = await db.collection('likes').find({
      userId: new ObjectId(userId)
    })
    const likes = await likesResult.toArray()
    
    // Get user's bookmarked books
    const bookmarksResult = await db.collection('bookmarks').find({
      userId: new ObjectId(userId)
    })
    const bookmarks = await bookmarksResult.toArray()
    
    // Get book details for liked and bookmarked books
    const bookIds = [
      ...likes.map(like => like.bookId),
      ...bookmarks.map(bookmark => bookmark.bookId)
    ].filter((id, index, arr) => arr.indexOf(id) === index) // Remove duplicates
    
    let books: Book[] = []
    if (bookIds.length > 0) {
      const booksResult = await db.collection<Book>('books').find({
        _id: { $in: bookIds.filter(id => ObjectId.isValid(id)) }
      })
      books = await booksResult.toArray()
    }
    
    return { books, likes: likes.length, bookmarks: bookmarks.length }
  } catch (error) {
    console.error('Error fetching user library:', error)
    return { books: [], likes: 0, bookmarks: 0 }
  }
}

export default async function LibraryPage() {
  const session = await getServerSession(authOptions)
  
  if (!session?.user?.id) {
    redirect('/login')
  }
  
  const { books, likes, bookmarks } = await getUserLibrary(session.user.id)

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100">
      <Navigation />
      
      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">My Library</h1>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
            <div className="bg-white/80 backdrop-blur-sm rounded-xl p-6 text-center border border-gray-200/50 shadow-sm">
              <h3 className="text-2xl font-bold text-blue-600">{books.length}</h3>
              <p className="text-gray-600">Books in Library</p>
            </div>
            <div className="bg-white/80 backdrop-blur-sm rounded-xl p-6 text-center border border-gray-200/50 shadow-sm">
              <h3 className="text-2xl font-bold text-red-600">{likes}</h3>
              <p className="text-gray-600">Liked Books</p>
            </div>
            <div className="bg-white/80 backdrop-blur-sm rounded-xl p-6 text-center border border-gray-200/50 shadow-sm">
              <h3 className="text-2xl font-bold text-green-600">{bookmarks}</h3>
              <p className="text-gray-600">Bookmarked Books</p>
            </div>
          </div>
        </div>

        <section>
          <h2 className="text-2xl font-semibold mb-6 text-gray-900">Your Books</h2>
          {books.length > 0 ? (
            <BookGrid books={books} />
          ) : (
            <div className="text-center py-16 bg-white/60 backdrop-blur-sm rounded-xl border border-gray-200/50">
              <div className="max-w-md mx-auto">
                <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                  </svg>
                </div>
                <h3 className="text-lg font-medium text-gray-900 mb-2">Your library is empty</h3>
                <p className="text-gray-500 mb-4">
                  Start exploring books and add them to your library by liking or bookmarking them
                </p>
                <a 
                  href="/" 
                  className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-lg hover:from-purple-700 hover:to-blue-700 transition-colors"
                >
                  Browse Books
                </a>
              </div>
            </div>
          )}
        </section>
      </main>
    </div>
  )
}