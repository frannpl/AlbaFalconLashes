import { useState, useEffect } from "react";
import { format, addDays, startOfToday, isSameDay, parseISO } from "date-fns";
import { es } from "date-fns/locale";
import { BookingData } from "@/types";
import { ArrowLeft } from "lucide-react";
import { cn } from "@/lib/utils";

interface Props {
  bookingData: BookingData;
  setBookingData: React.Dispatch<React.SetStateAction<BookingData>>;
  onNext: () => void;
  onPrev: () => void;
}

const generateDates = () => {
  const today = startOfToday();
  return Array.from({ length: 14 }).map((_, i) => addDays(today, i + 1));
};

const mockTimes = ["09:00", "10:00", "11:30", "12:00", "16:00", "17:30", "18:00"];

export function Step2DateTime({ bookingData, setBookingData, onNext, onPrev }: Props) {
  const [dates, setDates] = useState<Date[]>([]);

  useEffect(() => {
    setDates(generateDates());
  }, []);

  const handleDateSelect = (date: Date) => {
    setBookingData((prev) => ({ ...prev, date, time: "" }));
  };

  const handleTimeSelect = (time: string) => {
    setBookingData((prev) => ({ ...prev, time }));
    setTimeout(onNext, 300);
  };

  return (
    <div className="animate-fade-in">
      <div className="flex items-center justify-between mb-4">
        <button
          onClick={onPrev}
          className="flex items-center text-sm text-gray-500 hover:text-af-black transition-colors"
        >
          <ArrowLeft className="w-4 h-4 mr-2" /> Volver
        </button>
        <h3 className="text-lg font-serif">Fecha y Hora</h3>
        <div className="w-16"></div> {/* Spacer */}
      </div>

      <div className="mb-8">
        <h4 className="text-sm font-semibold mb-3">1. Selecciona un día:</h4>
        <div className="overflow-x-auto pb-4 no-scrollbar">
          <div className="flex space-x-3">
            {dates.map((date, i) => {
              const isSelected = bookingData.date && isSameDay(bookingData.date, date);
              // Mock: Domingos deshabilitados
              const isDisabled = date.getDay() === 0;

              return (
                <button
                  key={i}
                  disabled={isDisabled}
                  onClick={() => handleDateSelect(date)}
                  className={cn(
                    "flex-shrink-0 w-16 h-20 rounded-xl border flex flex-col items-center justify-center transition-all",
                    isSelected
                      ? "bg-af-black text-white border-af-black"
                      : isDisabled
                      ? "opacity-30 cursor-not-allowed border-gray-200"
                      : "border-gray-200 hover:border-af-black"
                  )}
                >
                  <span className="text-xs uppercase font-medium">
                    {format(date, "EEE", { locale: es })}
                  </span>
                  <span className="text-xl font-serif mt-1">
                    {format(date, "d")}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
        <p className="text-xs text-gray-400 italic">
          * Mostrando disponibilidad para los próximos 14 días. Domingos cerrado.
        </p>
      </div>

      {bookingData.date && (
        <div className="animate-fade-in">
          <h4 className="text-sm font-semibold mb-3">2. Selecciona una hora:</h4>
          <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
            {mockTimes.map((t) => {
              const isActive = bookingData.time === t;
              return (
                <button
                  key={t}
                  onClick={() => handleTimeSelect(t)}
                  className={cn(
                    "py-2 rounded-lg border text-sm font-medium transition-all",
                    isActive
                      ? "bg-af-black text-white border-af-black"
                      : "border-gray-200 hover:border-af-black text-gray-700"
                  )}
                >
                  {t}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
