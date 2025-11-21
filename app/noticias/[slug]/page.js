// UBICACIÓN: radio-frontend/app/noticias/[slug]/page.js
import { fetchStrapiData, getImageUrl } from '@/lib/api'; 
import NoticiaDetail from '@/components/NoticiaDetail';

// --- Lógica de Obtención de Datos ---

async function getNoticia(slug) {
    // Para poblar correctamente las imágenes dentro de la zona dinámica
    // necesitamos indicar explícitamente el populate para el componente
    // 'bloques-noticia.bloque-imagen'. De lo contrario `populate=*` puede
    // no traer la relación `imagen` dentro de ese componente en algunos
    // despliegues de Strapi.

    const populateForBloqueImagen =
        'populate[imagen_principal]=*&populate[cuerpo_dinamico][on][bloques-noticia.bloque-imagen][populate]=imagen';

    const isNumeric = !isNaN(Number(slug)); 
        const basePath = isNumeric
            ? `/noticias?filters[id][$eq]=${slug}`
            : `/noticias?filters[slug][$eq]=${slug}`;

        // 1) Fetch primario (más ligero)
        const primary = await fetchStrapiData(basePath);
        if (!primary || primary.length === 0) return null;

        // Clonamos el objeto para no mutar accidentalmente referencias internas
        const noticia = JSON.parse(JSON.stringify(primary[0]));

        // 2) Si falta imagen principal, intentamos obtenerla con populate específico
        if (!noticia.imagen_principal) {
            try {
                const withMainImage = await fetchStrapiData(`${basePath}&populate[imagen_principal]=*`);
                if (withMainImage && withMainImage.length > 0 && withMainImage[0].imagen_principal) {
                    noticia.imagen_principal = withMainImage[0].imagen_principal;
                }
            } catch (e) {
                console.error('Error obteniendo imagen_principal:', e);
            }
        }

        // 3) Detectar bloques de imagen sin `imagen` y, si hay, pedirlos por separado
        const bloques = noticia.cuerpo_dinamico || [];
        const bloquesImagenSinImagen = bloques
            .filter(b => b && b.__component === 'bloques-noticia.bloque-imagen' && !b.imagen)
            .map(b => b.id)
            .filter(Boolean);

        if (bloquesImagenSinImagen.length > 0) {
            try {
                const populateForBloqueImagen = 'populate[cuerpo_dinamico][on][bloques-noticia.bloque-imagen][populate]=imagen';
                const supplemental = await fetchStrapiData(`${basePath}&${populateForBloqueImagen}`);

                if (supplemental && supplemental.length > 0 && Array.isArray(supplemental[0].cuerpo_dinamico)) {
                    // Construir mapa id -> imagen desde la respuesta suplementaria
                    const mapaImagenes = {};
                    for (const sb of supplemental[0].cuerpo_dinamico) {
                        if (sb && sb.__component === 'bloques-noticia.bloque-imagen' && sb.id && sb.imagen) {
                            mapaImagenes[sb.id] = sb.imagen;
                        }
                    }

                    // Fusionar en la noticia original los objetos imagen cuando falten
                    noticia.cuerpo_dinamico = bloques.map(b => {
                        if (b && b.__component === 'bloques-noticia.bloque-imagen' && !b.imagen && mapaImagenes[b.id]) {
                            return { ...b, imagen: mapaImagenes[b.id] };
                        }
                        return b;
                    });
                }

            } catch (e) {
                console.error('Error obteniendo imágenes de bloques (suplementario):', e);
            }
        }

        return noticia;
}

