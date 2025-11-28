import { NewsArticle } from '@/lib/newsapi'
import NewsCard from './NewsCard'

interface NewsGridProps {
  articles: NewsArticle[]
  startIndex?: number
}

export default function NewsGrid({ articles, startIndex = 1 }: NewsGridProps) {
  if (articles.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500 text-lg">No articles found.</p>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {articles.map((article, index) => (
        <NewsCard
          key={`${article.url}-${index}`}
          article={article}
          index={startIndex + index}
        />
      ))}
    </div>
  )
}

