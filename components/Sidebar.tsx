'use client'

import { Search } from 'lucide-react'
import { useState } from 'react'

export default function Sidebar() {
    const [searchQuery, setSearchQuery] = useState('')

    const tags = [
        'CASUAL', 'CEDH', 'CHILE', 'COMBO', 'COMMANDER',
        'COMMANDER 2019', 'COMMANDER CHILE', 'COMMANDERCUBE',
        'COMPETITIVE', 'DECKLIST', 'EDH', 'EDH CHILE'
    ]

    return (
        <aside className="space-y-6">
            {/* Search Box */}
            <div className="bg-white rounded-lg shadow-md p-4">
                <div className="relative">
                    <input
                        type="text"
                        placeholder="BUSCAR ..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full px-4 py-2 border border-gray-300 rounded-md pr-10 focus:outline-none focus:ring-2 focus:ring-green-500"
                    />
                    <button className="absolute right-2 top-1/2 transform -translate-y-1/2">
                        <Search className="w-5 h-5 text-gray-400" />
                    </button>
                </div>
            </div>

            {/* Discord Widget */}
            <div className="bg-gray-800 rounded-lg shadow-md p-6 text-white">
                <h3 className="text-xl font-bold mb-4">¡ÚNETE A NUESTRO DISCORD!</h3>
                <div className="bg-indigo-600 rounded-lg p-6 text-center">
                    <div className="text-6xl mb-4">🎮</div>
                    <h4 className="text-2xl font-bold mb-2">DISCORD</h4>
                    <p className="text-sm text-gray-200 mb-4">Únete a nuestra comunidad</p>
                    <button className="bg-white text-indigo-600 px-6 py-2 rounded-md font-bold hover:bg-gray-100 transition">
                        UNIRSE
                    </button>
                </div>
            </div>

            {/* Twitter Feed */}
            <div className="bg-white rounded-lg shadow-md p-4">
                <h3 className="font-bold text-lg mb-4">Tweets by MTG_Landfall</h3>
                <div className="space-y-4">
                    <div className="text-sm text-gray-600 border-b pb-4">
                        <p className="mb-2">🎮 Nuevo torneo Commander este fin de semana</p>
                        <span className="text-xs text-gray-400">Hace 2 horas</span>
                    </div>
                    <div className="text-sm text-gray-600">
                        <p className="mb-2">📢 Anunciamos los ganadores del torneo CEDH</p>
                        <span className="text-xs text-gray-400">Hace 5 horas</span>
                    </div>
                </div>
            </div>

            {/* Tags Cloud */}
            <div className="bg-white rounded-lg shadow-md p-4">
                <h3 className="font-bold text-lg mb-4">ETIQUETAS</h3>
                <div className="flex flex-wrap gap-2">
                    {tags.map((tag) => (
                        <a
                            key={tag}
                            href={`/tag/${tag.toLowerCase().replace(/\s+/g, '-')}`}
                            className="px-3 py-1 bg-gray-200 hover:bg-green-500 hover:text-white rounded-md text-sm transition"
                        >
                            {tag}
                        </a>
                    ))}
                </div>
            </div>
        </aside>
    )
}
