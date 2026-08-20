"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

export function SplashScreen() {
  const [stage, setStage] = useState(0);

  useEffect(() => {
    // Evitar scroll mientras carga
    document.body.style.overflow = "hidden";
    
    // Stage 1: Fade in (aparece sutilmente)
    const t1 = setTimeout(() => setStage(1), 100);
    
    // Stage 2: Fade out expansivo tipo 3D
    const t2 = setTimeout(() => setStage(2), 2000);
    
    // Stage 3: Desmontar componente y restaurar scroll
    const t3 = setTimeout(() => {
      setStage(3);
      document.body.style.overflow = "unset";
    }, 3000);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      document.body.style.overflow = "unset";
    };
  }, []);

  if (stage === 3) return null;

  return (
    <div
      className={cn(
        "fixed inset-0 z-[100] flex items-center justify-center bg-white transition-opacity duration-1000",
        stage === 2 ? "opacity-0 pointer-events-none" : "opacity-100"
      )}
    >
      <div
        className={cn(
          "transition-all duration-[2000ms] ease-out transform",
          stage === 0 
            ? "scale-75 opacity-0 blur-xl" 
            : stage === 1 
            ? "scale-100 opacity-100 blur-0" 
            : "scale-[2.5] opacity-0 blur-2xl"
        )}
      >
        <svg viewBox="0 0 150 80" className="h-24 md:h-32 w-auto" xmlns="http://www.w3.org/2000/svg">
          {/* Sombra sutil para dar efecto 3D */}
          <text x="56" y="52" fontFamily="var(--font-cormorant), serif" fontSize="48" fontWeight="300" fill="rgba(0,0,0,0.1)" textAnchor="middle" letterSpacing="-2">A</text>
          <text x="86" y="52" fontFamily="var(--font-cormorant), serif" fontSize="48" fontWeight="300" fill="rgba(0,0,0,0.1)" textAnchor="middle">F</text>
          
          {/* Letras principales */}
          <text x="55" y="50" fontFamily="var(--font-cormorant), serif" fontSize="48" fontWeight="300" fill="#111111" textAnchor="middle" letterSpacing="-2">A</text>
          <text x="85" y="50" fontFamily="var(--font-cormorant), serif" fontSize="48" fontWeight="300" fill="#111111" textAnchor="middle">F</text>
          
          <circle cx="102" cy="50" r="3" fill="#F4A3A8"/>
          <text x="70" y="70" fontFamily="var(--font-montserrat), sans-serif" fontSize="8" fontWeight="500" fill="#111111" letterSpacing="4" textAnchor="middle">BEAUTY LASHES</text>
        </svg>
      </div>
    </div>
  );
}
