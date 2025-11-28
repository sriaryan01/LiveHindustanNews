# LiveHindustan - News Homepage

A modern, responsive news homepage built with Next.js 14 (App Router) and TailwindCSS, fetching real-time news from NewsAPI.org.

## Features

- 🚀 Next.js 14 with App Router
- 🎨 TailwindCSS for styling
- 📱 Fully responsive design (mobile & desktop)
- 🔄 Server-Side Rendering (SSR) with `cache: 'no-store'`
- 🖼️ Next.js Image optimization with fallback images
- 🎯 Dynamic routes for individual articles
- ⚡ Clean, reusable components
- 🛡️ Error handling and loading states
- 📰 Real-time news from NewsAPI.org

## Getting Started

### Prerequisites

- Node.js 18+ installed
- NewsAPI.org API key (get one free at [newsapi.org](https://newsapi.org))

### Installation

1. Install dependencies:
```bash
npm install
```

2. Create a `.env.local` file in the root directory:
```env
NEXT_PUBLIC_NEWS_API_KEY=your_api_key_here
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
LiveHind/
├── app/
│   ├── news/
│   │   └── [id]/
│   │       ├── page.tsx
│   │       └── not-found.tsx
│   ├── globals.css
│   ├── layout.tsx
│   ├── page.tsx
│   ├── loading.tsx
│   └── error.tsx
├── components/
│   ├── Navbar.tsx
│   ├── Footer.tsx
│   ├── Hero.tsx
│   ├── NewsCard.tsx
│   ├── NewsGrid.tsx
│   └── ErrorBoundary.tsx
├── lib/
│   └── newsapi.ts
└── ...
```

## Components

- **Navbar**: Sticky navigation bar with logo and menu
- **Footer**: Site footer with links and social media
- **Hero**: Large hero section for the top story
- **NewsCard**: Reusable card component for news articles
- **NewsGrid**: Responsive 3-column grid layout
- **ErrorBoundary**: Error handling component

## API Integration

The app fetches news from NewsAPI.org's Top Headlines endpoint for India. Make sure to set your API key in the environment variables.

### Important Notes about NewsAPI:

1. **Free Tier Limitations**: NewsAPI's free tier has some limitations:
   - Limited requests per day
   - Some endpoints may have restrictions
   - The API works from server-side (SSR), which is what this app uses

2. **API Key Setup**:
   - Get your free API key at [newsapi.org](https://newsapi.org)
   - Add it to `.env.local` as `NEXT_PUBLIC_NEWS_API_KEY=your_key_here`
   - **Restart your dev server** after adding/changing the API key

3. **Troubleshooting**:
   - If you see "No articles found", check:
     - Is your API key set correctly in `.env.local`?
     - Did you restart the dev server after adding the key?
     - Is your API key valid and not expired?
     - Check the browser console and server logs for detailed error messages

## Build

```bash
npm run build
npm start
```

## License

MIT

