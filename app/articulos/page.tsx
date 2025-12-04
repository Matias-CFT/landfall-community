import Header from '@/components/Header'
import Footer from '@/components/Footer'
import ArticleCard from '@/components/ArticleCard'
import { prisma } from '@/lib/prisma'
import { Youtube, Calendar } from 'lucide-react'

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

export default async function Articulos() {
    const articles = await getArticles()

    // Últimos videos de YouTube (datos de ejemplo basados en Landfall TV)
    const videos = [
        {
            id: 1,
            title: 'TORNEO CEDH NACIONAL - FINAL',
            thumbnail: 'https://images.unsplash.com/photo-1511882150382-421056c89033?w=800',
            duration: '45:23',
            views: '2.5K',
            date: '3 días atrás'
        },
        {
            id: 2,
            title: 'GAMEPLAY: Atraxa vs Kinnan vs Tymna/Thrasios',
            thumbnail: 'https://images.unsplash.com/photo-1612036782180-6f0b6cd846fe?w=800',
            duration: '52:18',
            views: '1.8K',
            date: '1 semana atrás'
        },
        {
            id: 3,
            title: 'TECH TALK: Nuevas Cartas para Commander',
            thumbnail: 'https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?w=800',
            duration: '28:45',
            views: '3.2K',
            date: '2 semanas atrás'
        }
    ]

    // Noticias de torneos
    const torneoNoticias = [
        {
            id: 1,
            title: 'RESULTADOS TORNEO CEDH NOVIEMBRE 2025',
            excerpt: 'El pasado fin de semana se llevó a cabo el torneo más competitivo del año con más de 64 jugadores.',
            date: '28 de Noviembre, 2025',
            category: 'Torneos',
            image: 'https://images.unsplash.com/photo-1566576721346-d4a3b4eaeb55?w=800'
        },
        {
            id: 2,
            title: 'RESUMEN TORNEO BUDGET BLOOD MOON FEST',
            excerpt: 'Increíble participación en el torneo budget con mazos creativos y mucha diversión.',
            date: '21 de Noviembre, 2025',
            category: 'Torneos',
            image: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?w=800'
        },
        {
            id: 3,
            title: 'ÉXITO EN TORNEO PRECON BENÉFICO',
            excerpt: 'La comunidad se unió para apoyar una gran causa mientras jugaban Commander con mazos preconstruidos.',
            date: '15 de Noviembre, 2025',
            category: 'Torneos',
            image: 'https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?w=800'
        }
    ]

    return (
        <div className="min-h-screen bg-gray-800">
            <Header />

            <main className="container mx-auto px-4 py-8">
                {/* Hero Section */}
                <div className="bg-gradient-to-r from-pink-600 to-purple-700 rounded-lg p-12 mb-8 text-white">
                    <h1 className="text-5xl font-bold mb-4">ARTÍCULOS</h1>
                    <p className="text-xl text-pink-100">
                        Noticias, análisis y contenido sobre Commander en español
                    </p>
                </div>

                {/* Sección de Videos de YouTube */}
                <div className="mb-12">
                    <div className="flex items-center justify-between mb-6">
                        <h2 className="text-3xl font-bold text-white flex items-center">
                            <Youtube className="w-8 h-8 mr-3 text-red-500" />
                            ÚLTIMOS VIDEOS - LANDFALL TV
                        </h2>
                        <a
                            href="https://www.youtube.com/landfalltv"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-white hover:text-red-500 transition font-medium"
                        >
                            Ver Canal →
                        </a>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                        {videos.map((video) => (
                            <div key={video.id} className="bg-gray-900 rounded-lg overflow-hidden hover:shadow-2xl transition-shadow cursor-pointer">
                                <div className="relative">
                                    <img
                                        src={video.thumbnail}
                                        alt={video.title}
                                        className="w-full h-48 object-cover"
                                    />
                                    <div className="absolute bottom-2 right-2 bg-black/80 text-white px-2 py-1 rounded text-sm font-bold">
                                        {video.duration}
                                    </div>
                                </div>
                                <div className="p-4">
                                    <h3 className="text-white font-bold mb-2 line-clamp-2">{video.title}</h3>
                                    <div className="flex items-center justify-between text-gray-400 text-sm">
                                        <span>{video.views} vistas</span>
                                        <span>{video.date}</span>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="bg-red-600 rounded-lg p-6 text-white text-center">
                        <p className="mb-4 text-lg">
                            📺 Suscríbete a nuestro canal de YouTube para más contenido de Commander
                        </p>
                        <a
                            href="https://www.youtube.com/landfalltv?sub_confirmation=1"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-block px-8 py-3 bg-white text-red-600 font-bold rounded-lg hover:bg-gray-100 transition"
                        >
                            SUSCRIBIRSE AHORA
                        </a>
                    </div>
                </div>

                {/* Sección de Noticias de Torneos */}
                <div className="mb-12">
                    <h2 className="text-3xl font-bold text-white mb-6 flex items-center">
                        <Calendar className="w-8 h-8 mr-3 text-green-500" />
                        NOTICIAS DE TORNEOS
                    </h2>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {torneoNoticias.map((noticia) => (
                            <article key={noticia.id} className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-2xl transition-shadow">
                                <img
                                    src={noticia.image}
                                    alt={noticia.title}
                                    className="w-full h-48 object-cover"
                                />
                                <div className="p-6">
                                    <span className="inline-block bg-green-600 text-white text-xs font-bold px-3 py-1 rounded-full mb-3">
                                        {noticia.category}
                                    </span>
                                    <h3 className="text-xl font-bold text-pink-600 mb-3 hover:text-pink-700 transition">
                                        {noticia.title}
                                    </h3>
                                    <p className="text-gray-600 mb-4 line-clamp-2">
                                        {noticia.excerpt}
                                    </p>
                                    <div className="flex items-center justify-between text-sm text-gray-500">
                                        <span>{noticia.date}</span>
                                        <button className="text-green-600 hover:text-green-700 font-medium">
                                            Leer más →
                                        </button>
                                    </div>
                                </div>
                            </article>
                        ))}
                    </div>
                </div>

                {/* Todos los Artículos */}
                <div>
                    <h2 className="text-3xl font-bold text-white mb-6">TODOS LOS ARTÍCULOS</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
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
            </main>

            <Footer />
        </div>
    )
}
