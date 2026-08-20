"use client";

import Image from "next/image";
import { Clock } from "lucide-react";
import { services } from "@/data/services";
import { useIntersectionObserver } from "@/hooks/useIntersectionObserver";
import { cn } from "@/lib/utils";

export function Services() {
  const { ref: headerRef, isIntersecting: isHeaderVisible } = useIntersectionObserver();

  return (
    <section id="servicios" className="py-24 bg-af-gray">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          ref={headerRef}
          className={cn(
            "text-center mb-16 transition-all duration-1000 transform",
            isHeaderVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          )}
        >
          <p className="text-af-pink text-xs uppercase tracking-[0.2em] font-semibold mb-2">
            Nuestro Menú
          </p>
          <h2 className="font-serif text-4xl md:text-5xl text-af-black mb-6">
            Servicios
          </h2>
          <div className="w-12 h-px bg-af-black mx-auto mb-6"></div>
          <p className="text-gray-500 font-light max-w-2xl mx-auto">
            Tratamientos diseñados con mimo, precisión y los mejores productos para realzar tu mirada respetando la salud de tus pestañas y cejas naturales.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {services.map((service, index) => (
            <ServiceCard key={service.id} service={service} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ServiceCard({ service, index }: { service: any; index: number }) {
  const { ref, isIntersecting } = useIntersectionObserver({ threshold: 0.2 });

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${index * 100}ms` }}
      className={cn(
        "bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-700 group flex flex-col h-full relative transform",
        isIntersecting ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
      )}
    >
      <div className="absolute top-4 right-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-xs font-semibold z-10">
        {service.priceStr}
      </div>
      <div className="aspect-[4/3] overflow-hidden relative">
        <Image
          src={service.image}
          alt={service.title}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-700"
        />
      </div>
      <div className="p-6 flex flex-col flex-grow">
        <h3 className="font-serif text-2xl mb-2 group-hover:text-af-pink transition-colors">
          {service.title}
        </h3>
        <p className="text-gray-500 text-sm font-light mb-4 flex-grow">
          {service.description}
        </p>
        <div className="flex items-center text-xs text-gray-400 mb-6 uppercase tracking-wider">
          <Clock className="w-4 h-4 mr-2" /> {service.duration}
        </div>
        <a
          href="#reserva"
          className="block text-center border border-af-black text-af-black py-2.5 rounded-full text-xs uppercase tracking-widest font-semibold hover:bg-af-black hover:text-white transition-colors w-full mt-auto"
        >
          Reservar
        </a>
      </div>
    </div>
  );
}
