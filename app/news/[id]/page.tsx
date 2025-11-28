import { fetchArticleById } from '@/lib/newsapi'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import ErrorBoundary from '@/components/ErrorBoundary'
import NewsImage from '@/components/NewsImage'

interface ArticlePageProps {
  params: {
    id: string
  }
}

export default async function ArticlePage({ params }: ArticlePageProps) {
  const article = await fetchArticleById(params.id)

  if (!article) {
    notFound()
  }

  const formattedDate = new Date(article.publishedAt).toLocaleDateString('en-IN', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })

  return (
    <ErrorBoundary>
      <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Link
          href="/"
          className="inline-flex items-center text-primary hover:text-primary-dark mb-6 transition-colors"
        >
          <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Back to Home
        </Link>

        <header className="mb-8">
          <div className="flex items-center space-x-4 mb-4">
            <span className="px-3 py-1 bg-primary text-white text-sm font-semibold rounded">
              {article.source.name}
            </span>
            <span className="text-gray-500 text-sm">{formattedDate}</span>
            {article.author && (
              <span className="text-gray-500 text-sm">By {article.author}</span>
            )}
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
            {article.title}
          </h1>
          {article.description && (
            <p className="text-xl text-gray-600 mb-6 leading-relaxed">
              {article.description}
            </p>
          )}
        </header>

        {article.urlToImage && (
          <div className="relative w-full h-96 md:h-[500px] mb-8 rounded-lg overflow-hidden shadow-lg bg-gray-200">
            <NewsImage
              src={article.urlToImage}
              alt={article.title}
              fill
              className="object-cover"
              priority
              sizes="(max-width: 768px) 100vw, 896px"
            />
          </div>
        )}

        <div className="prose prose-lg max-w-none">
          {article.content ? (
            <div className="text-gray-700 leading-relaxed whitespace-pre-line">
              {article.content.replace(/\[\+\d+ chars\]/g, '')}
            </div>
          ) : (
            <div className="text-gray-700 leading-relaxed">
              <p>{article.description}</p>
              <p className="mt-4 text-gray-500 italic">
                For the full article, please visit the source website.
              </p>
            </div>
          )}

          <div className="mt-8 pt-8 border-t border-gray-200">
            <a
              href={article.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center px-6 py-3 bg-primary text-white font-semibold rounded-lg hover:bg-primary-dark transition-colors"
            >
              Read Full Article on Source
              <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
              </svg>
            </a>
          </div>
        </div>
      </article>
    </ErrorBoundary>
  )
}

