import { services } from "@/data/services";
import { BookingData } from "@/types";
import { cn } from "@/lib/utils";

interface Props {
  bookingData: BookingData;
  setBookingData: React.Dispatch<React.SetStateAction<BookingData>>;
  onNext: () => void;
}

export function Step1Service({ bookingData, setBookingData, onNext }: Props) {
  const handleSelect = (serviceId: string) => {
    setBookingData((prev) => ({ ...prev, serviceId }));
    setTimeout(onNext, 300); // Pequeño delay para feedback visual
  };

  return (
    <div className="animate-fade-in">
      <h3 className="text-lg font-serif mb-4">Selecciona un servicio:</h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {services.map((service) => {
          const isActive = bookingData.serviceId === service.id;
          return (
            <button
              key={service.id}
              onClick={() => handleSelect(service.id)}
              className={cn(
                "border rounded-xl p-4 text-left transition-all group focus:outline-none",
                isActive
                  ? "border-af-black bg-gray-50"
                  : "border-gray-200 hover:border-af-black hover:bg-gray-50"
              )}
            >
              <h4
                className={cn(
                  "font-semibold text-sm transition-colors",
                  isActive ? "text-af-pink" : "group-hover:text-af-pink"
                )}
              >
                {service.title}
              </h4>
              <p className="text-xs text-gray-500 mt-1">
                {service.duration} · {service.priceStr}
              </p>
            </button>
          );
        })}
      </div>
    </div>
  );
}
