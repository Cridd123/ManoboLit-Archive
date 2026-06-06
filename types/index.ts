// Entry Types
export enum EntryType {
  ORAL_LITERATURE = "ORAL_LITERATURE",
  FOLK_SONG = "FOLK_SONG"
}

// Eugenio (1993) Genre Taxonomy
export enum Genre {
  MYTH = "MYTH",
  LEGEND = "LEGEND",
  FOLKTALE = "FOLKTALE",
  EPIC = "EPIC",
  RIDDLE = "RIDDLE",
  PROVERB = "PROVERB",
  SONG = "SONG",
  CHANT = "CHANT",
  PRAYER = "PRAYER",
  INCANTATION = "INCANTATION"
}

// Andress (1985) Thematic Categories
export enum Theme {
  CREATION_MYTHS = "CREATION_MYTHS",
  HEROIC_DEEDS = "HEROIC_DEEDS",
  COURTSHIP_AND_MARRIAGE = "COURTSHIP_AND_MARRIAGE",
  AGRICULTURAL_CYCLES = "AGRICULTURAL_CYCLES",
  HUNTING_AND_FISHING = "HUNTING_AND_FISHING",
  DEATH_AND_AFTERLIFE = "DEATH_AND_AFTERLIFE",
  SPIRIT_WORLD = "SPIRIT_WORLD",
  NATURE_AND_ENVIRONMENT = "NATURE_AND_ENVIRONMENT",
  SOCIAL_CUSTOMS = "SOCIAL_CUSTOMS",
  MORAL_LESSONS = "MORAL_LESSONS",
  HISTORICAL_EVENTS = "HISTORICAL_EVENTS",
  SUPERNATURAL_BEINGS = "SUPERNATURAL_BEINGS"
}

export interface LiteratureEntry {
  id: string;
  title: string;
  manoboTitle?: string;
  englishTitle?: string;
  type: EntryType;
  content: string;
  transcription?: string;
  translation?: string;
  audioFile?: string;
  audioDuration?: number;
  source: string;
  yearCollected?: number;
  narrator?: string;
  communityLocation: string;
  province: string;
  municipality: string;
  barangay?: string;
  genre: Genre;
  themes: Theme[];
  culturalElements: string[];
  createdAt: Date;
  updatedAt: Date;
}

export interface ClassificationResult {
  id: string;
  entryId: string;
  classifiedGenre: Genre;
  classifiedThemes: Theme[];
  confidenceScore: number;
  rulesApplied: string[];
  timestamp: Date;
}

export interface ClassificationRule {
  id: string;
  name: string;
  type: 'GENRE' | 'THEME';
  framework: 'EUGENIO_1993' | 'ANDRESS_1985';
  patterns: Pattern[];
  confidence: number;
}

export interface Pattern {
  keywords: string[];
  phrases: string[];
  semantics: string[];
  context: string[];
}

export interface FilterOptions {
  genre?: Genre;
  themes?: Theme[];
  keyword?: string;
  communityLocation?: string;
  type?: EntryType;
}
