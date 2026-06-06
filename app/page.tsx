'use client'

import { useState } from 'react'
import Link from 'next/link'

export default function Home() {
  const [searchQuery, setSearchQuery] = useState('')

  return (
    <div className="min-h-screen bg-white pb-20">
      {/* Hero Section */}
      <section className="bg-[#c41e3a] text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-sm font-semibold tracking-widest mb-4">SCHOLARLY PRESERVATION</h2>
            <h1 className="text-5xl md:text-6xl font-bold mb-6" style={{ fontFamily: 'Cormorant Garamond, serif' }}>
              Preserving the Agusan Manobo Voice
            </h1>
            <p className="text-xl max-w-3xl mx-auto mb-8 opacity-90">
              A rule-based classification and retrieval system for oral literature and folk songs
            </p>
          </div>

          {/* Search Bar */}
          <div className="max-w-2xl mx-auto">
            <div className="flex gap-4">
              <input
                type="text"
                placeholder="Explore the Archive..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="flex-1 px-6 py-4 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-white"
              />
              <button className="px-8 py-4 bg-white text-[#c41e3a] font-semibold rounded-lg hover:bg-gray-100 transition-colors">
                SEARCH
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Archive at a Glance */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-gray-900 mb-12 text-center" style={{ fontFamily: 'Cormorant Garamond, serif' }}>
            Archive at a Glance
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-gray-50 p-8 rounded-lg border border-gray-200 hover:shadow-md transition-shadow">
              <div className="w-16 h-16 bg-[#c41e3a] rounded-full flex items-center justify-center mb-4">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2" style={{ fontFamily: 'Cormorant Garamond, serif' }}>
                CATALOGUE A
              </h3>
              <h4 className="text-lg font-semibold text-gray-700 mb-3">The Legend of Agusan</h4>
              <p className="text-gray-600">
                Explore the rich oral traditions and legendary narratives from the Agusan region
              </p>
            </div>
            <div className="bg-gray-50 p-8 rounded-lg border border-gray-200 hover:shadow-md transition-shadow">
              <div className="w-16 h-16 bg-[#c41e3a] rounded-full flex items-center justify-center mb-4">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zM9 10l12-3" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2" style={{ fontFamily: 'Cormorant Garamond, serif' }}>
                CATALOGUE B
              </h3>
              <h4 className="text-lg font-semibold text-gray-700 mb-3">Folk Songs Collection</h4>
              <p className="text-gray-600">
                Discover traditional Manobo folk songs with audio recordings and transcriptions
              </p>
            </div>
            <div className="bg-gray-50 p-8 rounded-lg border border-gray-200 hover:shadow-md transition-shadow">
              <div className="w-16 h-16 bg-[#c41e3a] rounded-full flex items-center justify-center mb-4">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2" style={{ fontFamily: 'Cormorant Garamond, serif' }}>
                CATALOGUE C
              </h3>
              <h4 className="text-lg font-semibold text-gray-700 mb-3">Cultural Heritage</h4>
              <p className="text-gray-600">
                Access comprehensive documentation of Manobo cultural practices and traditions
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Scientific Approach */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6" style={{ fontFamily: 'Cormorant Garamond, serif' }}>
                A Scientific Approach to Oral Tradition
              </h2>
              <p className="text-gray-600 mb-6">
                Our classification system is built on established academic frameworks, ensuring scholarly rigor and cultural accuracy in preserving Manobo oral heritage.
              </p>
              <div className="space-y-4">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-[#c41e3a] rounded-full flex items-center justify-center text-white font-bold flex-shrink-0">
                    E
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">Eugenio (1993)</h3>
                    <p className="text-gray-600 text-sm">
                      Taxonomy of Philippine Folk Literature framework for genre classification
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-[#c41e3a] rounded-full flex items-center justify-center text-white font-bold flex-shrink-0">
                    A
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">Andress (1985)</h3>
                    <p className="text-gray-600 text-sm">
                      Thematic categories for cultural analysis of oral traditions
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div className="flex justify-center">
              <div className="w-64 h-80 bg-gradient-to-br from-[#c41e3a] to-[#8b0000] rounded-lg flex items-center justify-center shadow-lg">
                <div className="text-white text-8xl">�</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-gray-900 mb-6" style={{ fontFamily: 'Cormorant Garamond, serif' }}>
            Experience the Living Heritage
          </h2>
          <p className="text-xl text-gray-600 mb-8">
            Immerse yourself in the rich oral traditions of the Agusan Manobo people
          </p>
          <Link
            href="/archive"
            className="inline-block px-12 py-4 bg-[#c41e3a] text-white font-semibold rounded-lg hover:bg-[#8b0000] transition-colors"
          >
            START EXPLORING
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <h3 className="text-2xl font-bold mb-4" style={{ fontFamily: 'Cormorant Garamond, serif' }}>
                ManoboLit Archive
              </h3>
              <p className="text-gray-400 text-sm">
                Preserving Agusan Manobo oral literature and folk songs through digital archiving and scholarly classification.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Navigation</h4>
              <ul className="space-y-2 text-gray-400">
                <li><Link href="/archive" className="hover:text-white transition-colors">Explorer</Link></li>
                <li><Link href="/classification" className="hover:text-white transition-colors">Classification</Link></li>
                <li><Link href="/dashboard" className="hover:text-white transition-colors">Dashboard</Link></li>
                <li><Link href="/about" className="hover:text-white transition-colors">About</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Resources</h4>
              <ul className="space-y-2 text-gray-400">
                <li><Link href="#" className="hover:text-white transition-colors">Documentation</Link></li>
                <li><Link href="#" className="hover:text-white transition-colors">Research Papers</Link></li>
                <li><Link href="#" className="hover:text-white transition-colors">API Access</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Contact</h4>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li className="flex items-center space-x-2">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  <span>info@manobolit.org</span>
                </li>
                <li className="flex items-center space-x-2">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  <span>Agusan del Sur, Philippines</span>
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400 text-sm">
            © 2024 ManoboLit Archive. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  )
}

