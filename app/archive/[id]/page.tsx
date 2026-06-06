'use client'

import { useParams } from 'next/navigation'
import Link from 'next/link'
import { getMockEntryById } from '@/lib/mockData'

export default function EntryDetailPage() {
  const params = useParams()
  const entry = getMockEntryById(params.id as string)

  if (!entry) {
    return (
      <div className="min-h-screen bg-white pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-gray-900 mb-4" style={{ fontFamily: 'Cormorant Garamond, serif' }}>Entry Not Found</h1>
            <Link href="/archive" className="text-[#c41e3a] hover:text-[#8b0000]">
              Return to Archive
            </Link>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-white pb-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Link href="/archive" className="inline-flex items-center text-[#c41e3a] hover:text-[#8b0000] mb-6">
          ← Back to Archive
        </Link>

        <div className="bg-white border border-gray-200 rounded-lg shadow-sm p-8">
          {/* Header */}
          <div className="mb-6">
            <div className="flex items-center gap-3 mb-4">
              <span className="px-3 py-1 text-sm font-semibold rounded-full bg-[#c41e3a] text-white">
                {entry.genre}
              </span>
              <span className="px-3 py-1 text-sm font-semibold rounded-full bg-gray-100 text-gray-700">
                {entry.type.replace('_', ' ')}
              </span>
            </div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2" style={{ fontFamily: 'Cormorant Garamond, serif' }}>{entry.title}</h1>
            {entry.manoboTitle && (
              <p className="text-xl text-gray-600 italic mb-2">{entry.manoboTitle}</p>
            )}
            {entry.englishTitle && entry.englishTitle !== entry.title && (
              <p className="text-lg text-gray-500 italic">{entry.englishTitle}</p>
            )}
          </div>

          {/* Audio Player Placeholder */}
          {entry.audioFile && (
            <div className="bg-gray-50 rounded-lg p-6 mb-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold text-gray-900">Audio Recording</h3>
                <span className="text-sm text-gray-600">
                  {entry.audioDuration && `${Math.floor(entry.audioDuration / 60)}:${(entry.audioDuration % 60).toString().padStart(2, '0')}`}
                </span>
              </div>
              <div className="bg-white rounded-lg p-4">
                <div className="flex items-center gap-4">
                  <button className="w-12 h-12 bg-[#c41e3a] text-white rounded-full flex items-center justify-center hover:bg-[#8b0000] transition-colors">
                    ▶
                  </button>
                  <div className="flex-1 h-2 bg-gray-200 rounded-full overflow-hidden">
                    <div className="h-full bg-[#c41e3a] w-1/3"></div>
                  </div>
                </div>
                <p className="text-xs text-gray-500 mt-2 text-center">Audio player placeholder - will be implemented with actual audio files</p>
              </div>
            </div>
          )}

          {/* Content */}
          <div className="mb-6">
            <h3 className="text-xl font-semibold text-gray-900 mb-3" style={{ fontFamily: 'Cormorant Garamond, serif' }}>Content</h3>
            <p className="text-gray-700 leading-relaxed whitespace-pre-line">{entry.content}</p>
          </div>

          {/* Transcription */}
          {entry.transcription && (
            <div className="mb-6">
              <h3 className="text-xl font-semibold text-gray-900 mb-3" style={{ fontFamily: 'Cormorant Garamond, serif' }}>Manobo Transcription</h3>
              <p className="text-gray-700 leading-relaxed whitespace-pre-line italic">{entry.transcription}</p>
            </div>
          )}

          {/* Translation */}
          {entry.translation && (
            <div className="mb-6">
              <h3 className="text-xl font-semibold text-gray-900 mb-3" style={{ fontFamily: 'Cormorant Garamond, serif' }}>English Translation</h3>
              <p className="text-gray-700 leading-relaxed whitespace-pre-line">{entry.translation}</p>
            </div>
          )}

          {/* Metadata */}
          <div className="border-t border-gray-200 pt-6">
            <h3 className="text-xl font-semibold text-gray-900 mb-4" style={{ fontFamily: 'Cormorant Garamond, serif' }}>Metadata</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-gray-500">Source</p>
                <p className="text-gray-900">{entry.source}</p>
              </div>
              {entry.yearCollected && (
                <div>
                  <p className="text-sm text-gray-500">Year Collected</p>
                  <p className="text-gray-900">{entry.yearCollected}</p>
                </div>
              )}
              {entry.narrator && (
                <div>
                  <p className="text-sm text-gray-500">Narrator</p>
                  <p className="text-gray-900">{entry.narrator}</p>
                </div>
              )}
              <div>
                <p className="text-sm text-gray-500">Location</p>
                <p className="text-gray-900">{entry.communityLocation}, {entry.municipality}, {entry.province}</p>
              </div>
              {entry.barangay && (
                <div>
                  <p className="text-sm text-gray-500">Barangay</p>
                  <p className="text-gray-900">{entry.barangay}</p>
                </div>
              )}
            </div>
          </div>

          {/* Themes */}
          <div className="border-t border-gray-200 pt-6">
            <h3 className="text-xl font-semibold text-gray-900 mb-4" style={{ fontFamily: 'Cormorant Garamond, serif' }}>Themes</h3>
            <div className="flex flex-wrap gap-2">
              {entry.themes.map((theme) => (
                <span key={theme} className="px-3 py-1 text-sm rounded-full bg-[#c41e3a] text-white">
                  {theme.replace('_', ' ')}
                </span>
              ))}
            </div>
          </div>

          {/* Cultural Elements */}
          {entry.culturalElements.length > 0 && (
            <div className="border-t border-gray-200 pt-6">
              <h3 className="text-xl font-semibold text-gray-900 mb-4" style={{ fontFamily: 'Cormorant Garamond, serif' }}>Cultural Elements</h3>
              <div className="flex flex-wrap gap-2">
                {entry.culturalElements.map((element) => (
                  <span key={element} className="px-3 py-1 text-sm rounded-full bg-gray-100 text-gray-700">
                    {element}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
