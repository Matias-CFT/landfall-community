import Link from 'next/link'

export default function Footer() {
    return (
        <footer className="bg-gray-900 text-white py-8 mt-12">
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
                    {/* Logo Section */}
                    <div>
                        <div className="flex items-center mb-4">
                            <span className="text-green-500 text-2xl">▲</span>
                            <span className="ml-2 text-xl font-bold">LANDFALL</span>
                        </div>
                        <p className="text-gray-400 text-sm">
                            Comunidad de Commander en español desde 2015
                        </p>
                    </div>

                    {/* Links Section */}
                    <div>
                        <h3 className="font-bold mb-4">ENLACES</h3>
                        <ul className="space-y-2 text-gray-400">
                            <li>
                                <Link href="/articulos" className="hover:text-green-500 transition">
                                    Artículos
                                </Link>
                            </li>
                            <li>
                                <Link href="/decklists" className="hover:text-green-500 transition">
                                    Decklists
                                </Link>
                            </li>
                            <li>
                                <Link href="/participa" className="hover:text-green-500 transition">
                                    Participa
                                </Link>
                            </li>
                            <li>
                                <Link href="/nosotros" className="hover:text-green-500 transition">
                                    Quiénes Somos
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Social Section */}
                    <div>
                        <h3 className="font-bold mb-4">SÍGUENOS</h3>
                        <div className="flex space-x-4">
                            <a href="https://www.facebook.com/mtglandfall" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-green-500 transition">
                                Facebook
                            </a>
                            <a href="https://x.com/mtg_landfall" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-green-500 transition">
                                Twitter
                            </a>
                            <a href="https://www.instagram.com/mtg_landfall/" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-green-500 transition">
                                Instagram
                            </a>
                            <a href="https://www.youtube.com/landfalltv" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-green-500 transition">
                                YouTube
                            </a>
                        </div>
                    </div>
                </div>

                {/* Copyright */}
                <div className="border-t border-gray-800 pt-6 text-center text-sm text-gray-400">
                    <p className="mb-2">
                        Wizards of the Coast, Magic: The Gathering, and their logos are trademarks of Wizards of the Coast LLC in the United States and other countries. © 2009 Wizards. All Rights Reserved.
                    </p>
                    <p>© {new Date().getFullYear()} Landfall. Todos los derechos reservados.</p>
                </div>
            </div>
        </footer>
    )
}
