// UBICACIÓN: radio-frontend/app/page.js
import NoticiaCard from '@/components/NoticiaCard';
import HomeCarousel from '@/components/HomeCarousel';
import EventoDestacado from '@/components/EventoDestacado';
import { fetchStrapiData } from '@/lib/api';

// Función auxiliar para obtener el evento más próximo
async function getProximoEvento() {
    const eventos = await fetchStrapiData('/eventos');
    const hoy = new Date();
    hoy.setHours(0,0,0,0);

    // Filtramos futuros y ordenamos
    const eventosFuturos = eventos
        .filter(e => {
             // Debe ser futuro Y tener noticia vinculada
             // CORRECCIÓN: Usamos encadenamiento opcional para evitar errores si 'noticias' es null
             const tieneNoticia = e.noticias && e.noticias.length > 0;
             const esFuturo = new Date(e.fecha_hora_inicio) >= hoy;
             return tieneNoticia && esFuturo;
        })
        .sort((a, b) => new Date(a.fecha_hora_inicio) - new Date(b.fecha_hora_inicio));
    
    // Devolvemos el primero
    const proximo = eventosFuturos[0];
    
    if (proximo) {
        // Hacemos fetch de la noticia vinculada para obtener su imagen completa
        const noticiasVinculadas = await fetchStrapiData(`/noticias?filters[id][$eq]=${proximo.noticias[0].id}`);
        if (noticiasVinculadas.length > 0) {
            return {
                ...proximo,
                noticiaVinculada: noticiasVinculadas[0] 
            };
        }
    }

    return null;
}

export default async function Home() {
  const noticias = await fetchStrapiData('/noticias');
  const proximoEvento = await getProximoEvento();

  // LOGICA DE SEPARACIÓN ROBUSTA:
  
  // 1. Noticias para el Carrusel: Aquellas que NO tienen eventos vinculados.
  const noticiasCarrusel = noticias.filter(n => {
      // Verificamos si 'eventos' existe y si 'data' existe y tiene longitud
      const tieneEventos = n.eventos && n.eventos.data && n.eventos.data.length > 0;
      // Si TIENE eventos, devuelve false (no la queremos en el carrusel).
      // Si NO tiene eventos, devuelve true (la queremos en el carrusel).
      return !tieneEventos;
  });
  
  // 2. Noticias para el Grid (Todas las publicadas con título)
  const noticiasGrid = noticias.filter(noticia => noticia.publishedAt && noticia.titulo);

  return (
    <div className="min-h-screen bg-gray-50 font-sans">
      
      {/* SECCIÓN HERO (FULL WIDTH) */}
      <section className="w-full">
        
        {/* 1. CARRUSEL (Solo noticias sin eventos) */}
        {noticiasCarrusel && noticiasCarrusel.length > 0 && (
            <HomeCarousel noticias={noticiasCarrusel} />
        )}

        {/* 2. BANNER DE EVENTO DESTACADO */}
        <EventoDestacado evento={proximoEvento} />

      </section>


      {/* SECCIÓN CONTENIDO (CENTRADO) */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        
        {/* Sección de Noticias Actuales */}
        <div className="mb-16">
          <div className="flex items-center justify-between mb-10 border-b-2 border-black pb-4">
              <h2 className="text-3xl font-black text-gray-900 uppercase tracking-tighter">
                  Últimas Noticias
              </h2>
              <a href="/noticias" className="text-sm font-bold text-gray-500 hover:text-black transition-colors uppercase tracking-widest">
                  Ver Todas las Noticias +
              </a>
          </div>

          {(!noticiasGrid || noticiasGrid.length === 0) ? (
            <div className="text-center py-20">
              <p className="text-gray-500">Cargando noticias...</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {noticiasGrid.slice(0, 6).map((noticia) => (
                  <NoticiaCard key={noticia.id} noticia={noticia} size="small" /> 
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}