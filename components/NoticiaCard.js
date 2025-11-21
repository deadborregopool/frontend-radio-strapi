// UBICACIÓN: radio-frontend/components/NoticiaCard.js
// ROL: Componente Cliente para tarjeta de noticia (versión pequeña para grid)

'use client';
import React from 'react';
import { getImageUrl } from '@/lib/api';
import Link from 'next/link';

export default function NoticiaCard({ noticia, size = 'small' }) {
    if (!noticia || !noticia.fecha_de_publicacion) {
        return null; 
    }
    
    const formattedDate = new Date(noticia.fecha_de_publicacion).toLocaleDateString('es-ES', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
    });

    const imageUrl = getImageUrl(noticia.imagen_principal);
    const linkPath = `/noticias/${noticia.id}`;
    
    // Obtener categoría (primera categoría disponible)
    const categoria = noticia.categorias?.data?.[0]?.attributes?.nombre || null;

    if (size === 'large') {
        // Card grande para página de noticias - 1 por fila
        return (
            <Link href={linkPath} className="block group">
                <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300">
                    <div className="flex flex-col md:flex-row">
                        {/* Imagen - Ocupa más espacio en horizontal */}
                        <div className="relative w-full md:w-1/2 h-64 md:h-auto min-h-[300px] overflow-hidden">
                            <img 
                                src={imageUrl} 
                                alt={noticia.titulo} 
                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                onError={(e) => { e.target.onerror = null; e.target.src = 'https://placehold.co/800x400/CCCCCC/333333?text=Sin+Imagen' }}
                            />
                            {/* Icono de link */}
                            <div className="absolute top-4 right-4 w-10 h-10 bg-white/90 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                                <svg className="w-5 h-5 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
                                </svg>
                            </div>
                        </div>

                        {/* Contenido */}
                        <div className="flex-1 p-6 md:p-8 flex flex-col justify-center">
                            {/* Categoría */}
                            {categoria && (
                                <span className="inline-block bg-lime-500 text-gray-900 text-sm font-bold px-4 py-2 mb-4 uppercase tracking-wide">
                                    {categoria}
                                </span>
                            )}

                            {/* Título */}
                            <h3 className="text-2xl md:text-3xl font-black text-gray-900 mb-4 group-hover:text-lime-500 transition-colors">
                                {noticia.titulo}
                            </h3>

                            {/* Descripción o snippet */}
                            {noticia.descripcion && (
                                <p className="text-gray-600 text-base mb-6 line-clamp-4">
                                    {noticia.descripcion}
                                </p>
                            )}

                            {/* Metadata */}
                            <div className="flex items-center gap-2 text-sm text-gray-500">
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                </svg>
                                <span className="uppercase font-semibold">{formattedDate}</span>
                            </div>
                        </div>
                    </div>
                </div>
            </Link>
        );
    }

    // Card pequeña para grid (versión original mejorada)
    return (
        <Link href={linkPath} className="block group">
            <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300">
                {/* Imagen */}
                <div className="relative h-48 overflow-hidden">
                    <img 
                        src={imageUrl} 
                        alt={noticia.titulo} 
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        onError={(e) => { e.target.onerror = null; e.target.src = 'https://placehold.co/600x400/CCCCCC/333333?text=Sin+Imagen' }}
                    />
                    {/* Icono de link */}
                    <div className="absolute top-3 right-3 w-8 h-8 bg-white/90 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                        <svg className="w-4 h-4 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
                        </svg>
                    </div>
                </div>

                {/* Contenido */}
                <div className="p-4">
                    {/* Categoría */}
                    {categoria && (
                        <span className="inline-block bg-lime-500 text-gray-900 text-xs font-bold px-2 py-1 mb-2 uppercase tracking-wide">
                            {categoria}
                        </span>
                    )}

                    {/* Título */}
                    <h3 className="text-lg font-bold text-gray-900 mb-2 line-clamp-2 group-hover:text-lime-500 transition-colors">
                        {noticia.titulo}
                    </h3>

                    {/* Metadata */}
                    <div className="flex items-center gap-1 text-xs text-gray-500">
                        <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                        </svg>
                        <span className="uppercase font-semibold">{new Date(noticia.fecha_de_publicacion).toLocaleDateString('es-ES', { month: 'long', day: 'numeric', year: 'numeric' }).toUpperCase()}</span>
                    </div>
                </div>
            </div>
        </Link>
    );
}
