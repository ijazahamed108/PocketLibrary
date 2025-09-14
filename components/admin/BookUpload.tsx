'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { CloudArrowUpIcon, DocumentIcon, PhotoIcon, LinkIcon } from '@heroicons/react/24/outline'

interface BookUploadProps {
  onBookUploaded: () => void
}

export function BookUpload({ onBookUploaded }: BookUploadProps) {
  const [formData, setFormData] = useState({
    title: '',
    authors: '',
    genre: '',
    description: ''
  })
  const [uploadMethod, setUploadMethod] = useState<'file' | 'url'>('file')
  const [posterFile, setPosterFile] = useState<File | null>(null)
  const [pdfFile, setPdfFile] = useState<File | null>(null)
  const [posterUrl, setPosterUrl] = useState('')
  const [pdfUrl, setPdfUrl] = useState('')
  const [isUploading, setIsUploading] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsUploading(true)
    setError('')

    try {
      const uploadData = new FormData()
      uploadData.append('title', formData.title)
      uploadData.append('authors', formData.authors)
      uploadData.append('genre', formData.genre)
      uploadData.append('description', formData.description)
      uploadData.append('uploadMethod', uploadMethod)
      
      if (uploadMethod === 'file') {
        if (posterFile) uploadData.append('poster', posterFile)
        if (pdfFile) uploadData.append('pdf', pdfFile)
      } else {
        uploadData.append('posterUrl', posterUrl)
        uploadData.append('pdfUrl', pdfUrl)
      }

      const response = await fetch('/api/admin/offline-books', {
        method: 'POST',
        body: uploadData
      })

      if (response.ok) {
        setFormData({ title: '', authors: '', genre: '', description: '' })
        setPosterFile(null)
        setPdfFile(null)
        setPosterUrl('')
        setPdfUrl('')
        onBookUploaded()
      } else {
        const errorData = await response.json()
        setError(errorData.error || 'Failed to upload book')
      }
    } catch (error) {
      setError('Error uploading book')
    } finally {
      setIsUploading(false)
    }
  }

  return (
    <Card className="bg-white/80 backdrop-blur-sm">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <CloudArrowUpIcon className="h-5 w-5" />
          Upload New Book
        </CardTitle>
      </CardHeader>
      
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">Title *</label>
              <Input
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                required
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium mb-1">Authors * (comma separated)</label>
              <Input
                value={formData.authors}
                onChange={(e) => setFormData({ ...formData, authors: e.target.value })}
                placeholder="Author 1, Author 2"
                required
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">Genre *</label>
              <select
                value={formData.genre}
                onChange={(e) => setFormData({ ...formData, genre: e.target.value })}
                className="w-full h-9 px-3 border border-gray-200 rounded-md bg-white focus:border-purple-500 focus:ring-1 focus:ring-purple-500"
                required
              >
                <option value="">Select Genre</option>
                <option value="Fiction">Fiction</option>
                <option value="Non-Fiction">Non-Fiction</option>
                <option value="Science">Science</option>
                <option value="History">History</option>
                <option value="Biography">Biography</option>
                <option value="Philosophy">Philosophy</option>
                <option value="Poetry">Poetry</option>
                <option value="Children">Children</option>
                <option value="Mystery">Mystery</option>
                <option value="Romance">Romance</option>
                <option value="Fantasy">Fantasy</option>
                <option value="Horror">Horror</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Description</label>
            <textarea
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              className="w-full h-20 px-3 py-2 border border-gray-200 rounded-md bg-white focus:border-purple-500 focus:ring-1 focus:ring-purple-500 resize-none"
              placeholder="Brief description of the book..."
            />
          </div>

          {/* Upload Method Toggle */}
          <div className="border rounded-lg p-4 bg-gray-50">
            <label className="block text-sm font-medium mb-3">Upload Method</label>
            <div className="flex gap-4">
              <label className="flex items-center">
                <input
                  type="radio"
                  value="file"
                  checked={uploadMethod === 'file'}
                  onChange={(e) => setUploadMethod(e.target.value as 'file' | 'url')}
                  className="mr-2"
                />
                <DocumentIcon className="h-4 w-4 mr-1" />
                Upload Files
              </label>
              <label className="flex items-center">
                <input
                  type="radio"
                  value="url"
                  checked={uploadMethod === 'url'}
                  onChange={(e) => setUploadMethod(e.target.value as 'file' | 'url')}
                  className="mr-2"
                />
                <LinkIcon className="h-4 w-4 mr-1" />
                Use URLs
              </label>
            </div>
          </div>

          {uploadMethod === 'file' ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-2">Book Poster *</label>
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-4 text-center hover:border-purple-500 transition-colors">
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => setPosterFile(e.target.files?.[0] || null)}
                    className="hidden"
                    id="poster-upload"
                    required
                  />
                  <label htmlFor="poster-upload" className="cursor-pointer">
                    <PhotoIcon className="h-8 w-8 text-gray-400 mx-auto mb-2" />
                    <p className="text-sm text-gray-600">
                      {posterFile ? posterFile.name : 'Click to upload poster'}
                    </p>
                    <p className="text-xs text-gray-400 mt-1">PNG, JPG up to 5MB</p>
                  </label>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">PDF File *</label>
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-4 text-center hover:border-purple-500 transition-colors">
                  <input
                    type="file"
                    accept=".pdf"
                    onChange={(e) => setPdfFile(e.target.files?.[0] || null)}
                    className="hidden"
                    id="pdf-upload"
                    required
                  />
                  <label htmlFor="pdf-upload" className="cursor-pointer">
                    <DocumentIcon className="h-8 w-8 text-gray-400 mx-auto mb-2" />
                    <p className="text-sm text-gray-600">
                      {pdfFile ? pdfFile.name : 'Click to upload PDF'}
                    </p>
                    <p className="text-xs text-gray-400 mt-1">PDF up to 50MB</p>
                  </label>
                </div>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-2">Poster URL *</label>
                <Input
                  type="url"
                  value={posterUrl}
                  onChange={(e) => setPosterUrl(e.target.value)}
                  placeholder="https://example.com/poster.jpg"
                  required
                />
                <p className="text-xs text-gray-400 mt-1">Direct link to image file</p>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">PDF URL *</label>
                <Input
                  type="url"
                  value={pdfUrl}
                  onChange={(e) => setPdfUrl(e.target.value)}
                  placeholder="https://example.com/book.pdf"
                  required
                />
                <p className="text-xs text-gray-400 mt-1">Direct link to PDF file</p>
              </div>
            </div>
          )}

          {error && (
            <div className="text-red-600 text-sm bg-red-50 p-3 rounded-md border border-red-200">
              {error}
            </div>
          )}

          <Button
            type="submit"
            disabled={isUploading}
            className="w-full bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700"
          >
            {isUploading ? 'Uploading...' : 'Upload Book'}
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}