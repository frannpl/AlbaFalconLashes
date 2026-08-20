"use client";

import { useState } from "react";
import Image from "next/image";
import { X, ArrowRight, ArrowLeft } from "lucide-react";
import { getGalleryImages, ImageCategory, ImageAsset } from "@/data/registry";
import { useIntersectionObserver } from "@/hooks/useIntersectionObserver";
import { cn } from "@/lib/utils";

export function Gallery() {
  const [filter, setFilter] = useState<ImageCategory | "all">("all");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  
  const { ref: headerRef, isIntersecting: isHeaderVisible } = useIntersectionObserver();

  const allImages = getGalleryImages();
  const filteredItems = allImages.filter(
    (item) => filter === "all" || item.category === filter
  );

  const openLightbox = (index: number) => setLightboxIndex(index);
  const closeLightbox = () => setLightboxIndex(null);
  const nextImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (lightboxIndex !== null) {
      setLightboxIndex((lightboxIndex + 1) % filteredItems.length);
    }
  };
  const prevImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (lightboxIndex !== null) {
      setLightboxIndex((lightboxIndex - 1 + filteredItems.length) % filteredItems.length);
    }
  };

  return (
    <section id="galeria" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          ref={headerRef}
          className={cn(
            "text-center mb-12 transition-all duration-1000 transform",
            isHeaderVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          )}
        >
          <h2 className="font-serif text-4xl md:text-5xl text-af-black mb-4">Resultados Reales</h2>
          <div className="w-12 h-px bg-af-black mx-auto mb-8"></div>
          
          {/* Filtros */}
          <ul className="flex flex-wrap justify-center gap-4 md:gap-8">
            {(["all", "extensiones", "lifting", "cejas", "depilacion"] as const).map((cat) => (
              <li key={cat}>
                <button
                  onClick={() => setFilter(cat as ImageCategory | "all")}
                  className={cn(
                    "text-xs uppercase tracking-widest font-semibold pb-1 border-b-2 transition-colors",
                    filter === cat
                      ? "border-af-black text-af-black"
                      : "border-transparent text-gray-400 hover:text-af-black"
                  )}
                >
                  {cat === "all" ? "Todos" : cat}
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Grid tipo Masonry (Editorial) */}
        {filteredItems.length > 0 ? (
          <div className="columns-1 sm:columns-2 md:columns-3 gap-4 space-y-4">
            {filteredItems.map((item, index) => (
              <GalleryItemCard 
                key={item.id} 
                item={item} 
                index={index} 
                onClick={() => openLightbox(index)} 
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-20 border-2 border-dashed border-gray-200 rounded-xl">
            <p className="text-gray-400 font-light text-sm">Próximamente fotos de resultados de esta categoría.</p>
          </div>
        )}
      </div>

      {/* Lightbox Modal Profesional */}
      {lightboxIndex !== null && (
        <div
          className="fixed inset-0 z-[120] bg-black/95 flex flex-col items-center justify-center p-4 md:p-8"
          onClick={closeLightbox}
        >
          <button
            onClick={closeLightbox}
            className="absolute top-6 right-6 text-white hover:text-af-pink transition-colors z-50"
          >
            <X className="w-8 h-8" />
          </button>

          <div className="flex-1 w-full max-w-5xl relative flex items-center justify-center group">
            {/* Controles de navegación */}
            <button 
              onClick={prevImage}
              className="absolute left-0 md:-left-12 p-2 text-white/50 hover:text-white transition-colors z-50"
            >
              <ArrowLeft className="w-8 h-8 md:w-10 md:h-10" />
            </button>

            <div className="relative w-full h-[70vh] md:h-[80vh]" onClick={(e) => e.stopPropagation()}>
              {/* Fallback visual cuando la foto aún no está en local */}
              <div className="absolute inset-0 bg-gray-900 flex items-center justify-center text-gray-600 rounded-lg">
                FOTO PENDIENTE
              </div>
              <Image
                src={filteredItems[lightboxIndex].src}
                alt={filteredItems[lightboxIndex].alt}
                fill
                className="object-contain drop-shadow-2xl z-10"
                // Ocultar si hay error de carga (es un placeholder)
                onError={(e) => {
                  e.currentTarget.style.display = 'none';
                }}
              />
            </div>

            <button 
              onClick={nextImage}
              className="absolute right-0 md:-right-12 p-2 text-white/50 hover:text-white transition-colors z-50"
            >
              <ArrowRight className="w-8 h-8 md:w-10 md:h-10" />
            </button>
          </div>

          {/* Información SEO / Descripción */}
          <div className="mt-6 text-center max-w-2xl px-4" onClick={(e) => e.stopPropagation()}>
            <span className="text-af-pink text-[10px] uppercase tracking-[0.2em] font-semibold mb-2 block">
              {filteredItems[lightboxIndex].category}
            </span>
            <p className="text-gray-300 font-light text-sm md:text-base leading-relaxed">
              {filteredItems[lightboxIndex].alt}
            </p>
          </div>
        </div>
      )}
    </section>
  );
}

function GalleryItemCard({ item, index, onClick }: { item: ImageAsset; index: number; onClick: () => void }) {
  const { ref, isIntersecting } = useIntersectionObserver({ threshold: 0.1 });
  
  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${(index % 3) * 100}ms` }}
      className={cn(
        "group relative overflow-hidden cursor-pointer rounded-lg break-inside-avoid transition-all duration-1000 transform",
        isIntersecting ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
      )}
      onClick={onClick}
    >
      {/* Fallback aspect ratio temporal hasta tener fotos reales */}
      <div className="w-full bg-gray-100 flex items-center justify-center text-gray-300 text-xs font-light" style={{ aspectRatio: index % 2 === 0 ? '3/4' : '4/3' }}>
        PENDIENTE
      </div>
      <Image
        src={item.src}
        alt={item.alt}
        fill
        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        className="object-cover transition-transform duration-700 group-hover:scale-105"
        onError={(e) => {
          e.currentTarget.style.display = 'none';
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/0 to-black/0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
        <span className="text-white text-xs uppercase tracking-widest font-medium">
          {item.category}
        </span>
      </div>
    </div>
  );
}
