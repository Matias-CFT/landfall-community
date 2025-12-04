import Link from 'next/link'
import Image from 'next/image'
import { Facebook, Twitter, Instagram, Youtube, Menu } from 'lucide-react'

export default function Header() {
    return (
        <header className="bg-white text-gray-900 shadow-md">
            {/* Trending Banner */}
            <div className="bg-green-600 px-4 py-2 text-sm">
                <div className="container mx-auto flex items-center">
                    <span className="font-bold mr-2 text-white">TRENDING:</span>
                    <span className="text-white">Bienvenidos al Circuito Nacional de Commander.</span>
                </div>
            </div>

            {/* Main Header */}
            <div className="container mx-auto px-4 py-4">
                <div className="flex items-center justify-between">
                    {/* Mobile Menu Button */}
                    <button className="lg:hidden text-gray-900 hover:text-green-600">
                        <Menu className="w-7 h-7" />
                    </button>

                    {/* Logo */}
                    <Link href="/" className="flex items-center">
                        <div className="flex items-center">
                            <Image
                                src="https://www.mtglandfall.com/wp-content/uploads/2015/11/Landfall-Positivo-Digital.png"
                                alt="Landfall Logo"
                                width={150}
                                height={50}
                                className="h-12 w-auto"
                                priority
                            />
                        </div>
                    </Link>

                    {/* Navigation */}
                    <nav className="hidden lg:flex items-center space-x-6 flex-1 justify-center">
                        <Link href="/articulos" className="text-gray-900 font-medium hover:text-green-600 transition">
                            ARTICULOS
                        </Link>
                        <Link href="/eventos" className="text-gray-900 font-medium hover:text-green-600 transition">
                            EVENTOS
                        </Link>
                        <Link href="/decklists" className="text-gray-900 font-medium hover:text-green-600 transition">
                            DECKLISTS
                        </Link>
                        <Link href="/participa" className="text-gray-900 font-medium hover:text-green-600 transition">
                            PARTICIPA
                        </Link>
                        <Link href="/nosotros" className="text-gray-900 font-medium hover:text-green-600 transition">
                            NOSOTROS
                        </Link>
                    </nav>

                    {/* Social Icons */}
                    <div className="hidden lg:flex items-center space-x-4">
                        <a href="https://www.facebook.com/mtglandfall" target="_blank" rel="noopener noreferrer" className="text-gray-700 hover:text-green-600 transition">
                            <Facebook className="w-6 h-6" />
                        </a>
                        <a href="https://x.com/mtg_landfall" target="_blank" rel="noopener noreferrer" className="text-gray-700 hover:text-green-600 transition">
                            <Twitter className="w-6 h-6" />
                        </a>
                        <a href="https://www.instagram.com/mtg_landfall/" target="_blank" rel="noopener noreferrer" className="text-gray-700 hover:text-green-600 transition">
                            <Instagram className="w-6 h-6" />
                        </a>
                        <a href="https://www.youtube.com/landfalltv" target="_blank" rel="noopener noreferrer" className="text-gray-700 hover:text-green-600 transition">
                            <Youtube className="w-6 h-6" />
                        </a>
                    </div>
                </div>
            </div>
        </header>
    )
}
