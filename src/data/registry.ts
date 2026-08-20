export type ImageCategory = 'extensiones' | 'lifting' | 'cejas' | 'depilacion' | 'general' | 'before-after';

export interface ImageAsset {
  id: string;
  src: string;
  alt: string;
  category: ImageCategory;
  isBeforeAfterPair?: boolean;
  beforeSrc?: string; // Solo para pares antes/despues
  afterSrc?: string;  // Solo para pares antes/despues
}

/**
 * REGISTRO CENTRAL DE IMÁGENES
 * Aquí se mapean todas las fotos locales (una vez descargadas de Instagram).
 * El objetivo es centralizar los assets para evitar duplicados y controlar el SEO.
 */
export const imageRegistry: ImageAsset[] = [
  // EXTENSIONES
  {
    id: 'ext-01',
    src: 'https://images.unsplash.com/photo-1633346152343-5486573d3d50?w=800&q=80&fmt=webp',
    alt: 'Extensiones de pestañas con acabado natural y volumen medio',
    category: 'extensiones',
  },
  {
    id: 'ext-02',
    src: 'https://images.unsplash.com/photo-1615652431553-6e2a40ff06cb?w=800&q=80&fmt=webp',
    alt: 'Mirada intensa con extensiones de pestañas volumen ruso',
    category: 'extensiones',
  },
  {
    id: 'ext-03',
    src: 'https://images.unsplash.com/photo-1548902378-2ec44c906391?w=800&q=80&fmt=webp',
    alt: 'Primer plano del resultado de extensiones clásicas, trabajo detallado',
    category: 'extensiones',
  },
  
  // LIFTING
  {
    id: 'lift-01',
    src: 'https://images.unsplash.com/photo-1633346152343-5486573d3d50?w=800&q=80&fmt=webp',
    alt: 'Lifting de pestañas naturales elevadas con tinte, resultado elegante',
    category: 'lifting',
  },
  {
    id: 'lift-02',
    src: 'https://images.unsplash.com/photo-1615652431553-6e2a40ff06cb?w=800&q=80&fmt=webp',
    alt: 'Resultado final de lifting de pestañas, curvatura perfecta',
    category: 'lifting',
  },

  // CEJAS
  {
    id: 'cej-01',
    src: 'https://images.unsplash.com/photo-1548902378-2ec44c906391?w=800&q=80&fmt=webp',
    alt: 'Laminado de cejas profesional, acabado natural y definido',
    category: 'cejas',
  },
  {
    id: 'cej-02',
    src: 'https://images.unsplash.com/photo-1542648674-f7f87adca8fb?w=800&q=80&fmt=webp',
    alt: 'Cejas laminadas y diseñadas, mirada expresiva',
    category: 'cejas',
  },

  // DEPILACIÓN
  {
    id: 'depil-01',
    src: 'https://images.unsplash.com/photo-1629397685944-7073f5589754?w=800&q=80&fmt=webp',
    alt: 'Resultado suave y profesional tras tratamiento de depilación',
    category: 'depilacion',
  },

  // GENERAL / BEAUTY / ESPACIO
  {
    id: 'gen-01',
    src: 'https://images.unsplash.com/photo-1629397685944-7073f5589754?w=800&q=80&fmt=webp',
    alt: 'Detalles del material profesional y el ambiente del centro',
    category: 'general',
  },
  {
    id: 'gen-02',
    src: 'https://images.unsplash.com/photo-1562322140-8baeececf3df?w=800&q=80&fmt=webp',
    alt: 'Alba trabajando en una sesión de estilismo de pestañas',
    category: 'general',
  },

  // ANTES Y DESPUÉS (Sección Slider)
  {
    id: 'ba-01',
    src: '', // No se usa en galería simple
    beforeSrc: '/images/instagram/before-after/cambio real.png', 
    afterSrc: '/images/instagram/before-after/cambio real.png', 
    alt: 'Comparativa de lifting + tinte + keratina, cambio real y espectacular',
    category: 'before-after',
    isBeforeAfterPair: true,
  },
];

/**
 * Helper: Obtiene imágenes únicas para una sección específica
 */
export function getGalleryImages(): ImageAsset[] {
  // Retorna todas las que no son pares de slider
  return imageRegistry.filter(img => !img.isBeforeAfterPair);
}

export function getBeforeAfterPairs(): ImageAsset[] {
  return imageRegistry.filter(img => img.isBeforeAfterPair);
}

export function getServiceImages(category: ImageCategory, limit: number = 3): ImageAsset[] {
  return imageRegistry.filter(img => img.category === category).slice(0, limit);
}

export function getInstagramFeedImages(limit: number = 6): ImageAsset[] {
  // Mezcla de las mejores fotos para el feed simulado
  return imageRegistry.filter(img => !img.isBeforeAfterPair).slice(0, limit);
}
