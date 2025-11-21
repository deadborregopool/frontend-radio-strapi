// UBICACIÓN: radio-frontend/app/programacion/page.js
import { fetchStrapiData, getImageUrl } from '@/lib/api';

// Función para capitalizar primera letra
const capitalizar = (str) => {
    if (!str) return '';
    return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
};

// Función para obtener la programación semanal
async function getProgramacionSemanal() {
    const programas = await fetchStrapiData('/programas');
    
    // Mapeo de días en minúsculas a días capitalizados
    const mapeoDias = {
        'lunes': 'Lunes',
        'martes': 'Martes',
        'miércoles': 'Miércoles',
        'miercoles': 'Miércoles',
        'jueves': 'Jueves',
        'viernes': 'Viernes',
        'sábado': 'Sábado',
        'sabado': 'Sábado',
        'domingo': 'Domingo'
    };
    
    // Organizar programas por día de la semana
    const diasSemana = ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado', 'Domingo'];
    
    const programacionPorDia = {};
    
    // Inicializar todos los días
    diasSemana.forEach(dia => {
        programacionPorDia[dia] = [];
    });
    
    // Agrupar programas por día
    programas.forEach(programa => {
        // dia_semana viene en minúsculas desde Strapi
        const diaMinuscula = programa.dia_semana?.toLowerCase() || '';
        const diaCapitalizado = mapeoDias[diaMinuscula] || capitalizar(diaMinuscula);
        
        if (diaCapitalizado && programacionPorDia[diaCapitalizado]) {
            programacionPorDia[diaCapitalizado].push(programa);
        }
    });
    
    // Ordenar programas por hora de inicio dentro de cada día
    diasSemana.forEach(dia => {
        programacionPorDia[dia].sort((a, b) => {
            const horaA = a.hora_inicio || '00:00:00.000';
            const horaB = b.hora_inicio || '00:00:00.000';
            // Comparar las horas directamente (formato "00:00:00.000")
            return horaA.localeCompare(horaB);
        });
    });
    
    return { programacionPorDia, diasSemana };
}

// Función para formatear hora (convierte "00:00:00.000" a "00:00")
const formatearHora = (hora) => {
    if (!hora) return '--:--';
    
    // Si viene en formato "00:00:00.000", extraer solo HH:MM
    if (typeof hora === 'string' && hora.includes(':')) {
        const partes = hora.split(':');
        if (partes.length >= 2) {
            return `${partes[0]}:${partes[1]}`;
        }
        return hora;
    }
    
    // Si es un objeto Date
    if (hora instanceof Date) {
        return hora.toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' });
    }
    
    return hora;
};

// Función para obtener el rango de horas
const obtenerRangoHoras = (horaInicio, horaFin) => {
    const inicio = formatearHora(horaInicio);
    const fin = formatearHora(horaFin);
    return `${inicio} - ${fin}`;
};

