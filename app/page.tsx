import { fetchTopHeadlines, NewsArticle } from '@/lib/newsapi'
import Hero from '@/components/Hero'
import NewsGrid from '@/components/NewsGrid'
import ErrorBoundary from '@/components/ErrorBoundary'

export default async function HomePage() {
  let articles: NewsArticle[] = []
  let error: string | null = null
  let errorDetails: string | null = null

  try {
    const response = await fetchTopHeadlines()
    articles = response.articles || []
    
    // Check if we got articles
    if (!articles || articles.length === 0) {
      error = 'No articles found. NewsAPI returned empty results for all strategies.'
      errorDetails = `Status: ${response.status}, Total Results: ${response.totalResults || 0}`
    }
  } catch (err) {
    error = err instanceof Error ? err.message : 'Failed to load news'
    errorDetails = err instanceof Error ? (err.stack || null) : String(err)
    console.error('Error loading news:', err)
  }

  if (error) {
    return (
      <ErrorBoundary>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="bg-red-50 border border-red-200 rounded-lg p-6">
            <h2 className="text-2xl font-bold text-red-800 mb-2">Error Loading News</h2>
            <p className="text-red-600 font-semibold mb-2">{error}</p>
            {errorDetails && (
              <p className="text-sm text-red-500 mb-4 font-mono bg-red-100 p-2 rounded">
                {errorDetails}
              </p>
            )}
            <div className="text-sm text-red-600 mt-4 space-y-2">
              <p><strong>Common solutions:</strong></p>
              <ul className="list-disc list-inside space-y-1 ml-4">
                <li>Make sure you have created a <code className="bg-red-100 px-1 rounded">.env.local</code> file in the root directory</li>
                <li>Add your API key: <code className="bg-red-100 px-1 rounded">NEXT_PUBLIC_NEWS_API_KEY=your_actual_key</code></li>
                <li>Get a free API key at <a href="https://newsapi.org" target="_blank" rel="noopener noreferrer" className="underline">newsapi.org</a></li>
                <li>Restart your development server after adding the API key</li>
                <li><strong>Note:</strong> NewsAPI free tier may have limited coverage for India. The app will try multiple fallback strategies (US headlines, Everything endpoint) automatically.</li>
                <li>Check your API key status and quota at <a href="https://newsapi.org/account" target="_blank" rel="noopener noreferrer" className="underline">newsapi.org/account</a></li>
                <li>Free tier "Everything" endpoint may require a paid plan - the app will fallback to top-headlines</li>
              </ul>
            </div>
          </div>
        </div>
      </ErrorBoundary>
    )
  }

  const topStory = articles[0] || null
  const remainingStories = articles.slice(1)

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {topStory && (
        <div className="mb-12">
          <Hero article={topStory} index={0} />
        </div>
      )}

      <div className="mb-8">
        <h2 className="text-3xl font-bold text-gray-900 mb-6">Latest News</h2>
        <NewsGrid articles={remainingStories} startIndex={1} />
      </div>

      {articles.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-500 text-lg">No articles available at the moment.</p>
        </div>
      )}
    </div>
  )
}

