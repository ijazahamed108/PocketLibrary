import { notFound } from 'next/navigation'
import Image from 'next/image'
import { Navigation } from '@/components/Navigation'
import { BookActions } from '@/components/BookActions'
import { getOpenLibraryBook } from '@/lib/api/openlibrary'
import { getGutenbergBook } from '@/lib/api/gutenberg'
import { upsertBook } from '@/lib/services/book'
import { recordMetric } from '@/lib/services/metrics'

interface BookPageProps {
  params: { id: string }
}

async function getBookDetails(id: string) {
  let book = null

  // Try OpenLibrary first (OLID format)
  if (id.startsWith('OL') || !id.match(/^\d+$/)) {
    book = await getOpenLibraryBook(id)
  } else {
    // Try Gutenberg (numeric ID)
    const gutenbergId = parseInt(id)
    if (!isNaN(gutenbergId)) {
      book = await getGutenbergBook(gutenbergId)
    }
  }

  if (book) {
    // Cache book in database
    await upsertBook(book)
    // Record page view metric
    await recordMetric('page_viewed', undefined, undefined, { bookId: id })
  }

  return book
}

export default async function BookPage({ params }: BookPageProps) {
  const book = await getBookDetails(params.id)

  if (!book) {
    notFound()
  }

  return (
    <div className="min-h-screen">
      <Navigation />
      
      <main className="container py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="md:col-span-1">
            {book.coverUrl ? (
              <div className="relative aspect-[3/4] w-full max-w-sm mx-auto">
                <Image
                  src={book.coverUrl}
                  alt={book.title}
                  fill
                  className="object-cover rounded-lg shadow-lg"
                  priority
                />
              </div>
            ) : (
              <div className="aspect-[3/4] w-full max-w-sm mx-auto bg-gray-200 rounded-lg flex items-center justify-center">
                <span className="text-gray-400">No Cover Available</span>
              </div>
            )}
          </div>

          <div className="md:col-span-2">
            <div className="mb-6">
              <h1 className="text-3xl font-bold mb-2">{book.title}</h1>
              <p className="text-xl text-gray-600 mb-4">
                by {book.authors.join(', ')}
              </p>
              
              <div className="flex items-center space-x-4 mb-4">
                <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm">
                  {book.source === 'openlibrary' ? 'Open Library' : 'Project Gutenberg'}
                </span>
                <span className="text-gray-500">
                  {book.languages.join(', ')}
                </span>
              </div>

              {book.description && (
                <div className="mb-6">
                  <h2 className="text-lg font-semibold mb-2">Description</h2>
                  <p className="text-gray-700 leading-relaxed">
                    {book.description}
                  </p>
                </div>
              )}

              {book.subjects.length > 0 && (
                <div className="mb-6">
                  <h2 className="text-lg font-semibold mb-2">Subjects</h2>
                  <div className="flex flex-wrap gap-2">
                    {book.subjects.slice(0, 10).map((subject) => (
                      <span
                        key={subject}
                        className="bg-gray-100 text-gray-700 px-2 py-1 rounded text-sm"
                      >
                        {subject}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <BookActions book={book} />
          </div>
        </div>
      </main>
    </div>
  )
}