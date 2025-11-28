export interface NewsArticle {
  source: {
    id: string | null
    name: string
  }
  author: string | null
  title: string
  description: string | null
  url: string
  urlToImage: string | null
  publishedAt: string
  content: string | null
}

export interface NewsResponse {
  status: string
  totalResults: number
  articles: NewsArticle[]
}

const API_KEY = process.env.NEXT_PUBLIC_NEWS_API_KEY || ''
const BASE_URL = 'https://newsapi.org/v2'

export async function fetchTopHeadlines(): Promise<NewsResponse> {
  if (!API_KEY || API_KEY === 'your_api_key_here') {
    throw new Error('API key is not set. Please add NEXT_PUBLIC_NEWS_API_KEY to your .env.local file')
  }

  // Try multiple strategies with fallbacks
  const strategies = [
    // Strategy 1: Try India headlines
    { url: `${BASE_URL}/top-headlines?country=in&pageSize=20&apiKey=${API_KEY}`, name: 'India headlines' },
    // Strategy 2: Try US headlines (more commonly available)
    { url: `${BASE_URL}/top-headlines?country=us&pageSize=20&apiKey=${API_KEY}`, name: 'US headlines' },
    // Strategy 3: Try everything endpoint with India query
    { url: `${BASE_URL}/everything?q=India&language=en&sortBy=publishedAt&pageSize=20&apiKey=${API_KEY}`, name: 'Everything: India' },
    // Strategy 4: Try everything endpoint with general news
    { url: `${BASE_URL}/everything?q=news&language=en&sortBy=publishedAt&pageSize=20&apiKey=${API_KEY}`, name: 'Everything: news' },
  ]

  for (const strategy of strategies) {
    try {
      console.log(`[NewsAPI] Trying: ${strategy.name}`)
      
      const response = await fetch(strategy.url, {
        cache: 'no-store',
      })

      const data = await response.json()

      // Log the response for debugging
      console.log(`[NewsAPI] ${strategy.name} - Status: ${data.status}, Articles: ${data.articles?.length || 0}`)

      // Check if NewsAPI returned an error in the response body
      if (data.status === 'error') {
        console.warn(`[NewsAPI] ${strategy.name} failed: ${data.message}`)
        continue // Try next strategy
      }

      if (!response.ok) {
        console.warn(`[NewsAPI] ${strategy.name} HTTP error: ${response.status}`)
        continue // Try next strategy
      }

      // Validate response structure
      if (!data.articles || !Array.isArray(data.articles)) {
        console.warn(`[NewsAPI] ${strategy.name} - Invalid response format`)
        continue // Try next strategy
      }

      // If we got articles, return them
      if (data.articles.length > 0) {
        console.log(`[NewsAPI] Success with ${strategy.name}: ${data.articles.length} articles`)
        return data as NewsResponse
      } else {
        console.warn(`[NewsAPI] ${strategy.name} returned 0 articles, trying next strategy...`)
        continue // Try next strategy
      }
    } catch (error) {
      console.warn(`[NewsAPI] ${strategy.name} error:`, error)
      continue // Try next strategy
    }
  }

  // If all strategies failed, throw an error
  throw new Error('All API strategies failed. NewsAPI may be unavailable or your API key may have restrictions. Try checking your API key status at newsapi.org')
}

export async function fetchArticleById(id: string): Promise<NewsArticle | null> {
  if (!API_KEY || API_KEY === 'your_api_key_here') {
    return null
  }

  // Try multiple strategies to find the article
  const strategies = [
    { url: `${BASE_URL}/top-headlines?country=in&pageSize=100&apiKey=${API_KEY}`, name: 'India headlines' },
    { url: `${BASE_URL}/top-headlines?country=us&pageSize=100&apiKey=${API_KEY}`, name: 'US headlines' },
    { url: `${BASE_URL}/everything?q=India&language=en&sortBy=publishedAt&pageSize=100&apiKey=${API_KEY}`, name: 'Everything: India' },
  ]

  for (const strategy of strategies) {
    try {
      const response = await fetch(strategy.url, {
        cache: 'no-store',
      })

      if (!response.ok) {
        continue
      }

      const data: NewsResponse = await response.json()
      
      if (data.status === 'error' || !data.articles) {
        continue
      }

      const article = data.articles.find((_, index) => index.toString() === id)
      if (article) {
        return article
      }
    } catch (error) {
      continue
    }
  }

  return null
}

