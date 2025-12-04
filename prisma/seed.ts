import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
    // Limpiar datos existentes
    await prisma.article.deleteMany()
    await prisma.category.deleteMany()
    await prisma.tag.deleteMany()

    // Crear categorías
    const eventos = await prisma.category.create({
        data: { name: 'Eventos', slug: 'eventos' },
    })

    const noticias = await prisma.category.create({
        data: { name: 'Noticias', slug: 'noticias' },
    })

    const articulos = await prisma.category.create({
        data: { name: 'Artículos', slug: 'articulos' },
    })

    // Crear tags
    const casual = await prisma.tag.create({
        data: { name: 'CASUAL', slug: 'casual' },
    })

    const cedh = await prisma.tag.create({
        data: { name: 'CEDH', slug: 'cedh' },
    })

    const chile = await prisma.tag.create({
        data: { name: 'CHILE', slug: 'chile' },
    })

    const combo = await prisma.tag.create({
        data: { name: 'COMBO', slug: 'combo' },
    })

    const commander = await prisma.tag.create({
        data: { name: 'COMMANDER', slug: 'commander' },
    })

    const commander2019 = await prisma.tag.create({
        data: { name: 'COMMANDER 2019', slug: 'commander-2019' },
    })

    const commanderChile = await prisma.tag.create({
        data: { name: 'COMMANDER CHILE', slug: 'commander-chile' },
    })

    const commanderCube = await prisma.tag.create({
        data: { name: 'COMMANDERCUBE', slug: 'commandercube' },
    })

    const competitive = await prisma.tag.create({
        data: { name: 'COMPETITIVE', slug: 'competitive' },
    })

    const decklist = await prisma.tag.create({
        data: { name: 'DECKLIST', slug: 'decklist' },
    })

    const edh = await prisma.tag.create({
        data: { name: 'EDH', slug: 'edh' },
    })

    const edhChile = await prisma.tag.create({
        data: { name: 'EDH CHILE', slug: 'edh-chile' },
    })

    // Crear artículos
    await prisma.article.create({
        data: {
            title: 'TORNEO CEDH NOVIEMBRE 2025',
            slug: 'torneo-cedh-noviembre-2025',
            excerpt:
                'Prepárate para el torneo más competitivo del año. Commander de alto nivel en noviembre.',
            content: `
# TORNEO CEDH NOVIEMBRE 2025

¡Únete al torneo de Commander competitivo más esperado del año!

## Detalles del Evento

- **Fecha**: Noviembre 2025
- **Formato**: cEDH (Competitive Elder Dragon Highlander)
- **Premios**: Por anunciar
- **Ubicación**: Santiago, Chile

## Reglas

El torneo seguirá las reglas oficiales de cEDH con las siguientes consideraciones:

1. Mazos deben seguir la lista de cartas baneadas de cEDH
2. Partidas a 4 jugadores
3. Sistema suizo de rondas

¡No te pierdas esta oportunidad de competir con los mejores jugadores de Commander en Chile!
      `,
            featuredImage:
                'https://images.unsplash.com/photo-1566576721346-d4a3b4eaeb55?w=800',
            author: 'Equipo Landfall',
            published: true,
            categories: {
                connect: [{ id: eventos.id }],
            },
            tags: {
                connect: [
                    { id: cedh.id },
                    { id: chile.id },
                    { id: commander.id },
                    { id: competitive.id },
                ],
            },
        },
    })

    await prisma.article.create({
        data: {
            title: 'TORNEO COMMANDER BUDGET EN BLOOD MOON FEST',
            slug: 'torneo-commander-budget-blood-moon-fest',
            excerpt:
                'Commander con presupuesto limitado. Diversión garantizada para todos los jugadores.',
            content: `
# TORNEO COMMANDER BUDGET EN BLOOD MOON FEST

¿Quieres demostrar que no necesitas gastar una fortuna para jugar Commander competitivo?

## Información del Torneo

- **Formato**: Commander Budget
- **Límite de presupuesto**: $100 USD
- **Evento**: Blood Moon Fest
- **Premios**: Sobres, cartas promocionales y más

## Restricciones

- Mazos no pueden exceder $100 USD según precios de TCGPlayer
- Se permite el uso de proxies para cartas básicas
- Comandante no cuenta para el límite de presupuesto

¡Una excelente oportunidad para jugadores nuevos y experimentados!
      `,
            featuredImage:
                'https://images.unsplash.com/photo-1511512578047-dfb367046420?w=800',
            author: 'Ana Martínez',
            published: true,
            categories: {
                connect: [{ id: eventos.id }],
            },
            tags: {
                connect: [
                    { id: casual.id },
                    { id: commander.id },
                    { id: chile.id },
                    { id: commanderChile.id },
                ],
            },
        },
    })

    await prisma.article.create({
        data: {
            title: 'TORNEO PRECON A BENEFICENCIA',
            slug: 'torneo-precon-beneficencia',
            excerpt:
                'Juega con mazos preconstruidos y ayuda a una buena causa. Toda la recaudación será donada.',
            content: `
# TORNEO PRECON A BENEFICENCIA

¡Juega Commander y ayuda a quien más lo necesita!

## Sobre el Evento

Este torneo benéfico utilizará exclusivamente mazos preconstruidos de Commander. Todos los participantes usarán los mismos mazos disponibles para garantizar un campo de juego nivelado.

## Detalles de la Donación

- 100% de la recaudación será donada
- Beneficiario: Fundación Ayuda Infantil Chile
- Inscripción: $5.000 CLP

## Mazos Disponibles

- Mystic Intellect (Commander 2019)
- Primal Genesis (Commander 2019)
- Merciless Rage (Commander 2019)
- Faceless Menace (Commander 2019)

¡Ven, juega y haz la diferencia!
      `,
            featuredImage:
                'https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?w=800',
            author: 'Carlos Rodríguez',
            published: true,
            categories: {
                connect: [{ id: eventos.id }],
            },
            tags: {
                connect: [
                    { id: casual.id },
                    { id: commander.id },
                    { id: commander2019.id },
                    { id: chile.id },
                ],
            },
        },
    })

    await prisma.article.create({
        data: {
            title: 'GUÍA COMPLETA DE COMMANDER PARA PRINCIPIANTES',
            slug: 'guia-completa-commander-principiantes',
            excerpt:
                'Todo lo que necesitas saber para empezar a jugar Commander. Desde las reglas básicas hasta la construcción de tu primer mazo.',
            content: `
# GUÍA COMPLETA DE COMMANDER PARA PRINCIPIANTES

Commander es el formato más popular de Magic: The Gathering. Esta guía te ayudará a dar tus primeros pasos.

## ¿Qué es Commander?

Commander (también conocido como EDH - Elder Dragon Highlander) es un formato multijugador de Magic donde:

- Cada mazo tiene exactamente 100 cartas
- Una carta es tu Comandante (una criatura legendaria)
- No puedes tener cartas duplicadas (excepto tierras básicas)
- Los colores de tu mazo están limitados por la identidad de color de tu Comandante

## Construyendo tu Primer Mazo

1. Elige tu Comandante
2. Añade 36-40 tierras
3. Incluye rampeo de maná (10-12 cartas)
4. Cartas de robo (10-12 cartas)
5. Remoción (10-12 cartas)
6. Criaturas y hechizos temáticos

¡Empieza tu aventura en Commander hoy!
      `,
            featuredImage:
                'https://images.unsplash.com/photo-1606660265514-358ebbadc80d?w=800',
            author: 'María González',
            published: true,
            categories: {
                connect: [{ id: articulos.id }],
            },
            tags: {
                connect: [{ id: commander.id }, { id: edh.id }, { id: casual.id }],
            },
        },
    })

    await prisma.article.create({
        data: {
            title: 'TOP 10 COMANDANTES PARA COMBO EN 2025',
            slug: 'top-10-comandantes-combo-2025',
            excerpt:
                'Los mejores comandantes para estrategias de combo este año. Descubre las combinaciones más poderosas.',
            content: `
# TOP 10 COMANDANTES PARA COMBO EN 2025

Si te gustan las victorias explosivas, estos comandantes son perfectos para ti.

## 1. Kinnan, Bonder Prodigy

Duplica el maná de tus permanentes. Combos infinitos con Basalt Monolith.

## 2. Thrasios & Tymna

El dúo de cEDH por excelencia. Acceso a 4 colores y sinergia brutal.

## 3. Kess, Dissident Mage

Reusa hechizos desde tu cementerio. Consulta + Oráculo perfecto.

## 4. Najeela, the Blade-Blossom

Combos de combate infinitos con cualquier fuente de 5 maná.

## 5. Urza, Lord High Artificer

Convierte artefactos en maná. Synergy total con Winter Orb.

... [continúa la lista]

¿Cuál es tu comandante de combo favorito?
      `,
            featuredImage:
                'https://images.unsplash.com/photo-1612036782180-6f0b6cd846fe?w=800',
            author: 'Diego Silva',
            published: true,
            categories: {
                connect: [{ id: articulos.id }],
            },
            tags: {
                connect: [
                    { id: combo.id },
                    { id: commander.id },
                    { id: competitive.id },
                    { id: decklist.id },
                ],
            },
        },
    })

    await prisma.article.create({
        data: {
            title: 'DECKLIST: ATRAXA SUPERFRIENDS OPTIMIZADA',
            slug: 'decklist-atraxa-superfriends-optimizada',
            excerpt:
                'Lista completa del mazo Atraxa Superfriends optimizado para pods competitivos. Incluye análisis de cartas clave.',
            content: `
# DECKLIST: ATRAXA SUPERFRIENDS OPTIMIZADA

Atraxa es la comandante perfecta para una estrategia de Planeswalkers.

## Lista de Cartas

### Comandante
- Atraxa, Praetors' Voice

### Planeswalkers (30)
- Teferi, Hero of Dominaria
- Narset, Parter of Veils
- Oko, Thief of Crowns
- Karn, the Great Creator
- Jace, the Mind Sculptor
- ... [lista completa]

### Criaturas (10)
- Noble Hierarch
- Birds of Paradise
- Seedborn Muse
- ... [continúa]

### Artefactos (15)
- The Chain Veil
- Mana Crypt
- Sol Ring
- ... [continúa]

## Estrategia

El objetivo es acumular Planeswalkers y usar Atraxa para acelerar sus contadores de lealtad.

Cartas clave: The Chain Veil, Doubling Season, Oath of Teferi
      `,
            featuredImage:
                'https://images.unsplash.com/photo-1605979399824-5d9b8b0d1f7b?w=800',
            author: 'Luis Fernández',
            published: true,
            categories: {
                connect: [{ id: articulos.id }],
            },
            tags: {
                connect: [
                    { id: decklist.id },
                    { id: commander.id },
                    { id: competitive.id },
                ],
            },
        },
    })

    console.log('✅ Base de datos poblada exitosamente con 6 artículos, 3 categorías y 12 tags')
}

main()
    .then(async () => {
        await prisma.$disconnect()
    })
    .catch(async (e) => {
        console.error(e)
        await prisma.$disconnect()
        process.exit(1)
    })
