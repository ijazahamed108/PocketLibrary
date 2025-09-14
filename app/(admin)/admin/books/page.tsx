import { getServerSession } from 'next-auth'
import { redirect } from 'next/navigation'
import { authOptions } from '@/lib/auth/config'
import { Navigation } from '@/components/Navigation'
import { BookManagement } from '@/components/admin/BookManagement'

export default async function AdminBooksPage() {
  const session = await getServerSession(authOptions)
  
  if (!session?.user || session.user.role !== 'admin') {
    redirect('/login')
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100">
      <Navigation />
      
      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Book Management</h1>
          <p className="text-gray-600">Upload and manage offline books</p>
        </div>

        <BookManagement />
      </main>
    </div>
  )
}