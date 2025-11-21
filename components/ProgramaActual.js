'use client'
import { useState, useEffect } from 'react';
import { getImageUrl } from '@/lib/api';

// Debug helper removed — no UI debug output in production or development

// Función para normalizar el nombre del día (elimina tildes y convierte a minúsculas)
function normalizarDia(dia) {
    if (!dia) return '';
    return dia
        .toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, ''); // Elimina tildes
}

// Función para obtener el día de la semana en español
function obtenerDiaSemana() {
    const dias = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'];
    const hoy = new Date();
    return dias[hoy.getDay()];
}

// Función para convertir hora "HH:MM:SS.mmm" a minutos desde medianoche
function horaAMinutos(hora) {
    if (!hora) return 0;
    const partes = hora.split(':');
    if (partes.length >= 2) {
        const horas = parseInt(partes[0], 10) || 0;
        const minutos = parseInt(partes[1], 10) || 0;
        return horas * 60 + minutos;
    }
    return 0;
}

// Función para formatear hora
function formatearHora(hora) {
    if (!hora) return '--:--';
    if (typeof hora === 'string' && hora.includes(':')) {
        const partes = hora.split(':');
        if (partes.length >= 2) {
            return `${partes[0]}:${partes[1]}`;
        }
    }
    return hora;
}

export default function ProgramaActual({ programas = [] }) {
    const [programaActual, setProgramaActual] = useState(null);
    const [diaActual, setDiaActual] = useState('');

    useEffect(() => {
        if (!programas || !Array.isArray(programas) || programas.length === 0) {
            console.log('No hay programas disponibles');
            setProgramaActual(null);
            return;
        }

        const actualizarPrograma = () => {
            const dia = obtenerDiaSemana();
            setDiaActual(dia);
            
            const ahora = new Date();
            const horaActual = ahora.getHours();
            const minutoActual = ahora.getMinutes();
            const minutosActuales = horaActual * 60 + minutoActual;

            // Filtrar programas del día actual (normalizando ambos para comparar)
            const diaNormalizado = normalizarDia(dia);
            const programasDelDia = programas.filter(programa => {
                const diaPrograma = normalizarDia(programa.dia_semana);
                return diaPrograma === diaNormalizado;
            });

            // No debug console output

            // Buscar el programa que está sonando ahora
            let programaEnVivo = null;
            for (const programa of programasDelDia) {
                const horaInicio = horaAMinutos(programa.hora_inicio);
                const horaFin = horaAMinutos(programa.hora_fin);

                // Si el programa cruza medianoche (horaFin < horaInicio)
                if (horaFin < horaInicio) {
                    // El programa termina al día siguiente
                    if (minutosActuales >= horaInicio || minutosActuales < horaFin) {
                        console.log('Programa encontrado (cruza medianoche):', programa.nombre);
                        programaEnVivo = programa;
                        break;
                    }
                } else {
                    // Programa normal dentro del mismo día
                    if (minutosActuales >= horaInicio && minutosActuales < horaFin) {
                        console.log('Programa encontrado:', programa.nombre);
                        programaEnVivo = programa;
                        break;
                    }
                }
            }

            if (!programaEnVivo) {
                console.log('No se encontró programa en vivo');
            }

            setProgramaActual(programaEnVivo);
        };

        // Actualizar inmediatamente
        actualizarPrograma();

        // Actualizar cada minuto
        const intervalo = setInterval(actualizarPrograma, 60000);

        return () => clearInterval(intervalo);
    }, [programas]);

    // Mostrar información de debug temporalmente
    const programasDelDia = programas.filter(p => {
        const diaPrograma = normalizarDia(p.dia_semana);
        const diaActualNormalizado = normalizarDia(diaActual);
        return diaPrograma === diaActualNormalizado;
    });

    if (!programaActual) {
        return (
            <div className="text-center py-8">
                <p className="text-gray-600 text-lg mb-2">
                    No hay programación disponible en este momento
                </p>
                <p className="text-gray-500 text-sm mb-4">
                    Consulta nuestra <a href="/programacion" className="text-lime-600 font-semibold hover:underline">programación semanal</a> para ver todos los programas.
                </p>
                {/* No debug information displayed to users */}
            </div>
        );
    }

    return (
        <div className="flex flex-col md:flex-row items-center gap-6">
            {/* Imagen del programa */}
            {programaActual.imagen && (
                <div className="flex-shrink-0">
                    <img
                        src={getImageUrl(programaActual.imagen)}
                        alt={programaActual.nombre}
                        className="w-32 h-32 rounded-lg object-cover shadow-md"
                    />
                </div>
            )}
            
            {/* Información del programa */}
            <div className="flex-1 text-center md:text-left">
                <h3 className="text-2xl font-black text-gray-900 mb-2">
                    {programaActual.nombre}
                </h3>
                    <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 text-gray-600 mb-3">
                    <div className="flex items-center gap-2">
                        <svg className="w-5 h-5 text-lime-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        <span className="font-semibold">
                            {formatearHora(programaActual.hora_inicio)} - {formatearHora(programaActual.hora_fin)}
                        </span>
                    </div>
                    <div className="flex items-center gap-2">
                        <svg className="w-5 h-5 text-lime-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                        </svg>
                        <span className="font-semibold capitalize">{diaActual}</span>
                    </div>
                </div>
                {programaActual.descripcion && (
                    <p className="text-gray-600 text-sm">
                        {programaActual.descripcion}
                    </p>
                )}
                <div className="mt-4 inline-block bg-lime-600 text-white px-4 py-2 rounded-full text-sm font-bold uppercase tracking-wide">
                    🔴 EN VIVO AHORA
                </div>
            </div>
        </div>
    );
}