// Función para obtener eventos con imágenes
async function getSidebarEvents(currentNewsId) {
    const todosLosEventos = await fetchStrapiData('/eventos');
    const hoy = new Date();
    hoy.setHours(0, 0, 0, 0);

    let eventosFiltrados = todosLosEventos
        .filter(evento => {
            const tieneNoticia = evento.noticias && evento.noticias.length > 0;
            if (!tieneNoticia) return false;

            const idNoticiaVinculada = evento.noticias[0].id;
            if (idNoticiaVinculada === currentNewsId) return false;

            const fechaEvento = new Date(evento.fecha_hora_inicio);
            const fechaEventoAjustada = new Date(fechaEvento);
            fechaEventoAjustada.setHours(0,0,0,0);
            
            return fechaEvento >= hoy;
        })
        .sort((a, b) => new Date(a.fecha_hora_inicio) - new Date(b.fecha_hora_inicio))
        .slice(0, 3); // Reducimos a 3 para que no sea infinito hacia abajo, ya que las cartas son grandes

    // Helper local para extraer un objeto de imagen desde distintas formas
    const extractImageObject = (candidate) => {
        if (!candidate) return null;

        // Caso 1: ya es el objeto imagen plano
        if (candidate.url || candidate.formats) return candidate;

        // Caso 2: Strapi devuelve { data: { attributes: { url, ... } } }
        if (candidate.data && candidate.data.attributes) return candidate.data.attributes;

        // Caso 3: Strapi devuelve { attributes: { url, ... } }
        if (candidate.attributes) return candidate.attributes;

        return null;
    };

    const eventosConImagen = await Promise.all(eventosFiltrados.map(async (evento) => {
        const newsId = evento.noticias[0].id;
        try {
            // Solicitamos explícitamente la imagen principal para el sidebar
            // Usamos la forma sugerida: populate=imagen_principal (más compatible)
            const noticiaFull = await fetchStrapiData(`/noticias?filters[id][$eq]=${newsId}&populate=imagen_principal`);
            if (noticiaFull && noticiaFull.length > 0) {
                const rawImage = noticiaFull[0].imagen_principal || noticiaFull[0].data?.imagen_principal || noticiaFull[0].attributes?.imagen_principal || null;
                const imagenObj = extractImageObject(rawImage);
                if (imagenObj) {
                    return {
                        ...evento,
                        imagenReal: imagenObj
                    };
                }
            }
        } catch (e) {
            console.error("Error buscando imagen sidebar", e);
        }
        return evento;
    }));

    return eventosConImagen;
}

// --- Componente de Sidebar (Diseño Grande y Vistoso) ---
const SidebarEventos = ({ eventos }) => (
    <aside>
        <div className="mb-6 pb-2 border-b-2 border-black flex justify-between items-end">
             <h3 className="text-base font-black text-black uppercase tracking-widest">
                PRÓXIMOS EVENTOS
            </h3>
        </div>

        {eventos && eventos.length > 0 ? (
            <ul className="space-y-8">
                {eventos.map(evento => {
                    const fecha = new Date(evento.fecha_hora_inicio);
                    const dia = fecha.getDate();
                    const mes = fecha.toLocaleDateString('es-ES', { month: 'short' }).toUpperCase().replace('.', '');
                    
                    const noticiaVinculada = evento.noticias[0];
                    const newsId = noticiaVinculada.id;
                    const imagenUrl = evento.imagenReal ? getImageUrl(evento.imagenReal) : null;

                    return (
                        <li key={evento.id} className="group">
                            <a href={`/noticias/${newsId}`} className="block group-hover:-translate-y-1 transition-transform duration-300">
                                <div className="flex flex-col bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-md border border-gray-100">
                                    
                                    {/* IMAGEN GRANDE (Banner) */}
                                    <div className="w-full h-48 relative overflow-hidden">
                                        {imagenUrl ? (
                                            <>
                                                <img 
                                                    src={imagenUrl} 
                                                    alt={evento.nombre_evento}
                                                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                                />
                                                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-60"></div>
                                            </>
                                        ) : (
                                            <div className="w-full h-full bg-gray-900 flex items-center justify-center">
                                                <span className="text-gray-500 font-bold">Sin Imagen</span>
                                            </div>
                                        )}

                                        {/* FECHA FLOTANTE (Badge elegante) */}
                                        <div className="absolute top-3 left-3 bg-white/95 backdrop-blur rounded-lg px-3 py-2 shadow-lg flex flex-col items-center min-w-[60px]">
                                            <span className="text-xs font-bold text-gray-500 uppercase tracking-wider">{mes}</span>
                                            <span className="text-2xl font-black text-black leading-none">{dia}</span>
                                        </div>
                                    </div>
                                    
                                    {/* DATOS DEBAJO */}
                                    <div className="p-4">
                                        <h4 className="text-lg font-bold text-gray-900 leading-tight mb-2 group-hover:text-blue-600 transition-colors">
                                            {evento.nombre_evento}
                                        </h4>
                                        
                                        <div className="flex items-center text-xs font-bold text-gray-500 uppercase tracking-wide">
                                            <span className="bg-gray-100 text-gray-600 px-2 py-1 rounded mr-2">
                                                📍 {evento.ubicacion}
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            </a>
                        </li>
                    );
                })}
                
                <li className="pt-4">
                    <a href="/calendario" className="block w-full text-center bg-black text-white font-bold py-3 rounded-lg hover:bg-gray-800 transition-colors uppercase text-xs tracking-widest shadow-lg">
                        Ver Calendario Completo
                    </a>
                </li>
            </ul>
        ) : (
             <div className="py-12 text-center bg-gray-50 rounded-xl border-2 border-dashed border-gray-200">
                <p className="text-gray-400 font-medium mb-2">No hay eventos próximos</p>
            </div>
        )}
    </aside>
);

