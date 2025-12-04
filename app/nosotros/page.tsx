import Header from '@/components/Header'
import Footer from '@/components/Footer'
import Link from 'next/link'

export default function Nosotros() {
    return (
        <div className="min-h-screen bg-gray-800">
            <Header />

            <main className="container mx-auto px-4 py-8">
                <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
                    {/* Sidebar izquierdo */}
                    <aside className="lg:col-span-1">
                        <div className="bg-white rounded-lg shadow-md p-6 sticky top-8">
                            <h3 className="text-xl font-bold mb-4 text-gray-900">NAVEGACIÓN</h3>
                            <nav className="space-y-2">
                                <a href="#sobre-nosotros" className="block py-2 px-3 rounded hover:bg-green-500 hover:text-white transition">
                                    Sobre Nosotros
                                </a>
                                <a href="#mision" className="block py-2 px-3 rounded hover:bg-green-500 hover:text-white transition">
                                    Nuestra Misión
                                </a>
                                <a href="#equipo" className="block py-2 px-3 rounded hover:bg-green-500 hover:text-white transition">
                                    Equipo
                                </a>
                                <a href="#discord" className="block py-2 px-3 rounded hover:bg-green-500 hover:text-white transition">
                                    Discord
                                </a>
                            </nav>
                        </div>
                    </aside>

                    {/* Contenido principal */}
                    <div className="lg:col-span-3">
                        <div className="bg-gray-900 text-white rounded-lg p-8 mb-8">
                            <h1 className="text-4xl font-bold mb-2">QUIÉNES SOMOS</h1>
                            <p className="text-gray-300">Landfall: Commander en Español</p>
                        </div>

                        {/* Sobre Nosotros */}
                        <div id="sobre-nosotros" className="bg-white rounded-lg shadow-md p-8 mb-8">
                            <h2 className="text-2xl font-bold mb-6 text-pink-500">SOBRE NOSOTROS</h2>
                            <div className="space-y-4 text-gray-700 leading-relaxed">
                                <p>
                                    Landfall es una comunidad que nace el año 2015, bajo un grupo de entusiastas que desde el amateurismo pero con un profundo gusto por el Commander, quisieron generar un punto de encuentro de las distintas comunidades con el fin de tener un espacio para profundizar, estudiar, expandir y discutir sobre el formato.
                                </p>
                                <p>
                                    Pero sobre todo un espacio donde las miles de visiones existentes sobre Commander puedan contraponerse en un espacio donde prime el respeto y el conocimiento.
                                </p>
                            </div>
                        </div>

                        {/* Misión */}
                        <div id="mision" className="bg-white rounded-lg shadow-md p-8 mb-8">
                            <h2 className="text-2xl font-bold mb-6 text-pink-500">NUESTRA MISIÓN</h2>
                            <div className="space-y-4 text-gray-700 leading-relaxed">
                                <p>
                                    Landfall busca ser un referente y un punto de encuentro para todo jugador de Commander en español, un espacio al cual todos están invitados a discutir, opinar y sobretodo participar.
                                </p>
                                <p>
                                    En esta página podrán encontrar ideas de todo tipo de mazos: competitivos o casuales, combo o agro, económicos o caros, entretenidos o control…
                                </p>
                                <p>
                                    Landfall nace del amateurismo y el amor por el Commander: es un punto donde convergen distintos jugadores con distintas visiones y opiniones sobre el formato, por lo mismo Landfall no es solo una voz, sino que son varias voces, las cuales son la representación del pensamiento de cada uno de nuestros colaboradores.
                                </p>
                            </div>
                        </div>

                        {/* Colaboradores */}
                        <div className="bg-white rounded-lg shadow-md p-8 mb-8">
                            <h2 className="text-2xl font-bold mb-6 text-pink-500">NUESTROS COLABORADORES</h2>
                            <div className="space-y-4 text-gray-700 leading-relaxed mb-6">
                                <p>
                                    Los Colaboradores de Landfall son jugadores que quieren llevar el formato un paso más allá y han decidido engrosar las filas de Landfall y ayudarnos en nuestra noble cruzada.
                                </p>
                                <p>
                                    Todas las opiniones y comentarios vertidos en sus columnas son personales de ellos, en toda comunidad deben coexistir las distintas opiniones respecto a un mismo tema, es por eso que el equipo de Landfall confía plenamente en que cualquier opinión vertida por nuestros colaboradores será vertida en un tono de respeto y seriedad, que buscarán enriquecer la discusión y la generación de contenido del formato que todos apreciamos.
                                </p>
                                <p>
                                    Con representantes de a lo largo de todo Chile, México, Argentina, Perú, Colombia, USA y España, con mucho orgullo les presentamos a nuestro equipo de colaboradores.
                                </p>
                                <p className="italic text-gray-600">
                                    Los invitamos a recorrer la web y a formar parte de esta comunidad que irá creciendo, dejar sus comentarios y sus sugerencias para ir mejorando día a día.
                                </p>
                            </div>
                        </div>

                        {/* Equipo por Países */}
                        <div id="equipo" className="bg-white rounded-lg shadow-md p-8 mb-8">
                            <h2 className="text-2xl font-bold mb-6 text-pink-500">EQUIPO LANDFALL</h2>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div className="border-l-4 border-green-500 pl-4 py-3">
                                    <h3 className="text-xl font-bold text-gray-900">🇦🇷 ARGENTINA</h3>
                                    <p className="text-gray-600 text-sm">Colaboradores de Argentina</p>
                                </div>

                                <div className="border-l-4 border-green-500 pl-4 py-3">
                                    <h3 className="text-xl font-bold text-gray-900">🇨🇱 CHILE</h3>
                                    <p className="text-gray-600 text-sm">Colaboradores de Chile</p>
                                </div>

                                <div className="border-l-4 border-green-500 pl-4 py-3">
                                    <h3 className="text-xl font-bold text-gray-900">🇨🇴 COLOMBIA</h3>
                                    <p className="text-gray-600 text-sm">Colaboradores de Colombia</p>
                                </div>

                                <div className="border-l-4 border-green-500 pl-4 py-3">
                                    <h3 className="text-xl font-bold text-gray-900">🇪🇸 ESPAÑA</h3>
                                    <p className="text-gray-600 text-sm">Colaboradores de España</p>
                                </div>

                                <div className="border-l-4 border-green-500 pl-4 py-3">
                                    <h3 className="text-xl font-bold text-gray-900">🇺🇸 ESTADOS UNIDOS</h3>
                                    <p className="text-gray-600 text-sm">Colaboradores de Estados Unidos</p>
                                </div>

                                <div className="border-l-4 border-green-500 pl-4 py-3">
                                    <h3 className="text-xl font-bold text-gray-900">🇲🇽 MÉXICO</h3>
                                    <p className="text-gray-600 text-sm">Colaboradores de México</p>
                                </div>

                                <div className="border-l-4 border-green-500 pl-4 py-3">
                                    <h3 className="text-xl font-bold text-gray-900">🇵🇪 PERÚ</h3>
                                    <p className="text-gray-600 text-sm">Colaboradores de Perú</p>
                                </div>
                            </div>
                        </div>

                        {/* Discord */}
                        <div id="discord" className="bg-purple-900 text-white rounded-lg shadow-md p-8 text-center">
                            <h2 className="text-3xl font-bold mb-4">¡ÚNETE A NUESTRO DISCORD!</h2>
                            <p className="mb-6 text-purple-200">Forma parte de nuestra comunidad en Discord y conecta con jugadores de Commander de toda Latinoamérica</p>
                            <a
                                href="https://discord.gg/SRWwP79ZMw"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-block px-8 py-3 bg-white text-purple-900 font-bold rounded-lg hover:bg-gray-100 transition transform hover:scale-105"
                            >
                                UNIRSE A DISCORD
                            </a>
                        </div>
                    </div>
                </div>
            </main>

            <Footer />
        </div>
    )
}
