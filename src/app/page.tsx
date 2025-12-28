'use client';

import { useState } from 'react';
import { Language } from '@/types';

export default function Home() {
  const [selectedLanguage, setSelectedLanguage] = useState<Language | null>(null);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="container mx-auto px-4 py-16">
        <header className="text-center mb-16">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Language Learning Tool
          </h1>
          <p className="text-xl text-gray-600">
            Personal daily practice for Japanese and Korean
          </p>
        </header>

        <main className="max-w-4xl mx-auto">
          <section className="mb-12">
            <h2 className="text-2xl font-semibold text-gray-800 mb-6 text-center">
              Choose Your Language
            </h2>
            <div className="grid md:grid-cols-2 gap-8">
              <button
                onClick={() => setSelectedLanguage(Language.JAPANESE)}
                className={`p-8 rounded-xl border-2 transition-all ${
                  selectedLanguage === Language.JAPANESE
                    ? 'border-blue-500 bg-blue-50'
                    : 'border-gray-200 bg-white hover:border-gray-300'
                }`}
              >
                <div className="text-3xl mb-4">🇯🇵</div>
                <h3 className="text-xl font-semibold mb-2">Japanese</h3>
                <p className="text-gray-600">
                  Practice hiragana, katakana, kanji, and vocabulary
                </p>
              </button>

              <button
                onClick={() => setSelectedLanguage(Language.KOREAN)}
                className={`p-8 rounded-xl border-2 transition-all ${
                  selectedLanguage === Language.KOREAN
                    ? 'border-blue-500 bg-blue-50'
                    : 'border-gray-200 bg-white hover:border-gray-300'
                }`}
              >
                <div className="text-3xl mb-4">🇰🇷</div>
                <h3 className="text-xl font-semibold mb-2">Korean</h3>
                <p className="text-gray-600">
                  Practice hangul, vocabulary, and grammar patterns
                </p>
              </button>
            </div>
          </section>

          {selectedLanguage && (
            <section className="bg-white rounded-xl p-8 shadow-lg">
              <h3 className="text-xl font-semibold mb-6">
                {selectedLanguage === Language.JAPANESE ? 'Japanese' : 'Korean'} Practice
              </h3>
              <div className="grid md:grid-cols-3 gap-6">
                <div className="text-center p-6 bg-gray-50 rounded-lg">
                  <div className="text-2xl mb-3">📚</div>
                  <h4 className="font-semibold mb-2">Vocabulary</h4>
                  <p className="text-sm text-gray-600">
                    Build your word bank with spaced repetition
                  </p>
                </div>
                <div className="text-center p-6 bg-gray-50 rounded-lg">
                  <div className="text-2xl mb-3">✍️</div>
                  <h4 className="font-semibold mb-2">Writing Practice</h4>
                  <p className="text-sm text-gray-600">
                    Practice characters and stroke order
                  </p>
                </div>
                <div className="text-center p-6 bg-gray-50 rounded-lg">
                  <div className="text-2xl mb-3">🎯</div>
                  <h4 className="font-semibold mb-2">Daily Goals</h4>
                  <p className="text-sm text-gray-600">
                    Track progress and maintain consistency
                  </p>
                </div>
              </div>
            </section>
          )}
        </main>

        <footer className="text-center mt-16 text-gray-500">
          <p>Personal language learning tool • PWA enabled</p>
        </footer>
      </div>
    </div>
  );
}
