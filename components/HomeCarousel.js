// UBICACIÓN: radio-frontend/components/HomeCarousel.js
 'use client';

import React, { useRef, useState } from 'react';
import Slider from 'react-slick';
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { getImageUrl } from '@/lib/api';

export default function HomeCarousel({ noticias }) {
    const settings = {
        dots: false, // Usaremos dots personalizados debajo (solo para noticias)
        infinite: true,
        speed: 700,
        slidesToShow: 1,
        slidesToScroll: 1,
        autoplay: true,
        autoplaySpeed: 6000,
        fade: true,
        arrows: false, // Flechas personalizadas fuera del slider
        adaptiveHeight: false,
        accessibility: true,
    };

    // Reservamos la primera diapositiva para contenido "Reservado"
    // y usamos las siguientes N (por ejemplo 4) para consumir desde la API
    const API_SLOTS = 4;
    const noticiasDestacadas = (noticias || []).slice(0, API_SLOTS);

    const sliderRef = useRef(null);
    const [activeIndex, setActiveIndex] = useState(0); // 0 = reservado

    const goTo = (index) => {
        // index es el índice absoluto de la diapositiva (0 = reservado, 1.. = noticias)
        if (sliderRef.current) sliderRef.current.slickGoTo(index);
    };

    const prev = () => {
        if (sliderRef.current) sliderRef.current.slickPrev();
    };

    const next = () => {
        if (sliderRef.current) sliderRef.current.slickNext();
    };

    return (
        // Eliminamos márgenes y bordes redondeados para que sea Full Width real
        <div className="w-full relative bg-black">
            <Slider ref={sliderRef} {...settings} beforeChange={(_, next) => setActiveIndex(next)}>
                {/* Primera diapositiva reservada para foto del equipo / slogan */}
                <div key="reserved" className="relative w-full h-[500px] md:h-[600px] outline-none bg-gradient-to-r from-lime-600 to-lime-700 flex items-center justify-center">
                    <div className="max-w-4xl text-center px-6">
                        <div className="w-32 h-32 bg-white/10 rounded-full mx-auto flex items-center justify-center mb-6 shadow-lg">
                            <svg className="w-12 h-12 text-white" fill="currentColor" viewBox="0 0 24 24"><path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/></svg>
                        </div>
                        <h2 className="text-3xl md:text-5xl font-black text-white mb-3">Espacio Reservado</h2>
                        <p className="text-white/90 max-w-2xl mx-auto">Aquí puede ir la foto del equipo, el logo secundario o un slogan destacado. Reemplaza este contenido desde el panel de administración o sube una imagen en el área indicada.</p>
                    </div>
                </div>
                {/* Diapositivas cargadas desde la API */}
                {noticiasDestacadas.map((noticia) => {
                    const imageUrl = getImageUrl(noticia.imagen_principal);
                    const firstCat = noticia.categorias?.data?.[0]?.attributes?.nombre || noticia.categorias?.[0]?.nombre || null;
                    return (
                        <div key={noticia.id} className="relative w-full h-[500px] md:h-[600px] outline-none">
                            {/* Imagen de Fondo */}
                            <img 
                                src={imageUrl} 
                                alt={noticia.titulo} 
                                className="w-full h-full object-cover opacity-80"
                            />
                            
                            {/* Gradiente Cinematográfico */}
                            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent"></div>
                            
                            {/* Contenido Centrado y Grande */}
                            <div className="absolute inset-0 flex flex-col justify-center items-center text-center px-4">
                                <div className="max-w-4xl group">
                                    {/* Miniatura + badge de categoría a la izquierda del título (responsive) */}
                                    <div className="mb-6 text-center">
                                        {firstCat && (
                                            <div className="mb-3 flex justify-center">
                                                <span className="inline-block text-xs md:text-sm font-extrabold uppercase tracking-wider text-white bg-lime-100/20 px-3 py-1 rounded-full shadow-sm border border-white/6">
                                                    {firstCat}
                                                </span>
                                            </div>
                                        )}

                                        <a href={`/noticias/${noticia.id}`}>
                                            <h2 className="text-3xl md:text-6xl font-black text-white leading-tight mb-2 drop-shadow-2xl transition-all duration-300 group-hover:text-lime-200 hover:tracking-wide">
                                                {noticia.titulo}
                                            </h2>
                                            <div className="h-1 bg-lime-300 w-0 group-hover:w-full transition-all duration-300 mx-auto max-w-xl" />
                                        </a>
                                    </div>

                                    {/* Botón Leer Noticia: overlay elegante y cambio de color al hover */}
                                    <a 
                                        href={`/noticias/${noticia.id}`} 
                                        className="relative inline-block text-white font-bold py-3 px-8 mt-6 uppercase tracking-widest overflow-hidden rounded-md border-2 border-white transition-all duration-300"
                                    >
                                        <span className="absolute inset-0 bg-white transform -translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
                                        <span className="relative z-10 block transition-colors duration-300 group-hover:text-black">Leer Noticia</span>
                                    </a>
                                </div>
                            </div>
                        </div>
                    );
                })}
            </Slider>

            {/* Flecha izquierda (visual fino: línea + chevron) */}
            <button
                aria-label="Anterior"
                onClick={prev}
                className="absolute left-2 md:left-4 top-1/2 -translate-y-1/2 z-30 p-2 md:p-3 flex items-center justify-center bg-transparent border-0 group"
            >
                <svg className="w-4 h-4 text-white/90 transition-transform duration-200 group-hover:-translate-x-1" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M15 19l-7-7 7-7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
            </button>

            {/* Flecha derecha (visual fino: línea + chevron) */}
            <button
                aria-label="Siguiente"
                onClick={next}
                className="absolute right-2 md:right-4 top-1/2 -translate-y-1/2 z-30 p-2 md:p-3 flex items-center justify-center bg-transparent border-0 group"
            >
                <svg className="w-4 h-4 text-white/90 transition-transform duration-200 group-hover:translate-x-1" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M9 5l7 7-7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
            </button>

            {/* Dots personalizados (incluyen el espacio reservado como primer botón) */}
            <div className="absolute left-1/2 -translate-x-1/2 bottom-6 z-30 flex gap-3">
                {[
                    { reserved: true },
                    ...noticiasDestacadas
                ].map((item, idx) => {
                    const isActive = activeIndex === idx;
                    const thumb = item && item.imagen_principal ? getImageUrl(item.imagen_principal) : null;
                    return (
                        <button
                            key={idx}
                            onClick={() => goTo(idx)}
                            aria-label={item.reserved ? 'Espacio Reservado' : `Ir a la noticia ${idx}`}
                            className={`flex items-center justify-center w-9 h-9 md:w-10 md:h-10 rounded-full transition-transform duration-200 ${isActive ? 'scale-110' : 'opacity-90 hover:scale-105'}`}
                            style={{
                                background: isActive ? 'linear-gradient(135deg,#84cc16,#4d7c0f)' : 'rgba(34,197,94,0.12)',
                                boxShadow: isActive ? '0 6px 18px rgba(34,197,94,0.28)' : '0 4px 12px rgba(0,0,0,0.22)'
                            }}
                        >
                            {item.reserved ? (
                                <svg className={`w-4 h-4 md:w-5 md:h-5 text-white ${isActive ? '' : 'opacity-95'}`} viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z" />
                                </svg>
                            ) : thumb ? (
                                <img src={thumb} alt={`thumb-${idx}`} className="w-7 h-7 md:w-8 md:h-8 rounded-full object-cover border-2 border-white/20" />
                            ) : (
                                <svg className={`w-4 h-4 md:w-5 md:h-5 text-white ${isActive ? '' : 'opacity-95'}`} viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M6 4v16l14-8-14-8z" />
                                </svg>
                            )}
                        </button>
                    );
                })}
            </div>
        </div>
    );
}