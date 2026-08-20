export function Footer() {
  return (
    <footer className="bg-[#0A0A0A] text-white py-16 border-t border-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 items-center md:items-start text-center md:text-left">
          
          {/* Logo & Moto */}
          <div className="flex flex-col items-center md:items-start">
            <svg viewBox="0 0 150 80" className="h-16 w-auto mb-4" xmlns="http://www.w3.org/2000/svg">
              <text x="55" y="50" fontFamily="var(--font-cormorant), serif" fontSize="48" fontWeight="300" fill="white" textAnchor="middle" letterSpacing="-2">A</text>
              <text x="85" y="50" fontFamily="var(--font-cormorant), serif" fontSize="48" fontWeight="300" fill="white" textAnchor="middle">F</text>
              <circle cx="102" cy="50" r="3" fill="#F4A3A8"/>
              <text x="70" y="70" fontFamily="var(--font-montserrat), sans-serif" fontSize="8" fontWeight="500" fill="white" letterSpacing="4" textAnchor="middle">BEAUTY LASHES</text>
            </svg>
            <p className="text-gray-400 font-serif italic text-lg mt-2">Realzando tu mirada.</p>
          </div>

          {/* Enlaces */}
          <div>
            <ul className="space-y-3">
              <li><a href="#inicio" className="text-xs uppercase tracking-widest text-gray-400 hover:text-white transition-colors">Inicio</a></li>
              <li><a href="#servicios" className="text-xs uppercase tracking-widest text-gray-400 hover:text-white transition-colors">Servicios</a></li>
              <li><a href="https://wa.me/34675469590?text=Hola%20Alba,%20me%20gustar%C3%ADa%20pedir%20una%20cita%20para%20el%20servicio%20de:%20" target="_blank" rel="noopener noreferrer" className="text-xs uppercase tracking-widest text-af-pink hover:text-white transition-colors">Reservar Cita</a></li>
            </ul>
          </div>

          {/* Legal & Redes */}
          <div>
            <div className="flex justify-center md:justify-start space-x-6 mb-6">
              <a href="https://instagram.com/afbylashes" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white text-xl transition-transform hover:scale-110">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
              </a>
            </div>
            <ul className="space-y-2">
              <li><a href="#" className="text-[10px] uppercase tracking-wider text-gray-500 hover:text-gray-300">Política de Privacidad</a></li>
              <li><a href="#" className="text-[10px] uppercase tracking-wider text-gray-500 hover:text-gray-300">Aviso Legal</a></li>
            </ul>
          </div>
        </div>
        
        <div className="text-center mt-12 pt-8 border-t border-gray-800">
          <p className="text-[10px] uppercase tracking-widest text-gray-600">&copy; {new Date().getFullYear()} Alba Falcón Beauty Lashes. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  );
}
