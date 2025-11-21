// UBICACIÓN: radio-frontend/app/radio-en-vivo/page.js
import { fetchStrapiData } from '@/lib/api';
import RadioPlayerWrapper from '@/components/RadioPlayerWrapper';
import ProgramaActual from '@/components/ProgramaActual';
import ProgramacionDelDia from '@/components/ProgramacionDelDia';

export default async function RadioEnVivoPage() {
    const programas = await fetchStrapiData('/programas');
    
    // Asegurarnos de que programas es un array
    const programasArray = Array.isArray(programas) ? programas : [];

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
                        Radio en Vivo
                    </h1>
                    <p className="text-gray-600 mt-2">
                        Escucha LATINFOLK RADIO en vivo las 24 horas
                    </p>
                </div>

                {/* Reproductor Principal */}
                <div className="bg-white rounded-xl shadow-2xl overflow-hidden border border-gray-200 mb-12">
                    <div className="bg-lime-500 px-8 py-6 rounded-t-xl">
                        <div className="max-w-7xl mx-auto flex items-center justify-between">
                            <div>
                                <h2 className="text-3xl font-black text-white uppercase tracking-tight">
                                    EN VIVO
                                </h2>
                                <p className="text-white/90 text-sm mt-1">LATINFOLK RADIO — Tu música, tu cultura</p>
                            </div>

                            <div className="flex items-center gap-3">
                                <span className="inline-flex items-center gap-2 bg-white/10 text-white px-3 py-1 rounded-full font-semibold">
                                    <span className="w-2 h-2 rounded-full bg-lime-200 animate-pulse block" />
                                    EN DIRECTO
                                </span>
                                <a href="/radio-en-vivo" className="hidden sm:inline-flex items-center gap-2 text-white/95 bg-white/6 hover:bg-white/12 px-3 py-1 rounded-md transition">
                                    Escuchar ahora
                                </a>
                            </div>
                        </div>
                    </div>

                    <div className="p-10">
                        <div className="flex flex-col items-center justify-center gap-8">
                            <div className="w-full max-w-lg">
                                <div className="bg-gradient-to-br from-gray-100 to-gray-200 rounded-2xl p-10 shadow-inner">
                                    <div className="flex flex-col items-center gap-6">
                                        <div className="w-28 h-28 bg-lime-400 rounded-full flex items-center justify-center shadow-lg">
                                            <svg className="w-12 h-12 text-white" fill="currentColor" viewBox="0 0 24 24">
                                                <path d="M3.9 18c-.5 0-.9.4-.9.9s.4.9.9.9c.5 0 .9-.4.9-.9s-.4-.9-.9-.9zM3 9c0-.5.4-.9.9-.9s.9.4.9.9v6c0 .5-.4.9-.9.9S3 15.5 3 9zm3-4c-.5 0-.9.4-.9.9s.4.9.9.9c.5 0 .9-.4.9-.9S6.5 5 6 5zM12 2c-5.5 0-10 4.5-10 10s4.5 10 10 10 10-4.5 10-10S17.5 2 12 2zm0 18c-4.4 0-8-3.6-8-8s3.6-8 8-8 8 3.6 8 8-3.6 8-8 8zm5-11h-2V7h2v2zm0 4h-2v-2h2v2zm-4-4h-2V7h2v2zm0 4h-2v-2h2v2z"/>
                                            </svg>
                                        </div>

                                        <div className="text-center">
                                            <h3 className="text-2xl font-black text-gray-900">LATINFOLK RADIO</h3>
                                            <p className="text-gray-600 text-sm mt-2">Transmitiendo en vivo</p>
                                        </div>

                                        <div className="w-full mt-6">
                                            <div className="flex items-center justify-center">
                                                <RadioPlayerWrapper />
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-4xl mt-4">
                                <div className="bg-gray-50 rounded-lg p-6 text-center border border-gray-200">
                                    <div className="text-3xl font-black text-lime-500 mb-2">24/7</div>
                                    <p className="text-sm text-gray-600">Transmisión Continua</p>
                                </div>
                                <div className="bg-gray-50 rounded-lg p-6 text-center border border-gray-200">
                                    <div className="text-3xl font-black text-lime-500 mb-2">HD</div>
                                    <p className="text-sm text-gray-600">Calidad de Audio</p>
                                </div>
                                <div className="bg-gray-50 rounded-lg p-6 text-center border border-gray-200">
                                    <div className="text-3xl font-black text-lime-500 mb-2">100%</div>
                                    <p className="text-sm text-gray-600">Música Latina</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Programa Actual */}
                <div className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-200 mb-6">
                    <div className="bg-gradient-to-r from-lime-600 to-lime-700 px-6 py-4">
                        <h2 className="text-2xl font-black text-white uppercase tracking-tighter">
                            Programa en Vivo
                        </h2>
                    </div>
                    <div className="p-6">
                        <ProgramaActual programas={programasArray} />
                    </div>
                </div>

                {/* Programación de Hoy */}
                <ProgramacionDelDia programas={programasArray} />
            </main>
        </div>
    );
}
