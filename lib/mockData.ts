import { LiteratureEntry, EntryType, Genre, Theme } from '@/types'

export const mockEntries: LiteratureEntry[] = [
  {
    id: "1",
    title: "The Creation of the World",
    manoboTitle: "Pagpuhag sang Kalibutan",
    englishTitle: "The Creation of the World",
    type: EntryType.ORAL_LITERATURE,
    content: "In the beginning, there was only darkness and the great spirit. The great spirit thought of creating the world and so it came to be. He created the mountains, the rivers, and the forests. Then he created the first man and woman to inhabit the land.",
    transcription: "Sa sinugdanan, wala nay kadilim ang dako nga espiritu. Ang dako nga espiritu nagpahimutang sa paghimo sang kalibutan busa natabo kini. Naghimo siya sang mga bukid, mga suba, kag mga kahoy. Sunod naghimo siya sang una nga lalaki kag babaye nga managpuyo sa yuta.",
    translation: "In the beginning, there was only darkness and the great spirit. The great spirit thought of creating the world and so it came to be. He created the mountains, the rivers, and the forests. Then he created the first man and woman to inhabit the land.",
    audioFile: "/audio/creation-world.mp3",
    audioDuration: 180,
    source: "Catipay & Curato (2024)",
    yearCollected: 2023,
    narrator: "Lakay Pedro",
    communityLocation: "Sitio Kalibutan",
    province: "Agusan del Sur",
    municipality: "San Luis",
    barangay: "Bitaug",
    genre: Genre.MYTH,
    themes: [Theme.CREATION_MYTHS, Theme.SPIRIT_WORLD],
    culturalElements: ["Great Spirit", "First Man and Woman", "Creation Narrative"],
    createdAt: new Date("2024-01-15"),
    updatedAt: new Date("2024-01-15")
  },
  {
    id: "2",
    title: "The Legend of Lake Agusan",
    manoboTitle: "Legend sang Danaw Agusan",
    englishTitle: "The Legend of Lake Agusan",
    type: EntryType.ORAL_LITERATURE,
    content: "Long ago, a beautiful maiden lived near the river. She was so kind that the spirits blessed her. When she died, the river swelled and became a lake to honor her memory. The lake is said to be guarded by spirits to this day.",
    transcription: "Dati pa, usa ka gwapa nga dalaga nagpuyo duol sa suba. Maayo kaayo siya busa ginsaligan sang mga espiritu. Pagkamatay niya, nagdako ang suba kag nagbalin nga danaw aron pasalamatan ang iya pagpamatay. Ginasabing ginabantay sang mga espiritu ang danaw hangtod karon.",
    translation: "Long ago, a beautiful maiden lived near the river. She was so kind that the spirits blessed her. When she died, the river swelled and became a lake to honor her memory. The lake is said to be guarded by spirits to this day.",
    audioFile: "/audio/lake-agusan.mp3",
    audioDuration: 240,
    source: "Catipay & Curato (2024)",
    yearCollected: 2023,
    narrator: "Nana Maria",
    communityLocation: "Sitio Danaw",
    province: "Agusan del Sur",
    municipality: "Prosperidad",
    barangay: "Poblacion",
    genre: Genre.LEGEND,
    themes: [Theme.SPIRIT_WORLD, Theme.NATURE_AND_ENVIRONMENT],
    culturalElements: ["Lake Formation", "Spirit Guardians", "Maiden Legend"],
    createdAt: new Date("2024-01-20"),
    updatedAt: new Date("2024-01-20")
  },
  {
    id: "3",
    title: "The Clever Monkey and the Crocodile",
    manoboTitle: "Ang Maalam nga Unggoy kag ang Buaya",
    englishTitle: "The Clever Monkey and the Crocodile",
    type: EntryType.ORAL_LITERATURE,
    content: "A monkey lived on a tree by the river. A crocodile wanted to eat him but the monkey tricked the crocodile. The monkey said he had a big heart and the crocodile believed him. When they reached the middle of the river, the monkey jumped to safety and laughed at the foolish crocodile.",
    transcription: "Nagpuyo ang usa ka unggoy sa usa ka kahoy sa suba. Gusto mangkaon sang buaya ang unggoy pero ginalikatan niya ang buaya. Miingon ang unggog nga daku ang iya kasingkasing kag nagtuo ang buaya. Pag-abot sa tunga sang suba, milupad ang unggoy sa seguridad kag naghalakhak sa bogo nga buaya.",
    translation: "A monkey lived on a tree by the river. A crocodile wanted to eat him but the monkey tricked the crocodile. The monkey said he had a big heart and the crocodile believed him. When they reached the middle of the river, the monkey jumped to safety and laughed at the foolish crocodile.",
    audioFile: "/audio/monkey-crocodile.mp3",
    audioDuration: 195,
    source: "Catipay & Curato (2024)",
    yearCollected: 2023,
    narrator: "Tatang Jose",
    communityLocation: "Sitio Kahoy",
    province: "Agusan del Norte",
    municipality: "Carmen",
    barangay: "San Roque",
    genre: Genre.FOLKTALE,
    themes: [Theme.MORAL_LESSONS, Theme.NATURE_AND_ENVIRONMENT],
    culturalElements: ["Animal Trickster", "River Setting", "Moral Lesson"],
    createdAt: new Date("2024-01-25"),
    updatedAt: new Date("2024-01-25")
  },
  {
    id: "4",
    title: "The Warrior's Journey",
    manoboTitle: "Ang Pagbyahe sang Mandirigma",
    englishTitle: "The Warrior's Journey",
    type: EntryType.ORAL_LITERATURE,
    content: "A brave warrior set out to protect his village from invaders. He fought many battles and showed great courage. With the help of the spirits, he defeated the enemies and brought peace to his people. His deeds are remembered in songs and stories.",
    transcription: "Usa ka mandirigma naglakaw para magpabakid sang iya barangay sa mga invader. Nakig-away siya sang daghan nga battle kag nagpakita sang dako nga kusog. Tulong sang mga espiritu, ginsikop niya ang mga kaaway kag gindala ang kalinaw sa iya katawhan. Gihandum ang iya mga buhat sa mga kanta kag istorya.",
    translation: "A brave warrior set out to protect his village from invaders. He fought many battles and showed great courage. With the help of the spirits, he defeated the enemies and brought peace to his people. His deeds are remembered in songs and stories.",
    audioFile: "/audio/warrior-journey.mp3",
    audioDuration: 300,
    source: "Catipay & Curato (2024)",
    yearCollected: 2023,
    narrator: "Lakay Miguel",
    communityLocation: "Sitio Mandirigma",
    province: "Agusan del Sur",
    municipality: "Veruela",
    barangay: "La Fortuna",
    genre: Genre.EPIC,
    themes: [Theme.HEROIC_DEEDS, Theme.SPIRIT_WORLD, Theme.HISTORICAL_EVENTS],
    culturalElements: ["Warrior Hero", "Battle Narratives", "Spirit Assistance"],
    createdAt: new Date("2024-02-01"),
    updatedAt: new Date("2024-02-01")
  },
  {
    id: "5",
    title: "Rice Planting Song",
    manoboTitle: "Kanta sang Pagtanom sang Humay",
    englishTitle: "Rice Planting Song",
    type: EntryType.FOLK_SONG,
    content: "We plant the rice with hope in our hearts. May the spirits bless our fields. May the rain come at the right time. May the harvest be bountiful for our families.",
    transcription: "Nagatanom kami sang humay nga may paglaum sa among mga kasingkasing. Pahimuoton sang mga espiritu ang among mga uma. Mahimo ang ulan sa tama nga panahon. Mahimo ang ani nga sagad para sa among pamilya.",
    translation: "We plant the rice with hope in our hearts. May the spirits bless our fields. May the rain come at the right time. May the harvest be bountiful for our families.",
    audioFile: "/audio/rice-planting.mp3",
    audioDuration: 150,
    source: "Maravilla (2024)",
    yearCollected: 2023,
    narrator: "Nana Teresa",
    communityLocation: "Sitio Humay",
    province: "Agusan del Sur",
    municipality: "Bunawan",
    barangay: "Mambusao",
    genre: Genre.SONG,
    themes: [Theme.AGRICULTURAL_CYCLES, Theme.SPIRIT_WORLD],
    culturalElements: ["Rice Cultivation", "Spirit Blessing", "Community Work"],
    createdAt: new Date("2024-02-05"),
    updatedAt: new Date("2024-02-05")
  },
  {
    id: "6",
    title: "Courtship Dance Song",
    manoboTitle: "Kanta sang Panayam",
    englishTitle: "Courtship Dance Song",
    type: EntryType.FOLK_SONG,
    content: "Come dance with me under the moonlight. I will show you my heart is true. Like the river flows to the sea, my love flows endlessly to you.",
    transcription: "Halina mulay ka sa akub sa bulan. Ipakita ko sa imo nga tinuod ang akong kasingkasing. Sama sa suba nga naga-agos sa dagat, ang akong gugma naga-agos nga walay katapusan sa imo.",
    translation: "Come dance with me under the moonlight. I will show you my heart is true. Like the river flows to the sea, my love flows endlessly to you.",
    audioFile: "/audio/courtship-dance.mp3",
    audioDuration: 165,
    source: "Maravilla (2024)",
    yearCollected: 2023,
    narrator: "Tatang Carlos",
    communityLocation: "Sitio Panayam",
    province: "Agusan del Norte",
    municipality: "Butuan City",
    barangay: "Baan",
    genre: Genre.SONG,
    themes: [Theme.COURTSHIP_AND_MARRIAGE, Theme.SOCIAL_CUSTOMS],
    culturalElements: ["Courtship Ritual", "Dance Tradition", "Romantic Expression"],
    createdAt: new Date("2024-02-10"),
    updatedAt: new Date("2024-02-10")
  }
]

export const getMockEntryById = (id: string): LiteratureEntry | undefined => {
  return mockEntries.find(entry => entry.id === id)
}

export const filterMockEntries = (filters: {
  genre?: Genre;
  themes?: Theme[];
  keyword?: string;
  type?: EntryType;
}): LiteratureEntry[] => {
  return mockEntries.filter(entry => {
    if (filters.genre && entry.genre !== filters.genre) return false
    if (filters.type && entry.type !== filters.type) return false
    if (filters.themes && filters.themes.length > 0) {
      const hasAllThemes = filters.themes.every(theme => entry.themes.includes(theme))
      if (!hasAllThemes) return false
    }
    if (filters.keyword) {
      const keyword = filters.keyword.toLowerCase()
      const searchFields = [
        entry.title,
        entry.content,
        entry.manoboTitle || '',
        entry.englishTitle || '',
        entry.communityLocation,
        ...entry.culturalElements
      ].join(' ').toLowerCase()
      if (!searchFields.includes(keyword)) return false
    }
    return true
  })
}
