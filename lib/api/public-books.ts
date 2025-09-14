import { Book } from '@/types'

// Standard Ebooks - High quality public domain books
export async function getStandardEbooks(limit: number = 20): Promise<{ books: Book[] }> {
  try {
    const books: Book[] = [
      {
        olid: 'se-pride-prejudice',
        title: 'Pride and Prejudice',
        authors: ['Jane Austen'],
        subjects: ['Fiction', 'Romance', 'Classic Literature'],
        languages: ['en'],
        source: 'standard-ebooks' as const,
        downloadUrl: 'https://standardebooks.org/ebooks/jane-austen/pride-and-prejudice',
        description: 'A romantic novel of manners written by Jane Austen.',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        olid: 'se-frankenstein',
        title: 'Frankenstein',
        authors: ['Mary Shelley'],
        subjects: ['Fiction', 'Horror', 'Science Fiction', 'Gothic'],
        languages: ['en'],
        source: 'standard-ebooks' as const,
        downloadUrl: 'https://standardebooks.org/ebooks/mary-shelley/frankenstein',
        description: 'A Gothic novel about a scientist who creates life.',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        olid: 'se-dracula',
        title: 'Dracula',
        authors: ['Bram Stoker'],
        subjects: ['Fiction', 'Horror', 'Gothic', 'Vampire'],
        languages: ['en'],
        source: 'standard-ebooks' as const,
        downloadUrl: 'https://standardebooks.org/ebooks/bram-stoker/dracula',
        description: 'The classic vampire novel that defined the genre.',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        olid: 'se-alice-wonderland',
        title: "Alice's Adventures in Wonderland",
        authors: ['Lewis Carroll'],
        subjects: ['Fiction', 'Fantasy', 'Children', 'Classic'],
        languages: ['en'],
        source: 'standard-ebooks' as const,
        downloadUrl: 'https://standardebooks.org/ebooks/lewis-carroll/alices-adventures-in-wonderland',
        description: 'A beloved children\'s fantasy novel.',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        olid: 'se-sherlock-holmes',
        title: 'The Adventures of Sherlock Holmes',
        authors: ['Arthur Conan Doyle'],
        subjects: ['Fiction', 'Mystery', 'Detective', 'Classic'],
        languages: ['en'],
        source: 'standard-ebooks' as const,
        downloadUrl: 'https://standardebooks.org/ebooks/arthur-conan-doyle/the-adventures-of-sherlock-holmes',
        description: 'Classic detective stories featuring Sherlock Holmes.',
        createdAt: new Date(),
        updatedAt: new Date()
      }
    ]
    
    return { books: books.slice(0, limit) }
  } catch (error) {
    console.error('Standard Ebooks error:', error)
    return { books: [] }
  }
}

// Enhanced Gutenberg with direct PDF links
async function searchGutenbergBooks(query: string, limit: number = 10): Promise<{ books: Book[] }> {
  try {
    const books: Book[] = [
      {
        gutenbergId: 1342,
        title: 'Pride and Prejudice',
        authors: ['Jane Austen'],
        subjects: ['Fiction', 'Romance'],
        languages: ['en'],
        source: 'gutenberg' as const,
        downloadUrl: 'https://www.gutenberg.org/files/1342/1342-pdf.pdf',
        coverUrl: 'https://www.gutenberg.org/cache/epub/1342/pg1342.cover.medium.jpg',
        description: 'A romantic novel by Jane Austen.',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        gutenbergId: 11,
        title: "Alice's Adventures in Wonderland",
        authors: ['Lewis Carroll'],
        subjects: ['Fiction', 'Fantasy', 'Children'],
        languages: ['en'],
        source: 'gutenberg' as const,
        downloadUrl: 'https://www.gutenberg.org/files/11/11-pdf.pdf',
        coverUrl: 'https://www.gutenberg.org/cache/epub/11/pg11.cover.medium.jpg',
        description: 'A children\'s fantasy novel.',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        gutenbergId: 84,
        title: 'Frankenstein',
        authors: ['Mary Shelley'],
        subjects: ['Fiction', 'Horror', 'Science Fiction'],
        languages: ['en'],
        source: 'gutenberg' as const,
        downloadUrl: 'https://www.gutenberg.org/files/84/84-pdf.pdf',
        coverUrl: 'https://www.gutenberg.org/cache/epub/84/pg84.cover.medium.jpg',
        description: 'A Gothic novel about creating life.',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        gutenbergId: 1661,
        title: 'The Adventures of Sherlock Holmes',
        authors: ['Arthur Conan Doyle'],
        subjects: ['Fiction', 'Mystery', 'Detective'],
        languages: ['en'],
        source: 'gutenberg' as const,
        downloadUrl: 'https://www.gutenberg.org/files/1661/1661-pdf.pdf',
        coverUrl: 'https://www.gutenberg.org/cache/epub/1661/pg1661.cover.medium.jpg',
        description: 'Classic detective stories.',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        gutenbergId: 345,
        title: 'Dracula',
        authors: ['Bram Stoker'],
        subjects: ['Fiction', 'Horror', 'Gothic'],
        languages: ['en'],
        source: 'gutenberg' as const,
        downloadUrl: 'https://www.gutenberg.org/files/345/345-pdf.pdf',
        coverUrl: 'https://www.gutenberg.org/cache/epub/345/pg345.cover.medium.jpg',
        description: 'The classic vampire novel.',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        gutenbergId: 2701,
        title: 'Moby Dick',
        authors: ['Herman Melville'],
        subjects: ['Fiction', 'Adventure', 'Classic'],
        languages: ['en'],
        source: 'gutenberg' as const,
        downloadUrl: 'https://www.gutenberg.org/files/2701/2701-pdf.pdf',
        coverUrl: 'https://www.gutenberg.org/cache/epub/2701/pg2701.cover.medium.jpg',
        description: 'The epic tale of Captain Ahab and the white whale.',
        createdAt: new Date(),
        updatedAt: new Date()
      }
    ]
    
    return { books: books.slice(0, limit) }
  } catch (error) {
    return { books: [] }
  }
}

