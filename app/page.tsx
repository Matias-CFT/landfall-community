import ArticleCard from '@/components/ArticleCard'
import Header from '@/components/Header'
import Sidebar from '@/components/Sidebar'
import Footer from '@/components/Footer'
import { prisma } from '@/lib/prisma'

async function getArticles() {
  const articles = await prisma.article.findMany({
    where: { published: true },
    include: {
      categories: true,
      tags: true,
    },
    orderBy: {
      createdAt: 'desc',
    },
  })

  return articles
}

export default async function Home() {
  const articles = await getArticles()

  return (
    <div className="min-h-screen bg-gray-800">
      <Header />

      <main className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content - 2/3 width */}
          <div className="lg:col-span-2">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {articles.map((article) => (
                <ArticleCard
                  key={article.id}
                  id={article.id}
                  title={article.title}
                  excerpt={article.excerpt}
                  featuredImage={article.featuredImage || ''}
                  author={article.author}
                  createdAt={article.createdAt}
                  categories={article.categories}
                  slug={article.slug}
                />
              ))}
            </div>
          </div>

          {/* Sidebar - 1/3 width */}
          <div className="lg:col-span-1">
            <Sidebar />
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
