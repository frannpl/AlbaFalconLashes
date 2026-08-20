import { BookingData } from "@/types";
import { services } from "@/data/services";
import { ArrowLeft, Edit2 } from "lucide-react";
import { format } from "date-fns";
import { es } from "date-fns/locale";

interface Props {
  bookingData: BookingData;
  setBookingData: React.Dispatch<React.SetStateAction<BookingData>>;
  onNext: () => void;
  onPrev: () => void;
  setStep: React.Dispatch<React.SetStateAction<number>>;
}

export function Step3Form({ bookingData, setBookingData, onNext, onPrev, setStep }: Props) {
  const service = services.find((s) => s.id === bookingData.serviceId);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Aquí se enviaría la data a la API/Backend (ej. Supabase)
    onNext();
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setBookingData((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <div className="animate-fade-in">
      <div className="flex items-center justify-between mb-6">
        <button
          type="button"
          onClick={onPrev}
          className="flex items-center text-sm text-gray-500 hover:text-af-black transition-colors"
        >
          <ArrowLeft className="w-4 h-4 mr-2" /> Volver
        </button>
        <h3 className="text-lg font-serif">Tus datos</h3>
        <div className="w-16"></div>
      </div>

      {/* Resumen compacto */}
      <div className="bg-gray-50 p-4 rounded-xl mb-6 text-sm border border-gray-100 flex justify-between items-center">
        <div>
          <p className="font-semibold text-af-pink">{service?.title || "Servicio"}</p>
          <p className="text-gray-600">
            {bookingData.date ? format(bookingData.date, "EEEE d 'de' MMMM", { locale: es }) : ""} - {bookingData.time}
          </p>
        </div>
        <button
          type="button"
          onClick={() => setStep(1)}
          className="text-xs text-gray-500 hover:text-af-black flex items-center"
        >
          <Edit2 className="w-3 h-3 mr-1" /> Editar
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs uppercase tracking-wider text-gray-500 mb-1">Nombre</label>
            <input
              type="text"
              name="clientName"
              value={bookingData.clientName}
              onChange={handleInputChange}
              required
              className="w-full border-b border-gray-300 bg-transparent py-2 focus:outline-none focus:border-af-black transition-colors font-light text-sm"
            />
          </div>
          <div>
            <label className="block text-xs uppercase tracking-wider text-gray-500 mb-1">Apellidos</label>
            <input
              type="text"
              name="clientLastName"
              value={bookingData.clientLastName}
              onChange={handleInputChange}
              required
              className="w-full border-b border-gray-300 bg-transparent py-2 focus:outline-none focus:border-af-black transition-colors font-light text-sm"
            />
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs uppercase tracking-wider text-gray-500 mb-1">Teléfono (WhatsApp)</label>
            <input
              type="tel"
              name="clientPhone"
              value={bookingData.clientPhone}
              onChange={handleInputChange}
              required
              className="w-full border-b border-gray-300 bg-transparent py-2 focus:outline-none focus:border-af-black transition-colors font-light text-sm"
            />
          </div>
          <div>
            <label className="block text-xs uppercase tracking-wider text-gray-500 mb-1">Email</label>
            <input
              type="email"
              name="clientEmail"
              value={bookingData.clientEmail}
              onChange={handleInputChange}
              required
              className="w-full border-b border-gray-300 bg-transparent py-2 focus:outline-none focus:border-af-black transition-colors font-light text-sm"
            />
          </div>
        </div>
        <div>
          <label className="block text-xs uppercase tracking-wider text-gray-500 mb-1">Comentarios (Opcional)</label>
          <textarea
            name="notes"
            value={bookingData.notes}
            onChange={handleInputChange}
            rows={2}
            className="w-full border-b border-gray-300 bg-transparent py-2 focus:outline-none focus:border-af-black transition-colors font-light text-sm resize-none"
          ></textarea>
        </div>

        <div className="pt-4">
          <button
            type="submit"
            className="w-full btn-luxury bg-af-black text-white py-4 rounded-xl uppercase tracking-widest text-sm font-semibold hover:bg-af-pink transition-colors shadow-lg"
          >
            Confirmar Cita
          </button>
        </div>
      </form>
    </div>
  );
}
