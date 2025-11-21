'use client'
import { useState, useEffect } from 'react';
import { getImageUrl } from '@/lib/api';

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

// Función para obtener el programa actual
function obtenerProgramaActual(programas, diaActual) {
    const ahora = new Date();
    const horaActual = ahora.getHours();
    const minutoActual = ahora.getMinutes();
    const minutosActuales = horaActual * 60 + minutoActual;

    // Normalizar ambos días para comparar
    const diaActualNormalizado = normalizarDia(diaActual);
    const programasDelDia = programas.filter(programa => {
        const diaPrograma = normalizarDia(programa.dia_semana);
        return diaPrograma === diaActualNormalizado;
    });

    for (const programa of programasDelDia) {
        const horaInicio = horaAMinutos(programa.hora_inicio);
        const horaFin = horaAMinutos(programa.hora_fin);

        if (horaFin < horaInicio) {
            if (minutosActuales >= horaInicio || minutosActuales < horaFin) {
                return programa;
            }
        } else {
            if (minutosActuales >= horaInicio && minutosActuales < horaFin) {
                return programa;
            }
        }
    }

    return null;
}

export default function ProgramacionDelDia({ programas = [] }) {
    const [diaActual, setDiaActual] = useState('');
    const [programaActual, setProgramaActual] = useState(null);

    useEffect(() => {
        if (!programas || !Array.isArray(programas)) {
            return;
        }

        const actualizar = () => {
            const dia = obtenerDiaSemana();
            setDiaActual(dia);
            setProgramaActual(obtenerProgramaActual(programas, dia));
        };

        actualizar();
        const intervalo = setInterval(actualizar, 60000);
        return () => clearInterval(intervalo);
    }, [programas]);

    const programasDelDia = Array.isArray(programas) 
        ? programas.filter(p => {
            const diaPrograma = normalizarDia(p.dia_semana);
            const diaActualNormalizado = normalizarDia(diaActual);
            return diaPrograma === diaActualNormalizado;
        })
        : [];

    return (
        <div className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-200">
            <div className="bg-gradient-to-r from-lime-600 to-lime-700 px-6 py-4">
                <h2 className="text-2xl font-black text-white uppercase tracking-tighter">
                    Programación de {diaActual ? diaActual.charAt(0).toUpperCase() + diaActual.slice(1) : 'Hoy'}
                </h2>
            </div>
            <div className="p-6">
                {programasDelDia.length > 0 ? (
                    <div className="space-y-4">
                        {programasDelDia
                            .sort((a, b) => {
                                const horaA = horaAMinutos(a.hora_inicio);
                                const horaB = horaAMinutos(b.hora_inicio);
                                return horaA - horaB;
                            })
                            .map((programa, index) => {
                                const esActual = programaActual && programaActual.id === programa.id;
                                return (
                                    <div
                                        key={programa.id || index}
                                        className={`p-4 rounded-lg border-2 transition-colors ${
                                            esActual
                                                ? 'bg-lime-50 border-lime-600'
                                                : 'bg-gray-50 border-gray-200'
                                        }`}>
                                    
                                        <div className="flex items-center justify-between">
                                            <div className="flex-1">
                                                <div className="flex items-center gap-3 mb-2">
                                                    <h4 className="text-lg font-bold text-gray-900">
                                                        {programa.nombre}
                                                    </h4>
                                                        {esActual && (
                                                        <span className="bg-lime-600 text-white text-xs font-bold px-2 py-1 rounded-full uppercase">
                                                            EN VIVO
                                                        </span>
                                                    )}
                                                </div>
                                                <div className="flex items-center gap-4 text-sm text-gray-600">
                                                    <span className="font-semibold">
                                                        {formatearHora(programa.hora_inicio)} - {formatearHora(programa.hora_fin)}
                                                    </span>
                                                    {programa.descripcion && (
                                                        <span className="text-gray-500">
                                                            {programa.descripcion}
                                                        </span>
                                                    )}
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                );
                            })}
                    </div>
                ) : (
                    <p className="text-gray-600 text-center py-8">
                        No hay programación para {diaActual ? diaActual.charAt(0).toUpperCase() + diaActual.slice(1) : 'hoy'}.
                        Consulta nuestra <a href="/programacion" className="text-lime-600 font-semibold hover:underline">programación semanal</a>.
                    </p>
                )}
            </div>
        </div>
    );
}

