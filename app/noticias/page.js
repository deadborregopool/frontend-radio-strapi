// UBICACIÓN: radio-frontend/app/noticias/page.js
import { fetchStrapiData } from '@/lib/api';
import NoticiaCard from '@/components/NoticiaCard';

export default async function NoticiasPage() {
    const noticias = await fetchStrapiData('/noticias');
    
    // Filtrar solo noticias publicadas con título
    const noticiasPublicadas = noticias.filter(noticia => noticia.publishedAt && noticia.titulo);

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
                        Últimas Noticias
                    </h1>
                    <p className="text-gray-600 mt-2">
                        Mantente informado con las últimas noticias de LATINFOLK RADIO
                    </p>
                </div>

                {noticiasPublicadas.length === 0 ? (
                    <div className="text-center py-20">
                        <p className="text-gray-500 text-lg">No hay noticias disponibles</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 gap-8">
                        {noticiasPublicadas.map((noticia) => (
                            <NoticiaCard key={noticia.id} noticia={noticia} size="large" />
                        ))}
                    </div>
                )}
            </main>
        </div>
    );
}

