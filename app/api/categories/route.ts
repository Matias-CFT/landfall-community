import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET() {
    try {
        const categories = await prisma.category.findMany({
            include: {
                articles: {
                    where: { published: true },
                    select: { id: true },
                },
            },
        })

        const categoriesWithCount = categories.map((category: any) => ({
            ...category,
            articleCount: category.articles.length,
            articles: undefined,
        }))

        return NextResponse.json(categoriesWithCount)
    } catch (error) {
        return NextResponse.json(
            { error: 'Error fetching categories' },
            { status: 500 }
        )
    }
}

export async function POST(request: Request) {
    try {
        const body = await request.json()
        const { name } = body

        const slug = name.toLowerCase().replace(/\s+/g, '-')

        const category = await prisma.category.create({
            data: {
                name,
                slug,
            },
        })

        return NextResponse.json(category)
    } catch (error) {
        return NextResponse.json(
            { error: 'Error creating category' },
            { status: 500 }
        )
    }
}