export default async function ProgramacionPage() {
    const { programacionPorDia, diasSemana } = await getProgramacionSemanal();

    return (
        <div className="min-h-screen bg-gray-50 font-sans pb-20">
            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <div className="mb-8">
                    <a href="/" className="text-gray-500 hover:text-black mb-8 inline-flex items-center font-bold text-xs uppercase tracking-widest transition-colors group">
                        <span className="mr-2 group-hover:-translate-x-1 transition-transform">←</span> Volver a Inicio
                    </a>
                </div>

                <div className="mb-10 border-b-2 border-black pb-4">
                    <h1 className="text-4xl font-black text-gray-900 uppercase tracking-tighter">
                        Programación Semanal
                    </h1>
                    <p className="text-gray-600 mt-2">
                        Resumen de nuestra programación completa de la semana
                    </p>
                </div>

                {/* Vista de Resumen - Grid de 7 días */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-7 gap-4 mb-12">
                    {diasSemana.map(dia => {
                        const programasDelDia = programacionPorDia[dia];
                        const cantidadProgramas = programasDelDia.length;
                        
                        return (
                            <div 
                                key={dia} 
                                className="bg-white rounded-lg shadow-md border border-gray-200 overflow-hidden hover:shadow-lg transition-shadow"
                            >
                                {/* Encabezado del día */}
                                <div className="bg-gradient-to-r from-lime-500 to-lime-600 px-4 py-3">
                                    <h2 className="text-lg font-black text-gray-900 uppercase tracking-tight text-center">
                                        {dia.substring(0, 3)}
                                    </h2>
                                    <p className="text-xs text-gray-800 font-semibold text-center mt-1">
                                        {cantidadProgramas} {cantidadProgramas === 1 ? 'programa' : 'programas'}
                                    </p>
                                </div>
                                
                                {/* Lista compacta de programas */}
                                <div className="p-3 space-y-2 min-h-[200px]">
                                    {programasDelDia.length === 0 ? (
                                        <div className="flex flex-col items-center justify-center h-full py-8">
                                            <svg className="w-8 h-8 text-gray-300 mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zM9 10l12-3" />
                                            </svg>
                                            <p className="text-xs text-gray-400 text-center">
                                                Sin programación
                                            </p>
                                        </div>
                                    ) : (
                                        programasDelDia.map((programa, index) => {
                                            const nombre = programa.nombre || 'Programa sin nombre';
                                            const horaInicio = programa.hora_inicio || null;
                                            const horaFin = programa.hora_fin || null;
                                            
                                            return (
                                                <div
                                                    key={programa.id || index}
                                                    className="border-l-4 border-lime-500 pl-2 py-1.5 hover:bg-lime-50 transition-colors rounded-r"
                                                >
                                                    <div className="flex items-start justify-between gap-1">
                                                        <div className="flex-1 min-w-0">
                                                            <p className="text-xs font-bold text-gray-900 truncate" title={nombre}>
                                                                {nombre}
                                                            </p>
                                                            {(horaInicio || horaFin) && (
                                                                <p className="text-xs text-lime-600 font-semibold mt-0.5">
                                                                    {obtenerRangoHoras(horaInicio, horaFin)}
                                                                </p>
                                                            )}
                                                        </div>
                                                    </div>
                                                </div>
                                            );
                                        })
                                    )}
                                </div>
                            </div>
                        );
                    })}
                </div>

                {/* Vista Detallada - Lista expandida por día */}
                <div className="space-y-6">
                    <div className="mb-6">
                        <h2 className="text-2xl font-black text-gray-900 uppercase tracking-tighter border-b-2 border-gray-300 pb-2">
                            Programación Detallada
                        </h2>
                    </div>
                    
                    {diasSemana.map(dia => {
                        const programasDelDia = programacionPorDia[dia];
                        
                        return (
                            <div key={dia} className="bg-white rounded-xl shadow-lg overflow-hidden border-2 border-gray-200 hover:border-lime-300 transition-colors">
                                {/* Encabezado del día */}
                                <div className="bg-gradient-to-r from-lime-500 to-lime-600 px-6 py-4">
                                    <h2 className="text-2xl font-black text-gray-900 uppercase tracking-tighter">
                                        {dia}
                                    </h2>
                                </div>
                                
                                {/* Contenido del día */}
                                {programasDelDia.length === 0 ? (
                                    <div className="p-12 text-center">
                                        <div className="text-gray-300 mb-3">
                                            <svg className="w-16 h-16 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zM9 10l12-3" />
                                            </svg>
                                        </div>
                                        <p className="text-gray-500 text-lg font-medium">
                                            No tenemos nada programado aún
                                        </p>
                                    </div>
                                ) : (
                                    <div className="divide-y divide-gray-100">
                                        {programasDelDia.map((programa, index) => {
                                            const nombre = programa.nombre || 'Programa sin nombre';
                                            const horaInicio = programa.hora_inicio || null;
                                            const horaFin = programa.hora_fin || null;
                                            const descripcion = programa.descripcion || null;
                                            const imagen = programa.imagen || null;
                                            
                                            return (
                                                <div
                                                    key={programa.id || index}
                                                    className="p-6 hover:bg-gray-50 transition-colors"
                                                >
                                                    <div className="flex flex-col md:flex-row md:items-center gap-4">
                                                        {/* Imagen del programa (opcional) */}
                                                        {imagen && (
                                                            <div className="flex-shrink-0">
                                                                <img
                                                                    src={getImageUrl(imagen)}
                                                                    alt={nombre}
                                                                    className="w-24 h-24 rounded-lg object-cover"
                                                                />
                                                            </div>
                                                        )}
                                                        
                                                        {/* Información del programa */}
                                                        <div className="flex-1">
                                                            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2 mb-2">
                                                                <h3 className="text-xl font-bold text-gray-900">
                                                                    {nombre}
                                                                </h3>
                                                                {(horaInicio || horaFin) && (
                                                                    <div className="flex items-center text-lime-600 font-bold">
                                                                        <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                                                                        </svg>
                                                                        <span>{obtenerRangoHoras(horaInicio, horaFin)}</span>
                                                                    </div>
                                                                )}
                                                            </div>
                                                            
                                                            {descripcion && (
                                                                <p className="text-gray-600 text-sm">
                                                                    {descripcion}
                                                                </p>
                                                            )}
                                                        </div>
                                                    </div>
                                                </div>
                                            );
                                        })}
                                    </div>
                                )}
                            </div>
                        );
                    })}
                </div>
            </main>
        </div>
    );
}
