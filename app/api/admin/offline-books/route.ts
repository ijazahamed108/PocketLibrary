import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth/config'
import { createOfflineBook, getAllOfflineBooks } from '@/lib/services/offline-books'
import { ObjectId } from 'mongodb'

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    
    if (!session?.user || session.user.role !== 'admin') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const formData = await request.formData()
    const title = formData.get('title') as string
    const authors = formData.get('authors') as string
    const genre = formData.get('genre') as string
    const description = formData.get('description') as string
    const uploadMethod = formData.get('uploadMethod') as string

    if (!title || !authors || !genre) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 })
    }

    let posterUrl = ''
    let pdfUrl = ''
    let fileSize = 0

    if (uploadMethod === 'file') {
      const posterFile = formData.get('poster') as File
      const pdfFile = formData.get('pdf') as File

      if (!posterFile || !pdfFile) {
        return NextResponse.json({ error: 'Missing files' }, { status: 400 })
      }

      // Save poster file
      const posterBuffer = Buffer.from(await posterFile.arrayBuffer())
      const posterFilename = `poster_${Date.now()}_${posterFile.name}`
      const fs = require('fs')
      const path = require('path')
      
      const posterPath = path.join(process.cwd(), 'public/uploads/posters', posterFilename)
      fs.writeFileSync(posterPath, posterBuffer)

      // Save PDF file
      const pdfBuffer = Buffer.from(await pdfFile.arrayBuffer())
      const pdfFilename = `book_${Date.now()}_${pdfFile.name}`
      const pdfPath = path.join(process.cwd(), 'public/uploads/books', pdfFilename)
      fs.writeFileSync(pdfPath, pdfBuffer)

      posterUrl = `/uploads/posters/${posterFilename}`
      pdfUrl = `/uploads/books/${pdfFilename}`
      fileSize = pdfFile.size
    } else {
      // URL method
      const posterUrlInput = formData.get('posterUrl') as string
      const pdfUrlInput = formData.get('pdfUrl') as string

      if (!posterUrlInput || !pdfUrlInput) {
        return NextResponse.json({ error: 'Missing URLs' }, { status: 400 })
      }

      // Validate URLs
      try {
        new URL(posterUrlInput)
        new URL(pdfUrlInput)
      } catch {
        return NextResponse.json({ error: 'Invalid URLs provided' }, { status: 400 })
      }

      posterUrl = posterUrlInput
      pdfUrl = pdfUrlInput
    }

    const book = await createOfflineBook({
      title,
      authors: authors.split(',').map(a => a.trim()),
      genre,
      description,
      posterUrl,
      pdfUrl,
      fileSize,
      uploadMethod: uploadMethod as 'file' | 'url',
      uploadedBy: new ObjectId(session.user.id)
    })

    return NextResponse.json(book)
  } catch (error) {
    console.error('Error creating offline book:', error)
    return NextResponse.json({ error: 'Failed to create book' }, { status: 500 })
  }
}

export async function GET() {
  try {
    const books = await getAllOfflineBooks()
    return NextResponse.json(books)
  } catch (error) {
    console.error('Error fetching offline books:', error)
    return NextResponse.json({ error: 'Failed to fetch books' }, { status: 500 })
  }
}