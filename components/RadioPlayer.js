'use client'
import { useState, useRef, useEffect } from 'react';

export default function RadioPlayer() {
    const [isPlaying, setIsPlaying] = useState(false);
    const [volume, setVolume] = useState(1);
    const [showVolume, setShowVolume] = useState(false);
    const audioRef = useRef(null);

    // URL del stream de radio
    const radioStreamUrl = process.env.NEXT_PUBLIC_RADIO_STREAM_URL || 'http://ice.somafm.com/groovesalad';

    useEffect(() => {
        if (audioRef.current) {
            audioRef.current.volume = volume;
        }
    }, [volume]);

    const togglePlay = () => {
        if (audioRef.current) {
            if (isPlaying) {
                audioRef.current.pause();
            } else {
                audioRef.current.play().catch(err => {
                    console.error('Error al reproducir:', err);
                });
            }
            setIsPlaying(!isPlaying);
        }
    };

    const handleVolumeChange = (e) => {
        const newVolume = parseFloat(e.target.value);
        setVolume(newVolume);
        if (audioRef.current) {
            audioRef.current.volume = newVolume;
        }
    };

    const toggleMute = () => {
        if (audioRef.current) {
            if (volume > 0) {
                setVolume(0);
                audioRef.current.volume = 0;
            } else {
                setVolume(1);
                audioRef.current.volume = 1;
            }
        }
    };

    return (
        <>
            {/* Accessibility live region for screen readers */}
            <div className="sr-only" aria-live="polite">
                {isPlaying ? 'Transmisión en vivo' : 'Radio en pausa'}
            </div>
            <audio
                ref={audioRef}
                src={radioStreamUrl}
                preload="none"
                onEnded={() => setIsPlaying(false)}
                onError={(e) => {
                    console.error('Error en el audio:', e);
                    setIsPlaying(false);
                }}
            />
            
            {/* Botón Play Grande (desktop) - keeps same behavior but with small live indicator */}
            <button
                onClick={togglePlay}
                className="hidden lg:flex items-center gap-3 bg-gradient-to-r from-lime-400 to-lime-500 text-gray-900 px-5 py-2 rounded-lg font-bold hover:from-lime-500 hover:to-lime-600 transition-all shadow-lg hover:shadow-xl"
                aria-label={isPlaying ? 'Pausar radio' : 'Reproducir radio'}
            >
                <div className="flex items-center gap-2">
                    <span className={`w-3 h-3 rounded-full ${isPlaying ? 'bg-red-500 animate-pulse' : 'bg-lime-600'}`} aria-hidden="true" />
                    {isPlaying ? (
                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M6 4h4v16H6V4zm8 0h4v16h-4V4z" />
                        </svg>
                    ) : (
                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M8 5v14l11-7z" />
                        </svg>
                    )}
                    <span className="uppercase tracking-wide">{isPlaying ? 'PAUSA' : 'PLAY'}</span>
                </div>
                {/* small decorative waveform for desktop */}
                <svg className="ml-3 w-24 h-4" viewBox="0 0 100 10" preserveAspectRatio="none" aria-hidden="true">
                    <polyline points="0,5 10,3 20,7 30,4 40,6 50,2 60,8 70,3 80,6 90,4 100,5" fill="none" stroke="#fff" strokeWidth="0.8" strokeOpacity="0.9" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
            </button>

            {/* Reproductor Compacto para Móvil */}
            <div className="lg:hidden relative inline-flex items-center">
                <div className="relative">
                    {isPlaying && (
                        <span className="absolute -inset-2 rounded-full bg-lime-400/30 animate-ping" aria-hidden="true" />
                    )}
                    <button
                        onClick={togglePlay}
                        className="w-10 h-10 rounded-full border-2 border-lime-500 flex items-center justify-center text-lime-500 hover:bg-lime-500 hover:text-gray-900 transition-colors relative z-10"
                        aria-label={isPlaying ? 'Pausar radio' : 'Reproducir radio'}
                    >
                        {isPlaying ? (
                            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                                <path d="M6 4h4v16H6V4zm8 0h4v16h-4V4z" />
                            </svg>
                        ) : (
                            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                                <path d="M8 5v14l11-7z" />
                            </svg>
                        )}
                    </button>
                </div>

                {/* small live label next to mobile button when playing */}
                <div className="ml-3 flex items-center gap-2">
                    {isPlaying && <span className="w-2 h-2 rounded-full bg-lime-500" aria-hidden="true" />}
                    <span className="text-xs text-gray-700">{isPlaying ? 'EN VIVO' : ''}</span>
                </div>
            </div>

            {/* Control de Volumen - Desktop */}
            <div className="hidden lg:block relative">
                <button
                    onClick={() => setShowVolume(!showVolume)}
                    className="w-10 h-10 rounded-full border-2 border-lime-500 flex items-center justify-center text-lime-500 hover:bg-lime-500 hover:text-gray-900 transition-colors"
                    aria-label="Control de volumen"
                >
                    {volume === 0 ? (
                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M16.5 12c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM19 12c0 1.94-1.19 3.59-2.88 4.27l1.42 1.42C19.36 16.58 21 14.53 21 12c0-2.53-1.64-4.58-3.46-5.69l-1.42 1.42C17.81 8.41 19 10.06 19 12zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z"/>
                            <path d="M3.27 2L2 3.27 7.29 8.55H3v6.9h4l5 5v-6.73l4.25 4.25c-.67.52-1.42.93-2.25 1.18v2.06c1.38-.31 2.63-.95 3.69-1.81L19.73 22 21 20.73 3.27 2z"/>
                        </svg>
                    ) : (
                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z"/>
                        </svg>
                    )}
                </button>
                
                {showVolume && (
                    <div className="absolute right-0 top-12 bg-white rounded-lg shadow-xl p-4 border border-gray-200 min-w-[120px]">
                        <div className="flex flex-col items-center gap-2">
                            <input
                                type="range"
                                min="0"
                                max="1"
                                step="0.01"
                                value={volume}
                                onChange={handleVolumeChange}
                                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-lime-500"
                            />
                            <span className="text-xs text-gray-600 font-semibold">
                                {Math.round(volume * 100)}%
                            </span>
                        </div>
                    </div>
                )}
            </div>
        </>
    );
}

