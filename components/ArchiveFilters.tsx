'use client'

import { useState } from 'react'

export default function ArchiveFilters() {
  const [selectedGenres, setSelectedGenres] = useState<string[]>([])
  const [selectedThemes, setSelectedThemes] = useState<string[]>([])

  const genres = [
    { id: 'myth', name: 'Myth (Oggayam)', count: 5 },
    { id: 'legend', name: 'Legend (Tudtul)', count: 4 },
    { id: 'epic', name: 'Epic (Ulaging)', count: 3 },
    { id: 'folktale', name: 'Folktale', count: 8 },
    { id: 'riddle', name: 'Riddle', count: 6 },
    { id: 'proverb', name: 'Proverb', count: 4 },
  ]

  const themes = [
    'CREATION',
    'HEROIC JOURNEY',
    'COURTSHIP',
    'ANCESTRY',
    'NATURE',
    'SPIRIT WORLD',
    'AGRICULTURE',
    'DEATH',
  ]

  const toggleGenre = (genreId: string) => {
    setSelectedGenres(prev =>
      prev.includes(genreId)
        ? prev.filter(id => id !== genreId)
        : [...prev, genreId]
    )
  }

  const toggleTheme = (theme: string) => {
    setSelectedThemes(prev =>
      prev.includes(theme)
        ? prev.filter(t => t !== theme)
        : [...prev, theme]
    )
  }

  return (
    <aside className="w-80 bg-white border-r border-gray-200 p-6 h-screen sticky top-16 overflow-y-auto">
      <div className="mb-6">
        <h2 className="text-lg font-bold text-gray-900 mb-1" style={{ fontFamily: 'Cormorant Garamond, serif' }}>
          Archive Filters
        </h2>
        <p className="text-xs text-gray-600">Scholarly Classification</p>
      </div>

      {/* Filter Categories */}
      <div className="space-y-4 mb-6">
        {['GENRES', 'KEYWORDS', 'THEMES', 'LOCATIONS'].map((category, index) => (
          <button
            key={category}
            className={`w-full flex items-center justify-between p-3 rounded-lg transition-colors ${
              index === 0 ? 'bg-[#c41e3a] text-white' : 'hover:bg-gray-100 text-gray-700'
            }`}
          >
            <span className="text-sm font-medium">{category}</span>
            {index === 0 ? (
              <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            ) : (
              <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            )}
          </button>
        ))}
      </div>

      {/* Active Genres */}
      <div className="mb-6">
        <h3 className="text-sm font-semibold text-gray-900 mb-3">ACTIVE GENRES</h3>
        <div className="space-y-2">
          {genres.slice(0, 3).map((genre) => (
            <label key={genre.id} className="flex items-center space-x-3 cursor-pointer">
              <input
                type="checkbox"
                checked={selectedGenres.includes(genre.id)}
                onChange={() => toggleGenre(genre.id)}
                className="w-4 h-4 text-[#c41e3a] border-gray-300 rounded focus:ring-[#c41e3a]"
              />
              <span className="text-sm text-gray-700">{genre.name}</span>
              <span className="text-xs text-gray-500">({genre.count})</span>
            </label>
          ))}
        </div>
      </div>

      {/* Primary Themes */}
      <div className="mb-6">
        <h3 className="text-sm font-semibold text-gray-900 mb-3">PRIMARY THEMES</h3>
        <div className="flex flex-wrap gap-2">
          {themes.map((theme) => (
            <button
              key={theme}
              onClick={() => toggleTheme(theme)}
              className={`px-3 py-1 text-xs rounded-full transition-colors ${
                selectedThemes.includes(theme)
                  ? 'bg-[#c41e3a] text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {theme}
            </button>
          ))}
        </div>
      </div>

      {/* Now Streaming */}
      <div className="mb-6 p-4 bg-gray-50 rounded-lg">
        <div className="flex items-center space-x-2 mb-2">
          <svg className="h-4 w-4 text-[#c41e3a]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zM9 10l12-3" />
          </svg>
          <span className="text-xs text-gray-600 font-medium">NOW STREAMING</span>
        </div>
        <p className="text-sm font-medium text-gray-900">The Ascension of Agyu</p>
      </div>

      {/* Apply Filters Button */}
      <button className="w-full bg-[#c41e3a] text-white py-3 px-4 rounded-lg font-medium hover:bg-[#8b0000] transition-colors">
        Apply Filters
      </button>
    </aside>
  )
}
