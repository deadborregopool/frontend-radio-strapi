// UBICACIÓN: radio-frontend/components/Header.js
// ROL: Header principal con reproductor de radio en vivo

'use client'
import RadioPlayer from './RadioPlayer';

export default function Header() {

    return (
        <header className="sticky top-0 z-50 shadow-lg">
            {/* Barra Superior - Enlaces y Redes Sociales */}
            <div className="bg-gray-900 text-gray-300 py-2 px-4">
                <div className="max-w-7xl mx-auto flex flex-wrap justify-between items-center text-xs gap-2">
                    {/* Lado Izquierdo - Frase o slogan */}
                    <div className="flex items-center gap-2">
                        <svg className="w-4 h-4 text-lime-400" fill="currentColor" viewBox="0 0 20 20">
                            <path d="M18 3a1 1 0 00-1.196-.98l-10 2A1 1 0 006 5v9.114A4.369 4.369 0 005 14c-1.657 0-3 .895-3 2s1.343 2 3 2 3-.895 3-2V7.82l8-1.6v5.894A4.37 4.37 0 0015 12c-1.657 0-3 .895-3 2s1.343 2 3 2 3-.895 3-2V3z" />
                        </svg>
                        <span className="text-gray-300">LATINFOLK RADIO - Tu música, tu cultura</span>
                    </div>

                    {/* Lado Derecho - Enlaces y Redes */}
                    <div className="flex items-center gap-3 sm:gap-4 flex-wrap">
                        <a href="/quienes-somos" className="hover:text-lime-400 transition-colors whitespace-nowrap">QUIENES SOMOS</a>
                        <a href="#descargas" className="hover:text-lime-400 transition-colors whitespace-nowrap">DESCARGAS APP</a>
                            <a href="/contacto" className="hover:text-lime-400 transition-colors whitespace-nowrap">CONTACTO</a>
                        
                        <div className="flex items-center gap-2 ml-2">
                            <a href="#" className="text-lime-400 hover:text-lime-300 transition-colors" aria-label="YouTube">
                                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                                </svg>
                            </a>
                            <a href="#" className="text-lime-400 hover:text-lime-300 transition-colors" aria-label="Twitter/X">
                                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                                </svg>
                            </a>
                            <a href="#" className="text-lime-400 hover:text-lime-300 transition-colors" aria-label="TikTok">
                                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/>
                                </svg>
                            </a>
                            <a href="#" className="text-lime-400 hover:text-lime-300 transition-colors" aria-label="Instagram">
                                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                                </svg>
                            </a>
                            <a href="#" className="text-lime-400 hover:text-lime-300 transition-colors" aria-label="Facebook">
                                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                                </svg>
                            </a>
                        </div>
                    </div>
                </div>
            </div>

            {/* Barra Principal - Logo, Menú y Reproductor */}
            <div className="bg-white border-b-2 border-gray-200">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex items-center justify-between py-4 gap-4">
                        {/* Logo - Espacio reservado para logo del cliente */}
                        <div className="flex items-center flex-shrink-0">
                            <a href="/" className="flex items-center gap-3">
                                {/* Espacio para logo - El cliente lo reemplazará */}
                                <div className="w-12 h-12 sm:w-16 sm:h-16 bg-lime-400 rounded-full flex items-center justify-center flex-shrink-0">
                                    <svg className="w-6 h-6 sm:w-8 sm:h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
                                        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 14.5v-9l6 4.5-6 4.5z"/>
                                    </svg>
                                </div>
                                {/* Texto del logo */}
                                <div className="flex flex-col">
                                    <span className="text-xl sm:text-2xl lg:text-3xl font-black text-gray-900 tracking-tight leading-tight">
                                        LATINFOLK
                                    </span>
                                    <span className="text-xs sm:text-sm font-semibold text-gray-600 -mt-0.5">
                                        radio
                                    </span>
                                </div>
                            </a>
                        </div>

                        {/* Menú de Navegación - Desktop */}
                        <nav className="hidden lg:flex items-center gap-4 xl:gap-6 text-gray-800 flex-1 justify-center">
                            <a href="/" className="font-semibold hover:text-lime-500 transition-colors uppercase text-xs xl:text-sm tracking-wide whitespace-nowrap">
                                INICIO
                            </a>
                            <a href="/programacion" className="font-semibold hover:text-lime-500 transition-colors uppercase text-xs xl:text-sm tracking-wide whitespace-nowrap">
                                PROGRAMAS
                            </a>
                            <a href="/radio-en-vivo" className="font-semibold text-lime-500 hover:text-lime-600 transition-colors uppercase text-xs xl:text-sm tracking-wide whitespace-nowrap">
                                ((RADIO EN VIVO))
                            </a>
                            <a href="/calendario" className="font-semibold hover:text-lime-500 transition-colors uppercase text-xs xl:text-sm tracking-wide whitespace-nowrap">
                                CALENDARIO DE EVENTOS
                            </a>
                            <a href="/contacto" className="font-semibold hover:text-lime-500 transition-colors uppercase text-xs xl:text-sm tracking-wide whitespace-nowrap">
                                CONTACTO
                            </a>
                            <a href="/noticias" className="font-semibold hover:text-lime-500 transition-colors uppercase text-xs xl:text-sm tracking-wide whitespace-nowrap">
                                NOTICIAS
                            </a>
                        </nav>

                        {/* Reproductor - Desktop */}
                        <div className="hidden lg:flex items-center gap-4 flex-shrink-0">
                            <RadioPlayer />
                        </div>

                        {/* Reproductor Móvil */}
                        <div className="lg:hidden flex items-center gap-2 flex-shrink-0">
                            <RadioPlayer />
                        </div>
                    </div>

                </div>
            </div>
        </header>
    );
}
