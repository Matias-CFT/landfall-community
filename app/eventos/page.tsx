import Header from '@/components/Header'
import Footer from '@/components/Footer'
import Link from 'next/link'
import { Calendar, MapPin, Users } from 'lucide-react'

export default function Eventos() {
    const eventos = [
        {
            id: 1,
            title: 'TORNEO CEDH',
            description: 'Competencia de Commander de alto nivel. Trae tu mejor mazo y compite contra los mejores jugadores.',
            date: 'Sábados 15:00 hrs',
            location: 'Diversas sedes',
            players: '16-32 jugadores',
            category: 'CEDH',
            color: 'bg-red-600'
        },
        {
            id: 2,
            title: 'TORNEO BUDGET',
            description: 'Commander con presupuesto limitado. Demuestra que no necesitas gastar una fortuna para ganar.',
            date: 'Domingos 14:00 hrs',
            location: 'Tiendas locales',
            players: '16-24 jugadores',
            category: 'Budget',
            color: 'bg-blue-600'
        },
        {
            id: 3,
            title: 'COMANDANTES Y CERVEZAS',
            description: 'Evento casual para disfrutar del Commander en un ambiente relajado. Trae tu mazo favorito y comparte con la comunidad.',
            date: 'Viernes 19:00 hrs',
            location: 'Bares y pubs',
            players: 'Abierto',
            category: 'Comandantes y Cervezas',
            color: 'bg-amber-600'
        }
    ]

    return (
        <div className="min-h-screen bg-gray-800">
            <Header />

            <main className="container mx-auto px-4 py-8">
                {/* Hero Section */}
                <div className="bg-gradient-to-r from-green-600 to-green-800 rounded-lg p-12 mb-8 text-white">
                    <h1 className="text-5xl font-bold mb-4">EVENTOS</h1>
                    <p className="text-xl text-green-100">
                        Únete a nuestros torneos y eventos de Commander. ¡Hay algo para todos los niveles!
                    </p>
                </div>

                {/* Eventos Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {eventos.map((evento) => (
                        <div key={evento.id} className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-2xl transition-shadow">
                            {/* Header con categoría */}
                            <div className={`${evento.color} text-white py-4 px-6`}>
                                <h2 className="text-2xl font-bold">{evento.title}</h2>
                                <span className="text-sm font-medium bg-white/20 px-3 py-1 rounded-full inline-block mt-2">
                                    {evento.category}
                                </span>
                            </div>

                            {/* Contenido */}
                            <div className="p-6">
                                <p className="text-gray-700 mb-6 leading-relaxed">
                                    {evento.description}
                                </p>

                                {/* Detalles del evento */}
                                <div className="space-y-3 mb-6">
                                    <div className="flex items-center text-gray-600">
                                        <Calendar className="w-5 h-5 mr-3 text-green-600" />
                                        <span className="font-medium">{evento.date}</span>
                                    </div>
                                    <div className="flex items-center text-gray-600">
                                        <MapPin className="w-5 h-5 mr-3 text-green-600" />
                                        <span>{evento.location}</span>
                                    </div>
                                    <div className="flex items-center text-gray-600">
                                        <Users className="w-5 h-5 mr-3 text-green-600" />
                                        <span>{evento.players}</span>
                                    </div>
                                </div>

                                {/* Botón */}
                                <button className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-3 rounded-lg transition">
                                    MÁS INFORMACIÓN
                                </button>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Información adicional */}
                <div className="mt-12 bg-white rounded-lg shadow-md p-8">
                    <h2 className="text-3xl font-bold mb-6 text-gray-900">¿Cómo Participar?</h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <div className="text-center">
                            <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                                <span className="text-3xl font-bold text-green-600">1</span>
                            </div>
                            <h3 className="text-xl font-bold mb-2 text-gray-900">Elige tu Evento</h3>
                            <p className="text-gray-600">
                                Selecciona el evento que mejor se adapte a tu estilo de juego
                            </p>
                        </div>
                        <div className="text-center">
                            <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                                <span className="text-3xl font-bold text-green-600">2</span>
                            </div>
                            <h3 className="text-xl font-bold mb-2 text-gray-900">Regístrate</h3>
                            <p className="text-gray-600">
                                Contacta con los organizadores a través de nuestras redes sociales
                            </p>
                        </div>
                        <div className="text-center">
                            <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                                <span className="text-3xl font-bold text-green-600">3</span>
                            </div>
                            <h3 className="text-xl font-bold mb-2 text-gray-900">¡Juega!</h3>
                            <p className="text-gray-600">
                                Prepara tu mazo y disfruta del mejor formato de Magic
                            </p>
                        </div>
                    </div>
                </div>

                {/* Call to Action */}
                <div className="mt-8 bg-purple-900 text-white rounded-lg shadow-md p-8 text-center">
                    <h2 className="text-3xl font-bold mb-4">¡Únete a Nuestra Comunidad!</h2>
                    <p className="mb-6 text-purple-200">
                        Mantente al tanto de todos nuestros eventos en Discord
                    </p>
                    <a
                        href="https://discord.gg/SRWwP79ZMw"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-block px-8 py-3 bg-white text-purple-900 font-bold rounded-lg hover:bg-gray-100 transition transform hover:scale-105"
                    >
                        UNIRSE A DISCORD
                    </a>
                </div>
            </main>

            <Footer />
        </div>
    )
}
