# Language Learning Tool

A personal Progressive Web App (PWA) for daily Japanese and Korean language learning practice.

## Features

- 🌐 **PWA Compatible**: Install on any device for offline access
- 📱 **Cross-Device Sync**: Persistent storage that syncs across sessions
- 🇯🇵 **Japanese Learning**: Hiragana, katakana, kanji, and vocabulary practice
- 🇰🇷 **Korean Learning**: Hangul, vocabulary, and grammar patterns
- 📊 **Progress Tracking**: Daily goals and study session analytics
- 🔄 **Spaced Repetition**: Smart review system for vocabulary retention

## Tech Stack

- **Frontend**: Next.js 14 with TypeScript and Tailwind CSS
- **Database**: PostgreSQL with Prisma ORM
- **Deployment**: Vercel
- **PWA**: Next PWA for service worker and manifest
- **Authentication**: NextAuth.js (planned)

## Getting Started

### Prerequisites

- Node.js 18+ 
- PostgreSQL database
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd language-learning-tool
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
cp .env.example .env
# Edit .env with your database URL and other secrets
```

4. Set up the database:
```bash
npx prisma migrate dev
npx prisma generate
```

5. Run the development server:
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
src/
├── app/                 # Next.js app router
├── components/          # React components
├── lib/                # Utility functions and database client
├── types/              # TypeScript type definitions
└── generated/         # Prisma generated client
```

## Database Schema

- **Users**: Personal accounts and preferences
- **Study Sessions**: Time tracking and language focus
- **Vocabulary Items**: Words, translations, and review scheduling
- **Study Progress**: Daily statistics and accuracy metrics

## Deployment

The app is configured for Vercel deployment with automatic PWA optimization.

1. Connect your GitHub repository to Vercel
2. Configure environment variables in Vercel dashboard
3. Deploy automatically on push to main branch

## Development Roadmap

- [ ] User authentication system
- [ ] Vocabulary import/export functionality
- [ ] Audio pronunciation support
- [ ] Writing practice with stroke recognition
- [ ] Social features and leaderboards
- [ ] Mobile app native versions

## Contributing

This is a personal project, but feel free to fork and adapt for your own language learning journey!

## License

MIT License - see LICENSE file for details.