// Public Domain Books Collection
export async function getPublicDomainBooks(category: string = '', limit: number = 20): Promise<{ books: Book[] }> {
  try {
    const allBooks: Book[] = [
      // Fiction
      {
        olid: 'pd-great-gatsby',
        title: 'The Great Gatsby',
        authors: ['F. Scott Fitzgerald'],
        subjects: ['Fiction', 'American Literature', 'Classic'],
        languages: ['en'],
        source: 'archive' as const,
        downloadUrl: 'https://archive.org/details/greatgatsby00fitz',
        description: 'A classic American novel set in the Jazz Age.',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        olid: 'pd-jane-eyre',
        title: 'Jane Eyre',
        authors: ['Charlotte Brontë'],
        subjects: ['Fiction', 'Romance', 'Gothic', 'Classic'],
        languages: ['en'],
        source: 'archive' as const,
        downloadUrl: 'https://archive.org/details/janeeyre00bron',
        description: 'A Gothic romance novel by Charlotte Brontë.',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      // Science
      {
        olid: 'pd-origin-species',
        title: 'On the Origin of Species',
        authors: ['Charles Darwin'],
        subjects: ['Science', 'Biology', 'Evolution'],
        languages: ['en'],
        source: 'archive' as const,
        downloadUrl: 'https://archive.org/details/onoriginofspecie00darw',
        description: 'Darwin\'s groundbreaking work on evolution.',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      // History
      {
        olid: 'pd-common-sense',
        title: 'Common Sense',
        authors: ['Thomas Paine'],
        subjects: ['History', 'Politics', 'American Revolution'],
        languages: ['en'],
        source: 'archive' as const,
        downloadUrl: 'https://archive.org/details/commonsense00pain',
        description: 'Influential pamphlet advocating American independence.',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      // Philosophy
      {
        olid: 'pd-republic',
        title: 'The Republic',
        authors: ['Plato'],
        subjects: ['Philosophy', 'Politics', 'Ancient Philosophy'],
        languages: ['en'],
        source: 'archive' as const,
        downloadUrl: 'https://archive.org/details/republic00plat',
        description: 'Plato\'s influential work on justice and the ideal state.',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      // Poetry
      {
        olid: 'pd-leaves-grass',
        title: 'Leaves of Grass',
        authors: ['Walt Whitman'],
        subjects: ['Poetry', 'American Literature'],
        languages: ['en'],
        source: 'archive' as const,
        downloadUrl: 'https://archive.org/details/leavesofgrass00whit',
        description: 'Walt Whitman\'s collection of poetry.',
        createdAt: new Date(),
        updatedAt: new Date()
      }
    ]

    let filteredBooks = allBooks
    if (category && category !== 'all') {
      filteredBooks = allBooks.filter(book => 
        book.subjects.some(subject => 
          subject.toLowerCase().includes(category.toLowerCase())
        )
      )
    }

    return { books: filteredBooks.slice(0, limit) }
  } catch (error) {
    console.error('Public domain books error:', error)
    return { books: [] }
  }
}

// Combine all sources
export async function searchAllPublicBooks(query: string = '', category: string = '', limit: number = 50): Promise<{ books: Book[] }> {
  try {
    const [standard, gutenberg, publicDomain] = await Promise.allSettled([
      getStandardEbooks(Math.floor(limit * 0.3)),
      searchGutenbergBooks(query || category, Math.floor(limit * 0.4)),
      getPublicDomainBooks(category, Math.floor(limit * 0.3))
    ])
    
    const allBooks = [
      ...(standard.status === 'fulfilled' ? standard.value.books : []),
      ...(gutenberg.status === 'fulfilled' ? gutenberg.value.books : []),
      ...(publicDomain.status === 'fulfilled' ? publicDomain.value.books : [])
    ]
    
    // Filter by query if provided
    let filteredBooks = allBooks
    if (query) {
      filteredBooks = allBooks.filter(book =>
        book.title.toLowerCase().includes(query.toLowerCase()) ||
        book.authors.some(author => author.toLowerCase().includes(query.toLowerCase())) ||
        book.subjects.some(subject => subject.toLowerCase().includes(query.toLowerCase()))
      )
    }
    
    // Remove duplicates by title
    const uniqueBooks = filteredBooks.filter((book, index, self) => 
      index === self.findIndex(b => b.title.toLowerCase() === book.title.toLowerCase())
    )
    
    return { books: uniqueBooks.slice(0, limit) }
  } catch (error) {
    console.error('Error searching all public books:', error)
    return { books: [] }
  }
}