// UBICACIÓN: radio-frontend/components/EventoDestacado.js
'use client';
import { getImageUrl } from '@/lib/api';

export default function EventoDestacado({ evento }) {
    if (!evento) return null;

    const fecha = new Date(evento.fecha_hora_inicio);
    const dia = fecha.getDate();
    const mes = fecha.toLocaleDateString('es-ES', { month: 'long' }).toUpperCase();
    const hora = fecha.toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' });

    // Intentamos obtener la imagen de la noticia vinculada usando helper global
    const imagenFondo = evento.noticiaVinculada?.imagen_principal
        ? getImageUrl(evento.noticiaVinculada.imagen_principal)
        : null;

    return (
        <div className="w-full relative overflow-hidden group">

            {/* IMAGEN DE FONDO (Si existe) */}
            {imagenFondo ? (
                <div className="absolute inset-0">
                    <img
                        src={imagenFondo}
                        alt={evento.nombre_evento}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    {/* Overlay oscuro para leer el texto */}
                    <div className="absolute inset-0 bg-black/60"></div>
                </div>
            ) : (
                <div className="absolute inset-0 bg-gradient-to-r from-slate-900 via-indigo-900 to-slate-900"></div>
            )}

            <div className="absolute inset-0 opacity-8 pointer-events-none"></div>

            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 relative z-10">
                <div className="flex flex-col items-center text-center">

                    {/* Small label */}
                    <div className="mb-3">
                        <span className="inline-block text-xs font-extrabold uppercase tracking-widest bg-black/70 text-white px-3 py-1 rounded">PRÓXIMO EVENTO</span>
                    </div>

                    {/* Small pill with date/time */}
                    <div className="mb-4">
                        <span className="inline-block bg-white/8 text-white px-3 py-1.5 rounded-full font-semibold uppercase tracking-wide text-sm shadow-sm">
                            {dia} {mes} &nbsp;•&nbsp; {hora}
                        </span>
                    </div>

                    {/* Top decorative line (thinner) */}
                    <div className="w-3/4 border-t-2 border-lime-400/90 mb-4"></div>

                    {/* Title (slightly smaller) */}
                    <h1 className="text-3xl md:text-5xl lg:text-6xl font-extrabold uppercase text-white leading-tight drop-shadow-2xl px-4">
                        {evento.nombre_evento}
                    </h1>

                    {/* Bottom decorative line (thinner) */}
                    <div className="w-3/4 border-t-2 border-lime-400/90 mt-4 mb-6"></div>

                    {/* Location / CTA */}
                    <div className="flex flex-col sm:flex-row items-center gap-4">
                        <div className="text-white/90 font-medium text-sm flex items-center gap-3">
                                <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 text-white/90 flex-shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.7" d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z" />
                                    <circle cx="12" cy="9" r="2.2" fill="currentColor" />
                                </svg>

                                <div className="bg-white/6 border border-white/10 px-3 py-1 rounded-md flex items-center gap-2">
                                    <span className="uppercase tracking-wide text-xs text-white/80">Ubicación:</span>
                                    <span className="font-semibold text-white text-sm">{evento.ubicacion}</span>
                                </div>
                            </div>
                            <a
                                href={evento.noticias?.[0]?.id ? `/noticias/${evento.noticias[0].id}` : '/calendario'}
                                className="inline-block bg-lime-500 hover:bg-lime-600 text-white font-extrabold py-2.5 px-6 rounded-full shadow-md transform hover:-translate-y-0.5 transition-all duration-200 text-sm"
                            >
                                Más Información
                            </a>
                    </div>
                </div>
            </div>
        </div>
    );
}