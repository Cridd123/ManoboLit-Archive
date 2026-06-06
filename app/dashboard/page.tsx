'use client'

import { mockEntries } from '@/lib/mockData'
import { Genre, Theme } from '@/types'
import ArchiveFilters from '@/components/ArchiveFilters'

export default function DashboardPage() {
  // Calculate statistics
  const totalEntries = mockEntries.length
  const oralLiteratureCount = mockEntries.filter(e => e.type === 'ORAL_LITERATURE').length
  const folkSongCount = mockEntries.filter(e => e.type === 'FOLK_SONG').length
  const classifiedCount = mockEntries.filter(e => e.genre).length
  const avgConfidence = 85 // Mock average confidence score

  // Genre distribution
  const genreDistribution = mockEntries.reduce((acc, entry) => {
    acc[entry.genre] = (acc[entry.genre] || 0) + 1
    return acc
  }, {} as Record<Genre, number>)

  // Theme frequency
  const themeFrequency = mockEntries.reduce((acc, entry) => {
    entry.themes.forEach(theme => {
      acc[theme] = (acc[theme] || 0) + 1
    })
    return acc
  }, {} as Record<Theme, number>)

  // Location distribution
  const locationDistribution = mockEntries.reduce((acc, entry) => {
    const location = `${entry.municipality}, ${entry.province}`
    acc[location] = (acc[location] || 0) + 1
    return acc
  }, {} as Record<string, number>)

  return (
    <div className="flex min-h-screen bg-white">
      {/* Sidebar */}
      <ArchiveFilters />

      {/* Main Content */}
      <main className="flex-1 pb-20">
        <div className="max-w-6xl mx-auto px-8 py-8">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-4xl font-bold text-gray-900 mb-2" style={{ fontFamily: 'Cormorant Garamond, serif' }}>
              Analytics Dashboard
            </h1>
            <p className="text-gray-600">Overview of the ManoboLit Archive collection and classification metrics</p>
          </div>

          {/* Summary Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <div className="bg-white border border-gray-200 rounded-lg shadow-sm p-6">
              <div className="flex items-center justify-between mb-2">
                <span className="text-gray-600 text-sm">Total Entries</span>
                <div className="w-8 h-8 bg-[#c41e3a] rounded-full flex items-center justify-center">
                  <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                  </svg>
                </div>
              </div>
              <div className="text-3xl font-bold text-[#c41e3a]">{totalEntries}</div>
            </div>
            <div className="bg-white border border-gray-200 rounded-lg shadow-sm p-6">
              <div className="flex items-center justify-between mb-2">
                <span className="text-gray-600 text-sm">Oral Literature</span>
                <div className="w-8 h-8 bg-[#c41e3a] rounded-full flex items-center justify-center">
                  <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                </div>
              </div>
              <div className="text-3xl font-bold text-[#c41e3a]">{oralLiteratureCount}</div>
            </div>
            <div className="bg-white border border-gray-200 rounded-lg shadow-sm p-6">
              <div className="flex items-center justify-between mb-2">
                <span className="text-gray-600 text-sm">Folk Songs</span>
                <div className="w-8 h-8 bg-[#c41e3a] rounded-full flex items-center justify-center">
                  <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zM9 10l12-3" />
                  </svg>
                </div>
              </div>
              <div className="text-3xl font-bold text-[#c41e3a]">{folkSongCount}</div>
            </div>
            <div className="bg-white border border-gray-200 rounded-lg shadow-sm p-6">
              <div className="flex items-center justify-between mb-2">
                <span className="text-gray-600 text-sm">Avg Confidence</span>
                <div className="w-8 h-8 bg-[#c41e3a] rounded-full flex items-center justify-center">
                  <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                  </svg>
                </div>
              </div>
              <div className="text-3xl font-bold text-[#c41e3a]">{avgConfidence}%</div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Genre Distribution */}
            <div className="bg-white border border-gray-200 rounded-lg shadow-sm p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4" style={{ fontFamily: 'Cormorant Garamond, serif' }}>Genre Distribution</h2>
              <div className="space-y-3">
                {Object.entries(genreDistribution).map(([genre, count]) => {
                  const percentage = (count / totalEntries) * 100
                  return (
                    <div key={genre}>
                      <div className="flex justify-between text-sm mb-1">
                        <span className="text-gray-700">{genre}</span>
                        <span className="text-gray-600">{count} ({percentage.toFixed(0)}%)</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div
                          className="bg-[#c41e3a] h-2 rounded-full transition-all"
                          style={{ width: `${percentage}%` }}
                        ></div>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>

            {/* Theme Frequency */}
            <div className="bg-white border border-gray-200 rounded-lg shadow-sm p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4" style={{ fontFamily: 'Cormorant Garamond, serif' }}>Theme Frequency</h2>
              <div className="space-y-3">
                {Object.entries(themeFrequency)
                  .sort(([, a], [, b]) => b - a)
                  .map(([theme, count]) => {
                    const percentage = (count / totalEntries) * 100
                    return (
                      <div key={theme}>
                        <div className="flex justify-between text-sm mb-1">
                          <span className="text-gray-700">{theme.replace('_', ' ')}</span>
                          <span className="text-gray-600">{count} ({percentage.toFixed(0)}%)</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div
                            className="bg-[#c41e3a] h-2 rounded-full transition-all"
                            style={{ width: `${percentage}%` }}
                          ></div>
                        </div>
                      </div>
                    )
                  })}
              </div>
            </div>
          </div>

          {/* Geographic Distribution */}
          <div className="mt-8 bg-white border border-gray-200 rounded-lg shadow-sm p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4" style={{ fontFamily: 'Cormorant Garamond, serif' }}>Geographic Distribution</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {Object.entries(locationDistribution).map(([location, count]) => (
                <div key={location} className="bg-gray-50 rounded-lg p-4 border border-gray-200">
                  <div className="text-2xl font-bold text-[#c41e3a] mb-1">{count}</div>
                  <div className="text-sm text-gray-700">{location}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Classification Metrics */}
          <div className="mt-8 bg-white border border-gray-200 rounded-lg shadow-sm p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4" style={{ fontFamily: 'Cormorant Garamond, serif' }}>Classification Metrics</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
                <div className="text-sm text-gray-600 mb-1">Classified Entries</div>
                <div className="text-2xl font-bold text-[#c41e3a]">{classifiedCount}/{totalEntries}</div>
              </div>
              <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
                <div className="text-sm text-gray-600 mb-1">Rules Applied</div>
                <div className="text-2xl font-bold text-[#c41e3a]">24</div>
              </div>
              <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
                <div className="text-sm text-gray-600 mb-1">Last Updated</div>
                <div className="text-2xl font-bold text-[#c41e3a]">Today</div>
              </div>
            </div>
          </div>

          {/* Recent Entries */}
          <div className="mt-8 bg-white border border-gray-200 rounded-lg shadow-sm p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4" style={{ fontFamily: 'Cormorant Garamond, serif' }}>Recent Entries</h2>
            <div className="space-y-3">
              {mockEntries
                .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime())
                .slice(0, 5)
                .map((entry) => (
                  <div key={entry.id} className="flex items-center justify-between py-3 border-b border-gray-200 last:border-b-0">
                    <div className="flex-1">
                      <div className="font-medium text-gray-900">{entry.title}</div>
                      <div className="text-sm text-gray-500">{entry.genre} • {entry.type.replace('_', ' ')}</div>
                    </div>
                    <div className="text-right ml-4">
                      <div className="text-sm text-gray-500">{entry.createdAt.toLocaleDateString()}</div>
                      <div className="text-xs text-[#c41e3a]">85% confidence</div>
                    </div>
                  </div>
                ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
