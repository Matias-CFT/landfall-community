import Link from 'next/link'
import Image from 'next/image'
import { Calendar, User } from 'lucide-react'
import { format } from 'date-fns'
import { es } from 'date-fns/locale'

interface ArticleCardProps {
    id: string
    title: string
    excerpt: string
    featuredImage?: string
    author: string
    createdAt: Date
    categories: { name: string; slug: string }[]
    slug: string
}

export default function ArticleCard({
    title,
    excerpt,
    featuredImage,
    author,
    createdAt,
    categories,
    slug
}: ArticleCardProps) {
    return (
        <article className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow">
            {/* Featured Image */}
            {featuredImage && (
                <Link href={`/articulos/${slug}`} className="block relative h-64 bg-gray-200">
                    <Image
                        src={featuredImage}
                        alt={title}
                        fill
                        className="object-cover"
                    />
                </Link>
            )}

            {/* Content */}
            <div className="p-6">
                {/* Title */}
                <Link href={`/articulos/${slug}`}>
                    <h2 className="text-2xl font-bold text-pink-500 hover:text-pink-600 mb-3 transition">
                        {title}
                    </h2>
                </Link>

                {/* Meta Info */}
                <div className="flex items-center text-sm text-gray-500 mb-4 space-x-4">
                    <span className="flex items-center">
                        by <span className="text-gray-700 ml-1">{author}</span>
                    </span>
                    <span className="flex items-center">
                        <Calendar className="w-4 h-4 mr-1" />
                        {format(createdAt, "d 'de' MMMM, yyyy", { locale: es })}
                    </span>
                    {categories.length > 0 && (
                        <span className="text-gray-700">
                            {categories.map(cat => cat.name).join(', ')}
                        </span>
                    )}
                </div>

                {/* Excerpt */}
                <p className="text-gray-600 mb-4">{excerpt}</p>

                {/* Read More Button */}
                <Link
                    href={`/articulos/${slug}`}
                    className="inline-block px-6 py-2 bg-gray-200 hover:bg-green-500 hover:text-white rounded-md font-medium transition"
                >
                    READ MORE
                </Link>
            </div>
        </article>
    )
}
