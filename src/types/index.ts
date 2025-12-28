export enum Language {
  JAPANESE = 'JAPANESE',
  KOREAN = 'KOREAN'
}

export interface User {
  id: string;
  email: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface StudySession {
  id: string;
  userId: string;
  language: Language;
  duration: number;
  studiedAt: Date;
  createdAt: Date;
}

export interface VocabularyItem {
  id: string;
  userId: string;
  language: Language;
  word: string;
  translation: string;
  reading?: string;
  level: number;
  reviewCount: number;
  lastReviewed?: Date;
  createdAt: Date;
  updatedAt: Date;
}

export interface StudyProgress {
  id: string;
  userId: string;
  language: Language;
  date: Date;
  wordsStudied: number;
  timeSpent: number;
  accuracy: number;
}