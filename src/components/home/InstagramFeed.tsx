"use client";

import Image from "next/image";
import { getInstagramFeedImages, ImageAsset } from "@/data/registry";
import { useIntersectionObserver } from "@/hooks/useIntersectionObserver";
import { cn } from "@/lib/utils";

export function InstagramFeed() {
  const feedImages = getInstagramFeedImages(6);
  const { ref: headerRef, isIntersecting: isHeaderVisible } = useIntersectionObserver();

  return (
    <section className="py-24 bg-af-gray overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          ref={headerRef}
          className={cn(
            "text-center mb-16 transition-all duration-1000 transform",
            isHeaderVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          )}
        >
          <p className="text-af-pink text-xs uppercase tracking-[0.2em] font-semibold mb-2">
            Comunidad
          </p>
          <h2 className="font-serif text-4xl md:text-5xl text-af-black mb-6">
            Sígueme en Instagram
          </h2>
          <div className="w-12 h-px bg-af-black mx-auto mb-6"></div>
          <p className="text-gray-500 font-light max-w-2xl mx-auto mb-8">
            Descubre nuestro trabajo diario, consejos de cuidado y transformaciones reales. Únete a nuestra comunidad.
          </p>
          <a
            href="https://instagram.com/afbylashes"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center text-xs uppercase tracking-widest font-semibold border-b border-af-black pb-1 hover:text-af-pink hover:border-af-pink transition-colors"
          >
            @afbylashes
          </a>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-2 md:gap-4">
          {feedImages.map((img, index) => (
            <InstagramCard key={img.id} item={img} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}

function InstagramCard({ item, index }: { item: ImageAsset; index: number }) {
  const { ref, isIntersecting } = useIntersectionObserver<HTMLAnchorElement>({ threshold: 0.1 });

  return (
    <a
      href="https://instagram.com/afbylashes"
      target="_blank"
      rel="noopener noreferrer"
      ref={ref}
      style={{ transitionDelay: `${index * 100}ms` }}
      className={cn(
        "group relative block aspect-square overflow-hidden rounded-lg transition-all duration-700 transform",
        isIntersecting ? "opacity-100 translate-y-0 scale-100" : "opacity-0 translate-y-10 scale-95"
      )}
    >
      <div className="absolute inset-0 bg-gray-200 flex items-center justify-center text-gray-400 text-[10px]">
        IG POST
      </div>
      <Image
        src={item.src}
        alt={item.alt}
        fill
        sizes="(max-width: 768px) 50vw, (max-width: 1200px) 33vw, 16vw"
        className="object-cover transition-transform duration-700 group-hover:scale-110 z-10"
        onError={(e) => {
          e.currentTarget.style.display = 'none';
        }}
      />
      <div className="absolute inset-0 z-20 bg-af-pink/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-8 h-8"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
      </div>
    </a>
  );
}
