// UBICACIÓN: radio-frontend/lib/api.js

// 1. DEFINICIÓN DE LA URL BASE (La parte más importante)
// Intenta leer las variables de entorno, si no existen, usa tu URL de Strapi Cloud directamente.
// IMPORTANTE: Para producción, configura en .env.local:
// STRAPI_API_URL=https://artistic-miracle-4cb41a52af.strapiapp.com/api
// NEXT_PUBLIC_STRAPI_API_URL=https://artistic-miracle-4cb41a52af.strapiapp.com/api
const API_URL = process.env.NEXT_PUBLIC_STRAPI_API_URL || process.env.STRAPI_API_URL || 'https://artistic-miracle-4cb41a52af.strapiapp.com/api';

// URL base para imágenes (sin el /api al final)
const BASE_URL = API_URL.replace('/api', '');

// --- FUNCIÓN 1: OBTENER URL DE IMAGEN ---
export const getImageUrl = (imageObject) => {
    if (!imageObject) return 'https://placehold.co/600x400/CCCCCC/333333?text=Sin+Imagen';

    // Si la imagen ya tiene URL completa (ej: desde Cloudinary o url absoluta)
    if (imageObject.url && imageObject.url.startsWith('http')) {
        return imageObject.url;
    }

    // Si es una ruta relativa local (/uploads/imagen.jpg), le pegamos el dominio de Strapi
    if (imageObject.url) { 
        return `${BASE_URL}${imageObject.url}`;
    }
    
    // Estructura anidada de Strapi v4/v5 (data.attributes.url)
    if (imageObject.data?.attributes?.url) {
        return `${BASE_URL}${imageObject.data.attributes.url}`;
    }

    return 'https://placehold.co/600x400/CCCCCC/333333?text=Sin+Imagen';
};

// --- FUNCIÓN 2: FETCH DE DATOS (universal, apta para Server Components) ---
export async function fetchStrapiData(path) {
    // Si el path ya trae algún populate personalizado, NO añadimos `populate=*`
    const hasCustomPopulate =
        path.includes('populate=') || path.includes('populate[');

    // Determinamos si el 'path' ya tiene filtros
    const separator = path.includes('?') ? '&' : '?';

    // Construcción de la URL completa:
    // - Si no hay populate definido, usamos `populate=*` por defecto.
    // - Si ya viene populate en el path, respetamos EXACTAMENTE ese valor.
    const url = hasCustomPopulate
        ? `${API_URL}${path}`
        : `${API_URL}${path}${separator}populate=*`;

    console.log(`📡 Conectando a: ${url}`); // Log para depuración

    try {
        const response = await fetch(url, {
            // Cache: 10 minutos para producción, para que sea rápido pero fresco
            next: { revalidate: 60 } 
        });

        if (!response.ok) {
            console.error(`❌ Error API (${response.status}): ${response.statusText}`);
            return [];
        }

        const json = await response.json();
        
        // Strapi devuelve los datos dentro de la propiedad 'data'
        return json.data || []; 

    } catch (error) {
        console.error("🔥 Error de red:", error);
        return [];
    }
}

// --- FUNCIÓN 3: FETCH PARA CLIENT COMPONENTS ---
// Mismo comportamiento que fetchStrapiData pero sin opciones de `next:`
// y con `cache: 'no-store'` para que siempre traiga datos frescos en el cliente.
export async function fetchStrapiDataClient(path) {
    const hasCustomPopulate =
        path.includes('populate=') || path.includes('populate[');

    const separator = path.includes('?') ? '&' : '?';
    const url = hasCustomPopulate
        ? `${API_URL}${path}`
        : `${API_URL}${path}${separator}populate=*`;

    try {
        const response = await fetch(url, {
            cache: 'no-store',
        });

        if (!response.ok) {
            console.error(`❌ Error API CLIENTE (${response.status}): ${response.statusText}`);
            return [];
        }

        const json = await response.json();
        return json.data || [];

    } catch (error) {
        console.error("🔥 Error de red (cliente):", error);
        return [];
    }
}