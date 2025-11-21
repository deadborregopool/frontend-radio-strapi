// UBICACIÓN: radio-frontend/components/NoticiaDetail.js
// ROL: Componente Cliente (usa 'use client') que renderiza la Zona Dinámica (Rich Text, Imagen, Video)
'use client';

import React from 'react';
import ReactMarkdown from 'react-markdown'; 
import { getImageUrl } from '@/lib/api'; // Importamos la función de la imagen

// NOTA: Asegúrate de haber instalado 'react-markdown' con npm install react-markdown

// Función auxiliar para transformar URL de YouTube a URL de Embed (iframe)
const getYouTubeEmbedUrl = (url) => {
    if (!url || typeof url !== 'string') return null;

    // Patrón para capturar el ID de YouTube
    const regExp = /(?:youtube\.com\/(?:[^\/]+\/.+\/|(?:v|e(?:mbed)?)\/|.*[?&]v=)|youtu\.be\/)([^"&?\/\s]{11})/;
    const match = url.match(regExp);

    if (match && match[1]) {
        // Devuelve la URL de embed de YouTube
        return `https://www.youtube.com/embed/${match[1]}?autoplay=0&rel=0`;
    }
    // Si no es un enlace de YouTube reconocido, lo dejamos como enlace normal
    return null; 
};

// Componente para renderizar la Zona Dinámica (cuerpo_dinamico)
export default function NoticiaDetail({ noticia }) {
    if (!noticia || !noticia.cuerpo_dinamico) {
        return <p className="text-center text-gray-500">Contenido no disponible.</p>;
    }
    
    // Obtenemos los componentes dinámicos
    const componentes = noticia.cuerpo_dinamico;

    return (
        // prose: clases de Tailwind Typography para estilizar el markdown
        <div className="prose max-w-none prose-blue">
            {componentes.map((block, index) => {
                const componentName = block.__component;

                switch (componentName) {
                    case 'bloques-noticia.bloque-texto':
                        // Renderiza el texto enriquecido (Markdown)
                        return (
                            <div key={index} className="my-4">
                                <ReactMarkdown>{block.contenido}</ReactMarkdown>
                            </div>
                        );

                    case 'bloques-noticia.bloque-imagen': {
                        // Renderiza la imagen del bloque.
                        // En algunos casos Strapi no está devolviendo el campo `imagen` dentro del bloque,
                        // por lo que usamos una imagen de respaldo (`imagen_principal`) si está disponible.
                        const imageSource = block.imagen || noticia.imagen_principal;

                        if (!imageSource) return null;

                        const imageUrl = getImageUrl(imageSource);
                        return (
                            <div key={index} className="my-6 rounded-lg overflow-hidden shadow-lg">
                                <img
                                    src={imageUrl}
                                    alt={block.caption || noticia.titulo}
                                    className="w-full h-auto object-cover"
                                />
                                {block.caption && (
                                    <p className="text-sm italic text-gray-500 mt-2 text-center">
                                        {block.caption}
                                    </p>
                                )}
                            </div>
                        );
                    }

                    case 'bloques-noticia.bloque-video':
                        // Renderiza el video (IFRAME)
                        const embedUrl = getYouTubeEmbedUrl(block.url_o_embed);
                        
                        return (
                            <div key={index} className="my-6">
                                <h4 className="text-lg font-bold text-gray-700 mb-2">🎥 Video Incrustado</h4>

                                {embedUrl ? (
                                    // Contenedor para hacer el iframe responsivo (aspect-ratio 16:9)
                                    <div className="relative w-full overflow-hidden rounded-lg shadow-xl" style={{ paddingTop: '56.25%' }}>
                                        <iframe
                                            className="absolute top-0 left-0 w-full h-full"
                                            src={embedUrl}
                                            frameBorder="0"
                                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                            allowFullScreen
                                            title="Video de YouTube Incrustado"
                                        ></iframe>
                                    </div>
                                ) : (
                                    // Si no es un enlace de YouTube válido, muestra la URL simple
                                    <div className="p-4 bg-yellow-100 rounded-lg border-l-4 border-yellow-500">
                                        <p className="text-sm text-yellow-800 font-medium">No se pudo incrustar el video. URL de origen:</p>
                                        <a 
                                            href={block.url_o_embed} 
                                            target="_blank" 
                                            rel="noopener noreferrer" 
                                            className="text-blue-600 font-medium hover:underline break-words text-sm"
                                        >
                                            {block.url_o_embed}
                                        </a>
                                    </div>
                                )}
                            </div>
                        );

                    default:
                        return <p key={index} className="text-red-500">Componente no reconocido: {componentName}</p>;
                }
            })}
        </div>
    );
}