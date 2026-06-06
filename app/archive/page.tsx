'use client'

import { useState } from 'react'
import { mockEntries } from '@/lib/mockData'
import ArchiveFilters from '@/components/ArchiveFilters'
import EntryCard from '@/components/EntryCard'
import Pagination from '@/components/Pagination'

export default function ArchivePage() {
  const [currentPage, setCurrentPage] = useState(1)
  const entriesPerPage = 6

  const totalPages = Math.ceil(mockEntries.length / entriesPerPage)
  const startIndex = (currentPage - 1) * entriesPerPage
  const endIndex = startIndex + entriesPerPage
  const currentEntries = mockEntries.slice(startIndex, endIndex)

  const featuredEntry = mockEntries[0]
  const standardEntries = currentEntries.slice(1)

  return (
    <div className="flex min-h-screen bg-white">
      {/* Sidebar */}
      <ArchiveFilters />

      {/* Main Content */}
      <main className="flex-1 pb-20">
        <div className="max-w-6xl mx-auto px-8 py-8">
          {/* Header */}
          <div className="mb-8">
            <div className="flex items-center space-x-2 text-sm text-gray-600 mb-2">
              <span className="font-medium">Provenance:</span>
              <span>Agusan Manobo, Mindanao</span>
            </div>
            <h1 className="text-4xl font-bold text-gray-900 mb-2" style={{ fontFamily: 'Cormorant Garamond, serif' }}>
              Archive Explorer
            </h1>
            <p className="text-gray-600 mb-4">
              Browse and discover Manobo oral literature and folk songs through our curated collection
            </p>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">
                Showing <span className="font-semibold">{mockEntries.length}</span> entries
              </span>
              <button className="flex items-center space-x-2 text-[#c41e3a] hover:text-[#8b0000] transition-colors">
                <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
                <span className="text-sm font-medium">Advanced Search</span>
              </button>
            </div>
          </div>

          {/* Featured Entry */}
          {featuredEntry && currentPage === 1 && (
            <div className="mb-8">
              <EntryCard entry={featuredEntry} featured />
            </div>
          )}

          {/* Standard Entries Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            {standardEntries.map((entry) => (
              <EntryCard key={entry.id} entry={entry} />
            ))}
          </div>

          {/* Pagination */}
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={setCurrentPage}
          />
        </div>
      </main>
    </div>
  )
}
