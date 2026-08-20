"use client";

import { useEffect, useRef } from "react";
import { useIntersectionObserver } from "@/hooks/useIntersectionObserver";
import { cn } from "@/lib/utils";
import { ChevronDown } from "lucide-react";

export function Hero() {
  const { ref, isIntersecting } = useIntersectionObserver();
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.playbackRate = 0.6; // Ralentizar a 60% para un efecto elegante
    }
  }, []);

  return (
    <section id="inicio" className="relative h-screen flex items-center justify-center overflow-hidden">
      <video
        ref={videoRef}
        autoPlay
        loop
        muted
        playsInline
        className="absolute z-0 w-auto min-w-full min-h-full max-w-none object-cover blur-sm scale-105 opacity-80"
      >
        <source src="/videos/7754495-hd_1920_1080_30fps.mp4" type="video/mp4" />
      </video>
      
      {/* Overlay Premium: Oscurecimiento base + Gradiente + Toque Rosa Corporativo */}
      <div className="absolute inset-0 z-10 bg-af-black/50 backdrop-blur-[2px]"></div>
      <div className="absolute inset-0 z-10 bg-gradient-to-t from-af-black/90 via-af-black/30 to-af-black/60"></div>
      <div className="absolute inset-0 z-10 bg-af-pink mix-blend-overlay opacity-15"></div>

      <div
        ref={ref}
        className={cn(
          "relative z-20 text-center px-4 max-w-4xl mx-auto mt-16 transition-all duration-1000 transform",
          isIntersecting ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
        )}
      >
        <p className="text-af-pink tracking-[0.3em] text-xs md:text-sm uppercase font-semibold mb-4">
          Alba Falcón
        </p>
        <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl text-white mb-6 leading-tight">
          Beauty Lashes
        </h1>
        <h2 className="text-xl md:text-2xl text-gray-200 font-light italic mb-6 font-serif">
          Realza tu mirada. Potencia tu belleza.
        </h2>
        <p className="text-gray-300 font-light text-sm md:text-base max-w-xl mx-auto mb-10 leading-relaxed">
          Especialistas en extensiones y lifting de pestañas, laminado de cejas y tratamientos de belleza diseñados para realzar tu mirada con elegancia y naturalidad.
        </p>
        <div className="flex flex-col sm:flex-row justify-center items-center space-y-4 sm:space-y-0 sm:space-x-6 w-full max-w-sm sm:max-w-none mx-auto">
          <a
            href="#reserva"
            className="btn-luxury bg-af-pink text-af-black px-8 py-4 rounded-full text-sm uppercase tracking-widest font-semibold hover:bg-white transition-all transform hover:scale-105 flex justify-center items-center w-full sm:w-auto"
          >
            Reservar Cita
          </a>
          <a
            href="#servicios"
            className="btn-luxury border border-white text-white px-8 py-3.5 rounded-full text-xs uppercase tracking-widest font-semibold hover:bg-white hover:text-af-black transition-colors flex justify-center items-center w-full sm:w-auto"
          >
            Ver Servicios
          </a>
        </div>
      </div>
      
      {/* Scroll indicator */}
      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 z-20 animate-bounce">
        <a href="#servicios" className="text-white opacity-70 hover:opacity-100 transition-opacity">
          <ChevronDown className="w-8 h-8" />
        </a>
      </div>
    </section>
  );
}
