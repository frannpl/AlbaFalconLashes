import { BookingData } from "@/types";
import { services } from "@/data/services";
import { Check, Calendar, Clock, MapPin } from "lucide-react";
import { format } from "date-fns";
import { es } from "date-fns/locale";

interface Props {
  bookingData: BookingData;
  resetBooking: () => void;
}

export function Step4Confirmation({ bookingData, resetBooking }: Props) {
  const service = services.find((s) => s.id === bookingData.serviceId);

  return (
    <div className="animate-fade-in text-center py-10">
      <div className="w-20 h-20 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-6">
        <Check className="w-10 h-10 text-green-500" />
      </div>
      <h3 className="text-3xl font-serif mb-2">¡Cita Reservada!</h3>
      <p className="text-gray-500 font-light mb-6">
        Gracias <span className="font-semibold">{bookingData.clientName}</span>. Hemos registrado tu cita para{" "}
        <span className="font-semibold">{service?.title}</span>.
      </p>

      <div className="bg-gray-50 p-6 rounded-2xl inline-block text-left mb-8 border border-gray-100">
        <p className="text-sm text-gray-500 mb-2 flex items-center">
          <Calendar className="w-5 h-5 text-af-pink mr-3" />
          {bookingData.date ? format(bookingData.date, "EEEE d 'de' MMMM, yyyy", { locale: es }) : ""}
        </p>
        <p className="text-sm text-gray-500 mb-2 flex items-center">
          <Clock className="w-5 h-5 text-af-pink mr-3" />
          {bookingData.time} hrs
        </p>
        <p className="text-sm text-gray-500 flex items-center">
          <MapPin className="w-5 h-5 text-af-pink mr-3" />
          El Viso del Alcor, Sevilla
        </p>
      </div>

      <p className="text-xs text-gray-400 italic mb-6">
        Nos pondremos en contacto contigo vía WhatsApp para confirmar los detalles finales.
      </p>

      <button
        onClick={resetBooking}
        className="text-xs uppercase tracking-widest font-semibold border-b border-af-black pb-1 hover:text-af-pink hover:border-af-pink transition-colors"
      >
        Hacer otra reserva
      </button>
    </div>
  );
}
