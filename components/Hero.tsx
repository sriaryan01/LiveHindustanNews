import Link from 'next/link'
import { NewsArticle } from '@/lib/newsapi'
import NewsImage from './NewsImage'

interface HeroProps {
  article: NewsArticle
  index: number
}

export default function Hero({ article, index }: HeroProps) {
  const formattedDate = new Date(article.publishedAt).toLocaleDateString('en-IN', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })

  return (
    <Link href={`/news/${index}`} className="block group">
      <article className="relative w-full h-[500px] md:h-[600px] rounded-lg overflow-hidden shadow-2xl">
        <NewsImage
          src={article.urlToImage}
          alt={article.title}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-500"
          priority
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-6 md:p-12 text-white">
          <div className="max-w-4xl">
            <div className="flex items-center space-x-4 mb-3">
              <span className="px-3 py-1 bg-primary text-white text-sm font-semibold rounded">
                {article.source.name}
              </span>
              <span className="text-sm text-gray-300">{formattedDate}</span>
            </div>
            <h1 className="text-3xl md:text-5xl font-bold mb-4 line-clamp-3 group-hover:text-primary transition-colors">
              {article.title}
            </h1>
            {article.description && (
              <p className="text-lg md:text-xl text-gray-200 line-clamp-2 mb-4">
                {article.description}
              </p>
            )}
            <span className="inline-flex items-center text-lg font-semibold group-hover:underline">
              Read Full Story →
            </span>
          </div>
        </div>
      </article>
    </Link>
  )
}

