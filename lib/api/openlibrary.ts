import { Book, SearchFilters } from '@/types'

interface OpenLibraryDoc {
  key: string
  title: string
  author_name?: string[]
  subject?: string[]
  language?: string[]
  cover_i?: number
  first_publish_year?: number
}

interface OpenLibraryResponse {
  docs: OpenLibraryDoc[]
  numFound: number
  start: number
}

export async function searchOpenLibrary(
  query: string,
  filters: SearchFilters = {}
): Promise<{ books: Book[], total: number }> {
  const { page = 1, limit = 20, language, subject } = filters
  
  const params = new URLSearchParams({
    q: query,
    page: page.toString(),
    limit: limit.toString(),
    fields: 'key,title,author_name,subject,language,cover_i,first_publish_year'
  })
  
  if (language) params.append('language', language)
  if (subject) params.append('subject', subject)
  
  const response = await fetch(
    `https://openlibrary.org/search.json?${params}`,
    { next: { revalidate: 3600 } }
  )
  
  if (!response.ok) throw new Error('OpenLibrary API error')
  
  const data: OpenLibraryResponse = await response.json()
  
  const books: Book[] = data.docs.map(doc => ({
    olid: doc.key.replace('/works/', ''),
    title: doc.title,
    authors: doc.author_name || [],
    subjects: doc.subject || [],
    languages: doc.language || ['en'],
    coverUrl: doc.cover_i ? `https://covers.openlibrary.org/b/id/${doc.cover_i}-L.jpg` : undefined,
    source: 'openlibrary' as const,
    createdAt: new Date(),
    updatedAt: new Date()
  }))
  
  return { books, total: data.numFound }
}

export async function getOpenLibraryBook(olid: string): Promise<Book | null> {
  try {
    const response = await fetch(
      `https://openlibrary.org/works/${olid}.json`,
      { next: { revalidate: 86400 } }
    )
    
    if (!response.ok) return null
    
    const data = await response.json()
    
    return {
      olid,
      title: data.title,
      authors: data.authors?.map((a: any) => a.author?.name || a.name) || [],
      subjects: data.subjects || [],
      languages: ['en'],
      description: data.description?.value || data.description,
      coverUrl: data.covers?.[0] ? `https://covers.openlibrary.org/b/id/${data.covers[0]}-L.jpg` : undefined,
      source: 'openlibrary',
      createdAt: new Date(),
      updatedAt: new Date()
    }
  } catch {
    return null
  }
}