'use client'
import { useState, useEffect, useMemo } from 'react'
import Link from 'next/link'
import { fetchStrapiDataClient } from '@/lib/api'

// Constantes
const NOMBRES_DIAS = ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb']
const NOMBRES_MESES = [
  'Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio',
  'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'
]

// Utilidades
const utcToLocal = (utcDate) => {
  const date = new Date(utcDate)
  return new Date(date.getTime() + date.getTimezoneOffset() * 60000)
}

const esMismoDia = (fecha1, fecha2) => {
  return (
    fecha1.getDate() === fecha2.getDate() &&
    fecha1.getMonth() === fecha2.getMonth() &&
    fecha1.getFullYear() === fecha2.getFullYear()
  )
}

const formatearFecha = (fechaISO) => {
  const fecha = utcToLocal(fechaISO)
  return fecha.toLocaleDateString('es-ES', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  })
}

export default function Calendario() {
  const [eventos, setEventos] = useState([])
  const [noticiasDetalladas, setNoticiasDetalladas] = useState({})
  const [fechaSeleccionada, setFechaSeleccionada] = useState(new Date())
  const [cargando, setCargando] = useState(true)

  // Cargar eventos y noticias
  useEffect(() => {
    const cargarDatos = async () => {
      try {
        // Traer eventos con las noticias ya pobladas (solo imagen_principal para mantener payload razonable)
        const eventosData = await fetchStrapiDataClient('/eventos?populate[noticias][populate]=imagen_principal&pagination[pageSize]=100')

        // Normalizar estructura: Strapi puede devolver items con { id, attributes }
        const eventosNormalizados = eventosData.map(item => item.attributes ? { id: item.id, ...item.attributes } : item)

        // Filtrar solo eventos que tengan noticias
        const eventosConNoticias = eventosNormalizados.filter(evento => (evento.noticias && evento.noticias.length > 0))

        // Construir mapa de noticias a partir de las noticias ya incluidas en los eventos
        const todasNoticias = eventosConNoticias.flatMap(evento => evento.noticias || [])

        const mapaNoticias = todasNoticias.reduce((acc, noticia) => {
          // Normalizar cada noticia (puede venir como { id, attributes } o { data: { id, attributes } })
          let normalized = noticia
          if (noticia.data?.attributes) normalized = { id: noticia.data.id || noticia.id, ...noticia.data.attributes }
          else if (noticia.attributes) normalized = { id: noticia.id, ...noticia.attributes }

          const nid = normalized.id || noticia.id
          if (nid) acc[nid] = normalized
          return acc
        }, {})

        setEventos(eventosConNoticias)
        setNoticiasDetalladas(mapaNoticias)
      } catch (error) {
        console.error('Error al obtener datos:', error)
      } finally {
        setCargando(false)
      }
    }

    cargarDatos()
  }, [])

  // Calcular días del mes
  const diasDelMes = useMemo(() => {
    const año = fechaSeleccionada.getFullYear()
    const mes = fechaSeleccionada.getMonth()
    const ultimoDia = new Date(año, mes + 1, 0).getDate()
    const hoy = new Date()

    return Array.from({ length: ultimoDia }, (_, i) => {
      const dia = i + 1
      return {
        dia,
        esHoy: dia === hoy.getDate() && 
               mes === hoy.getMonth() && 
               año === hoy.getFullYear()
      }
    })
  }, [fechaSeleccionada])

  // Calcular primer día de la semana
  const primerDiaSemana = useMemo(() => {
    const año = fechaSeleccionada.getFullYear()
    const mes = fechaSeleccionada.getMonth()
    return new Date(año, mes, 1).getDay()
  }, [fechaSeleccionada])

  // Filtrar eventos del día seleccionado
  const eventosFiltrados = useMemo(() => {
    return eventos.filter(evento => {
      const fechaEvento = utcToLocal(evento.fecha_hora_inicio)
      return esMismoDia(fechaEvento, fechaSeleccionada)
    })
  }, [eventos, fechaSeleccionada])

  // Obtener eventos de un día específico
  const obtenerEventosDelDia = (dia) => {
    return eventos.filter(evento => {
      const fechaEvento = utcToLocal(evento.fecha_hora_inicio)
      const fechaComparar = new Date(
        fechaSeleccionada.getFullYear(),
        fechaSeleccionada.getMonth(),
        dia
      )
      return esMismoDia(fechaEvento, fechaComparar)
    })
  }

  // Handlers
  const cambiarMes = (incremento) => {
    setFechaSeleccionada(prev => {
      const nuevaFecha = new Date(prev)
      nuevaFecha.setMonth(prev.getMonth() + incremento)
      return nuevaFecha
    })
  }

  const seleccionarDia = (dia) => {
    setFechaSeleccionada(new Date(
      fechaSeleccionada.getFullYear(),
      fechaSeleccionada.getMonth(),
      dia
    ))
  }

  // Render helpers
  const renderCeldaCalendario = (diaObj, index) => {
    if (diaObj === null) {
      return (
        <div key={index} className="min-h-[100px] p-2 bg-gray-50" />
      )
    }

    const eventosDelDia = obtenerEventosDelDia(diaObj.dia)
    const tieneEventos = eventosDelDia.length > 0
    const estaSeleccionado = fechaSeleccionada.getDate() === diaObj.dia

    return (
      <div
        key={index}
        className={`
          min-h-[100px] p-2 bg-white cursor-pointer transition-all duration-200
          ${diaObj.esHoy ? 'bg-lime-50 border-l-4 border-lime-400' : ''}
          ${estaSeleccionado ? 'bg-lime-100 border-2 border-lime-500 shadow-md' : 'hover:bg-gray-50 border border-transparent'}
        `}
        onClick={() => seleccionarDia(diaObj.dia)}
      >
        <div className="flex justify-between items-start">
          <span className={`
            text-sm font-semibold
            ${diaObj.esHoy ? 'text-lime-600 font-bold' : 'text-gray-700'}
            ${estaSeleccionado ? 'text-lime-700 font-bold' : ''}
          `}>
            {diaObj.dia}
          </span>
          {tieneEventos && (
            <div className="w-2.5 h-2.5 bg-lime-500 rounded-full animate-pulse" />
          )}
        </div>
        
        <div className="mt-1 space-y-1">
          {eventosDelDia.slice(0, 2).map((evento, idx) => (
            <div
              key={idx}
              className="text-xs p-1.5 bg-lime-100 text-lime-800 rounded-md truncate font-medium hover:bg-lime-200 transition-colors"
              title={evento.nombre_evento}
            >
              {evento.nombre_evento}
            </div>
          ))}
          {eventosDelDia.length > 2 && (
            <div className="text-xs text-gray-500 text-center">
              +{eventosDelDia.length - 2} más
            </div>
          )}
        </div>
      </div>
    )
  }

  const renderNoticia = (noticia) => {
    const noticiaDetallada = noticiasDetalladas[noticia.id]
    const linkPath = `/noticias/${noticia.id}`

    return (
      <div key={noticia.id} className="bg-lime-50 border-l-4 border-lime-500 rounded-lg p-5 hover:shadow-md transition-shadow">
        <div className="flex flex-col sm:flex-row justify-between items-start gap-3 mb-3">
          <Link href={linkPath} className="hover:underline flex-1">
            <h6 className="font-black text-gray-900 text-lg hover:text-lime-600 transition-colors">
              {noticiaDetallada?.titulo || noticia.titulo || 'Título no disponible'}
            </h6>
          </Link>
          {noticiaDetallada?.fecha_de_publicacion && (
            <span className="text-xs bg-lime-100 text-lime-800 px-3 py-1.5 rounded-full font-bold uppercase tracking-wide whitespace-nowrap">
              {utcToLocal(noticiaDetallada.fecha_de_publicacion).toLocaleDateString('es-ES')}
            </span>
          )}
        </div>
        
        {noticiaDetallada && (
          <div className="text-sm text-gray-700 space-y-2">
            {noticiaDetallada.descripcion && (
              <p className="line-clamp-2">{noticiaDetallada.descripcion}</p>
            )}
            <div className="flex items-center mt-3">
              <Link
                href={linkPath}
                className="text-sm bg-lime-500 text-gray-900 px-4 py-2 rounded-lg hover:bg-lime-600 transition-colors font-bold uppercase tracking-wide"
              >
                Ver noticia completa →
              </Link>
            </div>
          </div>
        )}
      </div>
    )
  }

  if (cargando) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-lg text-gray-600">Cargando eventos con noticias...</div>
      </div>
    )
  }

  const celdasVacias = Array(primerDiaSemana).fill(null)
  const todasLasCeldas = [...celdasVacias, ...diasDelMes]

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-10">
          <h1 className="text-4xl md:text-5xl font-black text-gray-900 mb-3 uppercase tracking-tight">
            Calendario de Eventos
          </h1>
          <p className="text-gray-600 text-lg">
            Solo se muestran eventos que tienen noticias relacionadas
          </p>
        </div>
        
        {/* Calendario */}
        <div className="bg-white rounded-xl shadow-lg overflow-hidden mb-8">
          {/* Encabezado */}
          <div className="flex justify-between items-center px-6 py-4 bg-gradient-to-r from-lime-500 to-lime-600 text-gray-900">
            <button
              className="p-2 rounded-lg hover:bg-lime-400/30 transition-colors"
              onClick={() => cambiarMes(-1)}
              aria-label="Mes anterior"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            
            <h2 className="text-xl md:text-2xl font-black uppercase tracking-tight">
              {NOMBRES_MESES[fechaSeleccionada.getMonth()]} {fechaSeleccionada.getFullYear()}
            </h2>
            
            <button
              className="p-2 rounded-lg hover:bg-lime-400/30 transition-colors"
              onClick={() => cambiarMes(1)}
              aria-label="Mes siguiente"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>

          {/* Días de la semana */}
          <div className="grid grid-cols-7 bg-gray-50 border-b-2 border-lime-200">
            {NOMBRES_DIAS.map((dia, index) => (
              <div key={index} className="py-3 text-center font-bold text-gray-800 text-sm uppercase tracking-wide">
                {dia}
              </div>
            ))}
          </div>

          {/* Días del mes */}
          <div className="grid grid-cols-7 gap-px bg-gray-200">
            {todasLasCeldas.map((diaObj, index) => renderCeldaCalendario(diaObj, index))}
          </div>
        </div>

        {/* Detalles de eventos */}
        <div className="bg-white rounded-xl shadow-lg p-6 md:p-8">
          <div className="flex items-center gap-3 mb-6 pb-4 border-b-2 border-lime-500">
            <svg className="w-6 h-6 text-lime-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            <h3 className="text-xl md:text-2xl font-black text-gray-900 uppercase tracking-tight">
              Eventos para el {fechaSeleccionada.toLocaleDateString('es-ES', {
                day: 'numeric',
                month: 'long',
                year: 'numeric'
              })}
            </h3>
          </div>
          
          {eventosFiltrados.length === 0 ? (
            <div className="text-center py-8">
              <div className="text-gray-400 mb-2">
                <svg className="w-16 h-16 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              </div>
              <p className="text-gray-500 italic">
                No hay eventos con noticias relacionadas para este día.
              </p>
            </div>
          ) : (
            <div className="space-y-6">
              {eventosFiltrados.map(evento => (
                <div
                  key={evento.id}
                  className="border-2 border-gray-200 rounded-xl p-6 md:p-8 hover:shadow-lg hover:border-lime-300 transition-all bg-gradient-to-br from-white to-gray-50"
                >
                  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 mb-4 pb-4 border-b border-gray-200">
                    <h4 className="text-xl md:text-2xl font-black text-gray-900 uppercase tracking-tight">{evento.nombre_evento}</h4>
                    <span className="text-sm bg-lime-100 text-lime-800 px-4 py-2 rounded-full font-bold uppercase tracking-wide whitespace-nowrap">
                      🕒 {utcToLocal(evento.fecha_hora_inicio).toLocaleTimeString('es-ES', {
                        hour: '2-digit',
                        minute: '2-digit'
                      })}
                    </span>
                  </div>
                  
                  <div className="grid md:grid-cols-2 gap-4 mb-4">
                    <div className="flex items-center text-gray-600">
                      <svg className="w-5 h-5 mr-3 text-gray-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                      <span className="font-medium">Ubicación:</span>
                      <span className="ml-2">{evento.ubicacion}</span>
                    </div>
                    
                    <div className="flex items-center text-gray-600">
                      <svg className="w-5 h-5 mr-3 text-gray-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                      <span className="font-medium">Fecha:</span>
                      <span className="ml-2">{formatearFecha(evento.fecha_hora_inicio)}</span>
                    </div>
                  </div>

                  {/* Noticias relacionadas */}
                  <div className="mt-6 pt-6 border-t-2 border-lime-200">
                    <h5 className="text-lg font-black text-gray-900 mb-4 flex items-center uppercase tracking-wide">
                      <svg className="w-6 h-6 mr-2 text-lime-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9m0 0v3m0-3a2 2 0 012-2h2a2 2 0 012 2m-6 5v6m4-3l-4 4-4-4" />
                      </svg>
                      Noticias Relacionadas
                    </h5>
                    
                    <div className="space-y-3">
                      {evento.noticias.map(renderNoticia)}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Información del total */}
        <div className="mt-6 text-center text-sm text-gray-500">
          Mostrando {eventos.length} eventos con noticias relacionadas
        </div>
      </div>
    </div>
  )
}
