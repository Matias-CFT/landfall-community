import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET() {
    try {
        const tags = await prisma.tag.findMany({
            include: {
                articles: {
                    where: { published: true },
                    select: { id: true },
                },
            },
        })

        const tagsWithCount = tags.map((tag: any) => ({
            ...tag,
            articleCount: tag.articles.length,
            articles: undefined,
        }))

        return NextResponse.json(tagsWithCount)
    } catch (error) {
        return NextResponse.json(
            { error: 'Error fetching tags' },
            { status: 500 }
        )
    }
}

export async function POST(request: Request) {
    try {
        const body = await request.json()
        const { name } = body

        const slug = name.toLowerCase().replace(/\s+/g, '-')

        const tag = await prisma.tag.create({
            data: {
                name,
                slug,
            },
        })

        return NextResponse.json(tag)
    } catch (error) {
        return NextResponse.json(
            { error: 'Error creating tag' },
            { status: 500 }
        )
    }
}
