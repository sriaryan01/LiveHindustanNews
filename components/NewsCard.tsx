import Link from 'next/link'
import { NewsArticle } from '@/lib/newsapi'
import NewsImage from './NewsImage'

interface NewsCardProps {
  article: NewsArticle
  index: number
}

export default function NewsCard({ article, index }: NewsCardProps) {
  const formattedDate = new Date(article.publishedAt).toLocaleDateString('en-IN', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  })

  return (
    <Link href={`/news/${index}`} className="block group">
      <article className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300 h-full flex flex-col">
        <div className="relative w-full h-48 bg-gray-200">
          <NewsImage
            src={article.urlToImage}
            alt={article.title}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-300"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
        </div>
        <div className="p-4 flex-1 flex flex-col">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs text-gray-500 font-medium">
              {article.source.name}
            </span>
            <span className="text-xs text-gray-400">{formattedDate}</span>
          </div>
          <h3 className="text-lg font-semibold text-gray-900 mb-2 line-clamp-2 group-hover:text-primary transition-colors">
            {article.title}
          </h3>
          {article.description && (
            <p className="text-sm text-gray-600 line-clamp-3 flex-1">
              {article.description}
            </p>
          )}
          <div className="mt-3 pt-3 border-t border-gray-100">
            <span className="text-primary text-sm font-medium group-hover:underline">
              Read More →
            </span>
          </div>
        </div>
      </article>
    </Link>
  )
}

