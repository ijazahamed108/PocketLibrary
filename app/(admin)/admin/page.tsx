import { getServerSession } from 'next-auth'
import { redirect } from 'next/navigation'
import { authOptions } from '@/lib/auth/config'
import { Navigation } from '@/components/Navigation'
import { getDailyMetrics } from '@/lib/services/metrics'
import clientPromise from '@/lib/mongodb'

const DB_NAME = process.env.MONGODB_DB || 'pocket-library'

async function getAdminStats() {
  const client = await clientPromise
  const db = client.db(DB_NAME)
  
  const [
    totalUsers,
    totalBooks,
    totalLikes,
    totalBookmarks,
    dailyMetrics
  ] = await Promise.all([
    db.collection('users').countDocuments(),
    db.collection('books').countDocuments(),
    db.collection('likes').countDocuments(),
    db.collection('bookmarks').countDocuments(),
    getDailyMetrics(7)
  ])
  
  return {
    totalUsers,
    totalBooks,
    totalLikes,
    totalBookmarks,
    dailyMetrics
  }
}

export default async function AdminPage() {
  const session = await getServerSession(authOptions)
  
  if (!session?.user?.id || session.user.role !== 'admin') {
    redirect('/login')
  }
  
  const stats = await getAdminStats()
  
  // Group metrics by date
  const metricsByDate = stats.dailyMetrics.reduce((acc: any, metric: any) => {
    const date = metric._id.date
    if (!acc[date]) acc[date] = {}
    acc[date][metric._id.event] = metric.count
    return acc
  }, {})

  return (
    <div className="min-h-screen">
      <Navigation />
      
      <main className="container py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-4">Admin Dashboard</h1>
          <p className="text-gray-600">System overview and metrics</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="card text-center">
            <h3 className="text-3xl font-bold text-blue-600">{stats.totalUsers}</h3>
            <p className="text-gray-600">Total Users</p>
          </div>
          <div className="card text-center">
            <h3 className="text-3xl font-bold text-green-600">{stats.totalBooks}</h3>
            <p className="text-gray-600">Cached Books</p>
          </div>
          <div className="card text-center">
            <h3 className="text-3xl font-bold text-red-600">{stats.totalLikes}</h3>
            <p className="text-gray-600">Total Likes</p>
          </div>
          <div className="card text-center">
            <h3 className="text-3xl font-bold text-purple-600">{stats.totalBookmarks}</h3>
            <p className="text-gray-600">Total Bookmarks</p>
          </div>
        </div>

        <div className="card">
          <h2 className="text-2xl font-semibold mb-6">Daily Activity (Last 7 Days)</h2>
          
          {Object.keys(metricsByDate).length > 0 ? (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b">
                    <th className="text-left py-2">Date</th>
                    <th className="text-left py-2">Page Views</th>
                    <th className="text-left py-2">Reads</th>
                    <th className="text-left py-2">Likes</th>
                    <th className="text-left py-2">Bookmarks</th>
                  </tr>
                </thead>
                <tbody>
                  {Object.entries(metricsByDate)
                    .sort(([a], [b]) => b.localeCompare(a))
                    .map(([date, metrics]: [string, any]) => (
                    <tr key={date} className="border-b">
                      <td className="py-2">{date}</td>
                      <td className="py-2">{metrics.page_viewed || 0}</td>
                      <td className="py-2">{metrics.read || 0}</td>
                      <td className="py-2">{metrics.like || 0}</td>
                      <td className="py-2">{metrics.bookmark || 0}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <p className="text-gray-500">No activity data available</p>
          )}
        </div>
      </main>
    </div>
  )
}