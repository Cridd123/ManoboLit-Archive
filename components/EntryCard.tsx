import Link from 'next/link'
import { LiteratureEntry } from '@/types'

interface EntryCardProps {
  entry: LiteratureEntry
  featured?: boolean
}

export default function EntryCard({ entry, featured = false }: EntryCardProps) {
  if (featured) {
    return (
      <Link href={`/archive/${entry.id}`}>
        <div className="bg-white border-2 border-[#c41e3a] rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-shadow">
          <div className="h-48 bg-gradient-to-br from-[#c41e3a] to-[#8b0000] flex items-center justify-center">
            <svg className="w-24 h-24 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
            </svg>
          </div>
          <div className="p-6">
            <div className="flex flex-wrap gap-2 mb-3">
              <span className="px-3 py-1 text-xs font-semibold rounded-full bg-[#c41e3a] text-white">
                {entry.genre}
              </span>
              {entry.themes.slice(0, 2).map((theme) => (
                <span key={theme} className="px-3 py-1 text-xs font-semibold rounded-full bg-gray-100 text-gray-700">
                  {theme.replace('_', ' ')}
                </span>
              ))}
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: 'Cormorant Garamond, serif' }}>
              {entry.title}
            </h3>
            {entry.manoboTitle && (
              <p className="text-sm text-gray-600 italic mb-3">{entry.manoboTitle}</p>
            )}
            <p className="text-gray-700 text-sm mb-4 line-clamp-3">{entry.content}</p>
            <div className="flex items-center justify-between">
              <button className="flex items-center space-x-2 bg-[#c41e3a] text-white px-4 py-2 rounded-lg hover:bg-[#8b0000] transition-colors">
                <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M8 5v14l11-7z" />
                </svg>
                <span className="text-sm font-medium">LISTEN TO ORAL TEXT</span>
              </button>
              <div className="text-right">
                <div className="text-xs text-gray-500">CLASSIFICATION</div>
                <div className="text-sm font-semibold text-[#c41e3a]">85% CONFIDENCE</div>
              </div>
            </div>
          </div>
        </div>
      </Link>
    )
  }

  return (
    <Link href={`/archive/${entry.id}`}>
      <div className="bg-white border border-gray-200 rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow">
        <div className="p-5">
          <div className="flex flex-wrap gap-2 mb-3">
            <span className="px-2 py-1 text-xs font-semibold rounded-full bg-[#c41e3a] text-white">
              {entry.genre}
            </span>
            {entry.themes.slice(0, 1).map((theme) => (
              <span key={theme} className="px-2 py-1 text-xs font-semibold rounded-full bg-gray-100 text-gray-700">
                {theme.replace('_', ' ')}
              </span>
            ))}
          </div>
          <h3 className="text-lg font-bold text-gray-900 mb-1" style={{ fontFamily: 'Cormorant Garamond, serif' }}>
            {entry.title}
          </h3>
          {entry.manoboTitle && (
            <p className="text-xs text-gray-600 italic mb-2">{entry.manoboTitle}</p>
          )}
          <p className="text-gray-600 text-sm mb-3 line-clamp-2">{entry.content}</p>
          <div className="flex items-center justify-between">
            <span className="text-xs text-gray-500">{entry.communityLocation}</span>
            {entry.audioFile && (
              <button className="flex items-center space-x-1 text-[#c41e3a] hover:text-[#8b0000] transition-colors">
                <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M8 5v14l11-7z" />
                </svg>
                <span className="text-xs font-medium">PLAY RECORDING</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </Link>
  )
}
