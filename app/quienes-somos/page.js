export const revalidate = 0;

export default function QuienesSomosPage() {
    return (
        <div className="min-h-screen bg-gray-50 font-sans pb-20">
            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="mb-8">
                    <a href="/" className="text-gray-500 hover:text-black mb-8 inline-flex items-center font-bold text-xs uppercase tracking-widest transition-colors group">
                        <span className="mr-2 group-hover:-translate-x-1 transition-transform">←</span> Volver a Inicio
                    </a>
                </div>

                <div className="mb-10 border-b-2 border-black pb-6">
                    <h1 className="text-4xl font-black text-gray-900 uppercase tracking-tighter">
                        Quiénes Somos
                    </h1>
                    <p className="text-gray-600 mt-3 max-w-3xl">
                        LATINFOLK RADIO es una emisora dedicada a difundir la música y la cultura latinoamericana. Creemos en
                        el poder de la música para conectar comunidades, preservar tradiciones y apoyar artistas locales.
                    </p>
                </div>

                {/* Misión / Visión */}
                <section className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
                    <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-200">
                        <h2 className="text-2xl font-black text-gray-900 mb-3">Nuestra Misión</h2>
                        <p className="text-gray-600">Promover la música latinoamericana de calidad, dar plataforma a artistas emergentes y mantener viva la tradición cultural a través de programación responsable y cercana a la comunidad.</p>
                    </div>

                    <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-200">
                        <h2 className="text-2xl font-black text-gray-900 mb-3">Nuestra Visión</h2>
                        <p className="text-gray-600">Ser la radio de referencia para la música latinoamericana y un punto de encuentro para oyentes y creadores, apoyando iniciativas culturales y colaboraciones locales.</p>
                    </div>
                </section>

                {/* Historia */}
                <section className="mb-12">
                    <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-200">
                        <h2 className="text-2xl font-black text-gray-900 mb-3">Nuestra Historia</h2>
                        <p className="text-gray-600">Desde nuestros inicios, hemos trabajado con músicos, promotores y organizaciones culturales para construir una programación que respete la diversidad musical latinoamericana. A lo largo de los años hemos realizado transmisiones especiales, entrevistas y programas temáticos que destacan tanto lo clásico como lo contemporáneo.</p>
                    </div>
                </section>

                {/* Equipo */}
                <section className="mb-12">
                    <div className="mb-6">
                        <h2 className="text-2xl font-black text-gray-900">Nuestro Equipo</h2>
                        <p className="text-gray-600 mt-2">Un equipo pequeño, apasionado y con experiencia en radio, producción y gestión cultural.</p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        <div className="bg-white rounded-lg p-6 border border-gray-200 text-center">
                            <div className="w-24 h-24 mx-auto bg-lime-400 rounded-full flex items-center justify-center mb-4 text-white font-black">AL</div>
                            <div className="text-lg font-bold text-gray-900">Alejandro López</div>
                            <div className="text-sm text-gray-600">Director</div>
                        </div>

                        <div className="bg-white rounded-lg p-6 border border-gray-200 text-center">
                            <div className="w-24 h-24 mx-auto bg-lime-400 rounded-full flex items-center justify-center mb-4 text-white font-black">MC</div>
                            <div className="text-lg font-bold text-gray-900">María Cruz</div>
                            <div className="text-sm text-gray-600">Producción</div>
                        </div>

                        <div className="bg-white rounded-lg p-6 border border-gray-200 text-center">
                            <div className="w-24 h-24 mx-auto bg-lime-400 rounded-full flex items-center justify-center mb-4 text-white font-black">JS</div>
                            <div className="text-lg font-bold text-gray-900">Juan Silva</div>
                            <div className="text-sm text-gray-600">Programación</div>
                        </div>
                    </div>
                </section>

                {/* Contacto */}
                <section className="bg-white rounded-xl shadow-lg p-6 border border-gray-200">
                    <h2 className="text-2xl font-black text-gray-900 mb-3">Contacto</h2>
                    <p className="text-gray-600 mb-4">¿Quieres colaborar con nosotros o tienes alguna consulta? Escríbenos:</p>
                    <ul className="text-gray-600">
                        <li><strong>Email:</strong> <a href="mailto:info@latinfolk.radio" className="text-lime-600 hover:underline">info@latinfolk.radio</a></li>
                        <li className="mt-2"><strong>Dirección:</strong> Calle Falsa 123, Ciudad</li>
                        <li className="mt-2"><strong>Teléfono:</strong> +1 234 567 890</li>
                    </ul>
                </section>

            </main>
        </div>
    );
}
