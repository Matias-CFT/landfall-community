import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET(
    request: Request,
    { params }: { params: Promise<{ slug: string }> }
) {
    try {
        const { slug } = await params
        const article = await prisma.article.findUnique({
            where: { slug },
            include: {
                categories: true,
                tags: true,
            },
        })

        if (!article) {
            return NextResponse.json(
                { error: 'Article not found' },
                { status: 404 }
            )
        }

        return NextResponse.json(article)
    } catch (error) {
        return NextResponse.json(
            { error: 'Error fetching article' },
            { status: 500 }
        )
    }
}
