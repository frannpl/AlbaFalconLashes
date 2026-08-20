"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowRight, MoveHorizontal } from "lucide-react";
import { getBeforeAfterPairs } from "@/data/registry";
import { useIntersectionObserver } from "@/hooks/useIntersectionObserver";
import { cn } from "@/lib/utils";

export function BeforeAfterSlider() {
  const [sliderValue, setSliderValue] = useState(50);
  const { ref: textRef, isIntersecting: isTextVisible } = useIntersectionObserver();
  const { ref: sliderRef, isIntersecting: isSliderVisible } = useIntersectionObserver();

  // Tomamos el primer par validado del registro
  const pairs = getBeforeAfterPairs();
  const activePair = pairs.length > 0 ? pairs[0] : null;

  // Comprobamos si es un collage (la misma foto para antes y después)
  const isCollage = activePair && activePair.beforeSrc === activePair.afterSrc;

  return (
    <section className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div
            ref={textRef}
            className={cn(
              "transition-all duration-1000 transform",
              isTextVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
            )}
          >
            <p className="text-af-pink text-xs uppercase tracking-[0.2em] font-semibold mb-2">
              Resultados
            </p>
            <h2 className="font-serif text-4xl md:text-5xl text-af-black mb-6">
              Antes & Después
            </h2>
            <p className="text-gray-500 font-light mb-8 leading-relaxed">
              Desliza para ver la magia. Cada diseño está estudiado para adaptarse a la fisionomía de tu rostro, aportando profundidad y expresividad sin perder tu esencia natural.
            </p>
            {activePair && (
              <p className="text-sm font-medium text-gray-800 mb-8 p-4 bg-gray-50 rounded-lg border-l-2 border-af-pink italic">
                "{activePair.alt}"
              </p>
            )}
            <a
              href="#galeria"
              className="inline-flex items-center text-xs uppercase tracking-widest font-semibold border-b border-af-black pb-1 hover:text-af-pink hover:border-af-pink transition-colors"
            >
              Ver más resultados <ArrowRight className="w-4 h-4 ml-2" />
            </a>
          </div>

          <div
            ref={sliderRef}
            className={cn(
              "transition-all duration-1000 delay-300 transform",
              isSliderVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
            )}
          >
            <div className="relative w-full aspect-[4/3] md:aspect-[3/2] lg:aspect-[4/3] rounded-2xl overflow-hidden shadow-xl select-none bg-gray-100">
              
              {activePair ? (
                <>
                  {/* Imagen Después (Fondo) */}
                  <div 
                    className="absolute w-full"
                    style={isCollage ? { height: '200%', bottom: 0, top: 'auto' } : { height: '100%', top: 0, bottom: 0 }}
                  >
                    <Image
                      src={activePair.afterSrc!}
                      alt="Resultado Final"
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover"
                      onError={(e) => { e.currentTarget.style.display = 'none'; }}
                    />
                  </div>
                  
                  {/* Imagen Antes (Frente con clip-path dinámico) */}
                  <div
                    className="absolute inset-0 z-10 w-full h-full"
                    style={{ clipPath: `inset(0 ${100 - sliderValue}% 0 0)` }}
                  >
                    <div 
                      className="absolute w-full"
                      style={isCollage ? { height: '200%', top: 0, bottom: 'auto' } : { height: '100%', top: 0, bottom: 0 }}
                    >
                      <Image
                        src={activePair.beforeSrc!}
                        alt="Estado Inicial"
                        fill
                        sizes="(max-width: 768px) 100vw, 50vw"
                        className="object-cover"
                        onError={(e) => { e.currentTarget.style.display = 'none'; }}
                      />
                    </div>
                  </div>
                  
                  {/* Input Range oculto para controlar */}
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={sliderValue}
                    onChange={(e) => setSliderValue(Number(e.target.value))}
                    className="ba-slider absolute inset-0 w-full h-full z-20 m-0 opacity-0 cursor-ew-resize"
                  />
                  
                  {/* Elemento visual del slider */}
                  <div
                    className="absolute top-0 bottom-0 w-0.5 bg-white z-10 pointer-events-none transform -translate-x-1/2 shadow-[0_0_10px_rgba(0,0,0,0.5)]"
                    style={{ left: `${sliderValue}%` }}
                  >
                    <div className="slider-button absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-10 h-10 bg-white rounded-full flex items-center justify-center text-af-black shadow-lg">
                      <MoveHorizontal className="w-5 h-5 text-af-pink" />
                    </div>
                  </div>

                  {/* Etiquetas (Sólo visibles en desktop o si slider no las tapa) */}
                  <div className={cn("absolute top-4 left-4 bg-black/60 text-white px-3 py-1 rounded text-[10px] font-semibold backdrop-blur tracking-widest z-10 transition-opacity", sliderValue < 20 ? 'opacity-0' : 'opacity-100')}>
                    ANTES
                  </div>
                  <div className={cn("absolute top-4 right-4 bg-af-pink/90 text-white px-3 py-1 rounded text-[10px] font-semibold backdrop-blur tracking-widest z-10 transition-opacity", sliderValue > 80 ? 'opacity-0' : 'opacity-100')}>
                    DESPUÉS
                  </div>
                </>
              ) : (
                <div className="absolute inset-0 flex flex-col items-center justify-center text-gray-400 p-8 text-center border-2 border-dashed border-gray-300 rounded-2xl m-4">
                  <p className="text-sm font-medium mb-2">Módulo Antes y Después</p>
                  <p className="text-xs font-light">Pendiente de añadir las fotos `antes-01.webp` y `despues-01.webp` en la carpeta `/public/images/instagram/before-after/`.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