// --- Componente Principal ---

export default async function NoticiaPage({ params }) {
    const { slug } = await params;
    const noticia = await getNoticia(slug);

    if (!noticia) {
        return (
            <div className="min-h-screen bg-gray-50 font-sans py-20 text-center px-4">
                <h1 className="text-4xl text-red-600 font-bold">404</h1>
                <p className="text-xl text-gray-800 mt-2">Noticia no Encontrada</p>
                <a href="/" className="mt-6 inline-block px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition">← Volver a Noticias</a>
            </div>
        );
    }

    const eventosSidebar = await getSidebarEvents(noticia.id);
    
    const formattedDate = new Date(noticia.fecha_de_publicacion).toLocaleDateString('es-ES', {
        year: 'numeric', month: 'long', day: 'numeric',
    });
    
    const imageUrl = noticia.imagen_principal ? getImageUrl(noticia.imagen_principal) : 'https://placehold.co/1000x400/CCCCCC/333333?text=Imagen+Principal';

    return (
        <div className="min-h-screen bg-gray-50 font-sans pb-20">
            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <a href="/" className="text-gray-500 hover:text-black mb-8 inline-flex items-center font-bold text-xs uppercase tracking-widest transition-colors group">
                    <span className="mr-2 group-hover:-translate-x-1 transition-transform">←</span> Volver a Noticias
                </a>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
                    {/* COLUMNA DERECHA: CONTENIDO (8/12) */}
                    <article className="lg:col-span-8 lg:order-1 order-1 bg-white rounded-none shadow-sm border border-gray-100 overflow-hidden">
                        <div className="w-full h-64 sm:h-[450px] relative group">
                            <img src={imageUrl} alt={noticia.titulo} className="w-full h-full object-cover" />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent"></div>
                            <div className="absolute bottom-0 left-0 p-6 sm:p-10 w-full">
                                {noticia.categorias?.data?.length > 0 && (
                                    <div className="flex flex-wrap gap-2 mb-3">
                                        {noticia.categorias.data.map(categoria => (
                                            <span key={categoria.id} className="bg-red-600 text-white px-2 py-1 text-[10px] font-black uppercase tracking-widest shadow-sm">
                                                {categoria.attributes.nombre}
                                            </span>
                                        ))}
                                    </div>
                                )}
                                <h1 className="text-2xl sm:text-4xl font-black text-white leading-tight shadow-black drop-shadow-lg font-sans">
                                    {noticia.titulo}
                                </h1>
                            </div>
                        </div>

                        <div className="p-6 sm:p-10">
                            <div className="flex items-center text-gray-400 text-xs font-bold uppercase tracking-widest mb-8 border-b border-gray-100 pb-6">
                                <div className="flex items-center mr-6"><span className="text-red-500 mr-2">📅</span>{formattedDate}</div>
                                <div className="flex items-center"><span className="text-red-500 mr-2">✍️</span> Redacción Radio</div>
                            </div>
                            <div className="prose prose-lg max-w-none text-gray-800">
                                <NoticiaDetail noticia={noticia} />
                            </div>
                        </div>
                    </article>

                    {/* SIDEBAR (4/12) */}
                    <div className="lg:col-span-4 lg:order-2 order-2">
                        <div className="sticky top-24 pl-4 lg:border-l border-gray-100"> 
                            <SidebarEventos eventos={eventosSidebar} />
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
}