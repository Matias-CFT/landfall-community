import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET() {
    try {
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

        return NextResponse.json(articles)
    } catch (error) {
        return NextResponse.json(
            { error: 'Error fetching articles' },
            { status: 500 }
        )
    }
}

export async function POST(request: Request) {
    try {
        const body = await request.json()
        const { title, excerpt, content, featuredImage, author, categoryIds, tagIds } = body

        // Create slug from title
        const slug = title
            .toLowerCase()
            .replace(/[^a-z0-9]+/g, '-')
            .replace(/(^-|-$)/g, '')

        const article = await prisma.article.create({
            data: {
                title,
                slug,
                excerpt,
                content,
                featuredImage,
                author,
                published: true,
                categories: {
                    connect: categoryIds?.map((id: string) => ({ id })) || [],
                },
                tags: {
                    connect: tagIds?.map((id: string) => ({ id })) || [],
                },
            },
            include: {
                categories: true,
                tags: true,
            },
        })

        return NextResponse.json(article, { status: 201 })
    } catch (error) {
        return NextResponse.json(
            { error: 'Error creating article' },
            { status: 500 }
        )
    }
}
