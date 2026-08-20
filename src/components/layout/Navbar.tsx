"use client";

import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";
import { Menu, X } from "lucide-react";

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={cn(
        "fixed w-full z-50 transition-all duration-500",
        isScrolled ? "nav-scrolled py-2 text-af-black" : "py-4 text-white"
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <a href="#" className="block h-12 transition-transform hover:scale-105 flex-shrink-0">
            <svg viewBox="0 0 150 80" className="h-full w-auto" xmlns="http://www.w3.org/2000/svg">
              <text x="55" y="50" fontFamily="var(--font-cormorant), serif" fontSize="48" fontWeight="300" fill="currentColor" textAnchor="middle" letterSpacing="-2">A</text>
              <text x="85" y="50" fontFamily="var(--font-cormorant), serif" fontSize="48" fontWeight="300" fill="currentColor" textAnchor="middle">F</text>
              {/* Detalle Rosa */}
              <circle cx="102" cy="50" r="3" fill="#F4A3A8"/>
              <text x="70" y="70" fontFamily="var(--font-montserrat), sans-serif" fontSize="8" fontWeight="500" fill="currentColor" letterSpacing="4" textAnchor="middle">BEAUTY LASHES</text>
            </svg>
          </a>

          {/* Desktop Menu */}
          <div className="hidden lg:flex absolute left-1/2 transform -translate-x-1/2 items-center space-x-8">
            <a href="#inicio" className="text-xs uppercase tracking-widest font-medium hover:text-af-pink transition-colors">Inicio</a>
            <a href="#servicios" className="text-xs uppercase tracking-widest font-medium hover:text-af-pink transition-colors">Servicios</a>
            <a href="https://wa.me/34675469590?text=Hola%20Alba,%20me%20gustar%C3%ADa%20pedir%20una%20cita%20para%20el%20servicio%20de:%20" target="_blank" rel="noopener noreferrer" className="text-xs uppercase tracking-widest font-medium hover:text-af-pink transition-colors">Contacto</a>
          </div>

          {/* Right Actions */}
          <div className="hidden lg:flex items-center space-x-6">
            <a href="https://instagram.com/afbylashes" target="_blank" rel="noopener noreferrer" className="hover:text-af-pink transition-colors">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
            </a>
            <a href="#reserva" className="btn-luxury bg-af-pink text-af-black px-6 py-2.5 rounded-full text-xs uppercase tracking-widest font-semibold hover:bg-white hover:text-af-black transition-all">
              Reservar Cita
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="lg:hidden flex items-center">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="focus:outline-none p-2"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <div
        className={cn(
          "absolute top-full left-0 w-full bg-white text-af-black shadow-xl border-t border-gray-100 transition-all duration-300 overflow-hidden",
          isMobileMenuOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        )}
      >
        <div className="flex flex-col px-6 py-8 space-y-6 text-center">
          <a onClick={() => setIsMobileMenuOpen(false)} href="#inicio" className="text-sm uppercase tracking-widest font-medium">Inicio</a>
          <a onClick={() => setIsMobileMenuOpen(false)} href="#servicios" className="text-sm uppercase tracking-widest font-medium">Servicios</a>
          <a onClick={() => setIsMobileMenuOpen(false)} href="https://wa.me/34675469590?text=Hola%20Alba,%20me%20gustar%C3%ADa%20pedir%20una%20cita%20para%20el%20servicio%20de:%20" target="_blank" rel="noopener noreferrer" className="text-sm uppercase tracking-widest font-medium">Contacto</a>
          <a onClick={() => setIsMobileMenuOpen(false)} href="#reserva" className="btn-luxury bg-af-black text-white px-6 py-3 rounded-full text-xs uppercase tracking-widest font-semibold inline-block mx-auto mt-4">
            Reservar Cita
          </a>
        </div>
      </div>
    </nav>
  );
}
