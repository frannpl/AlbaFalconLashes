"use client";

import { useState } from "react";
import { BookingData } from "@/types";
import { useIntersectionObserver } from "@/hooks/useIntersectionObserver";
import { cn } from "@/lib/utils";
import { Step1Service } from "./Step1Service";
import { Step2DateTime } from "./Step2DateTime";
import { Step3Form } from "./Step3Form";
import { Step4Confirmation } from "./Step4Confirmation";

export function BookingSystem() {
  const [step, setStep] = useState<number>(1);
  const [bookingData, setBookingData] = useState<BookingData>({
    serviceId: "",
    date: null,
    time: "",
    clientName: "",
    clientLastName: "",
    clientPhone: "",
    clientEmail: "",
    notes: "",
  });

  const { ref, isIntersecting } = useIntersectionObserver({ threshold: 0.1 });

  const handleNextStep = () => setStep((s) => Math.min(s + 1, 4));
  const handlePrevStep = () => setStep((s) => Math.max(s - 1, 1));
  
  const resetBooking = () => {
    setBookingData({
      serviceId: "",
      date: null,
      time: "",
      clientName: "",
      clientLastName: "",
      clientPhone: "",
      clientEmail: "",
      notes: "",
    });
    setStep(1);
  };

  const progress = ((step - 1) / 3) * 100;

  return (
    <section id="reserva" className="py-24 bg-af-pink-light relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          ref={ref}
          className={cn(
            "bg-white rounded-[2rem] shadow-2xl overflow-hidden transition-all duration-1000 transform",
            isIntersecting ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          )}
        >
          <div className="bg-af-black text-white p-8 md:p-12 text-center relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-white opacity-5 rounded-full -translate-y-1/2 translate-x-1/3"></div>
            <h2 className="font-serif text-3xl md:text-4xl mb-2 relative z-10">Reserva tu Cita</h2>
            <p className="font-light text-gray-300 text-sm relative z-10">
              Selecciona el servicio, fecha y hora en nuestro panel interactivo.
            </p>
          </div>

          <div className="p-6 md:p-10">
            {/* Indicador de pasos (Oculto en paso 4 de confirmación que aquí llamo paso 4 visual pero lógicamente es step 5, re-ajustemos a steps 1,2,3 y 4 de data) */}
            {step < 4 && (
              <div className="flex justify-between items-center mb-8 relative">
                <div className="absolute left-0 top-1/2 transform -translate-y-1/2 w-full h-0.5 bg-gray-100 z-0"></div>
                <div
                  className="absolute left-0 top-1/2 transform -translate-y-1/2 h-0.5 bg-af-black z-0 transition-all duration-300"
                  style={{ width: `${progress}%` }}
                ></div>

                {[1, 2, 3, 4].map((s) => (
                  <div key={s} className="step-indicator relative z-10 flex flex-col items-center">
                    <div
                      className={cn(
                        "w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold transition-colors shadow-sm",
                        step >= s ? "bg-af-black text-white" : "bg-white border-2 border-gray-200 text-gray-400"
                      )}
                    >
                      {s}
                    </div>
                    <span
                      className={cn(
                        "text-[10px] uppercase tracking-wider mt-2 font-medium",
                        step >= s ? "text-af-black" : "text-gray-400"
                      )}
                    >
                      {s === 1 ? "Servicio" : s === 2 ? "Fecha" : s === 3 ? "Hora" : "Datos"}
                    </span>
                  </div>
                ))}
              </div>
            )}

            {/* Contenido de Pasos */}
            <div className="animate-fade-in relative min-h-[300px]">
              {step === 1 && (
                <Step1Service
                  bookingData={bookingData}
                  setBookingData={setBookingData}
                  onNext={handleNextStep}
                />
              )}
              {step === 2 && (
                <Step2DateTime
                  bookingData={bookingData}
                  setBookingData={setBookingData}
                  onNext={handleNextStep}
                  onPrev={handlePrevStep}
                />
              )}
              {step === 3 && (
                <Step3Form
                  bookingData={bookingData}
                  setBookingData={setBookingData}
                  onNext={handleNextStep}
                  onPrev={handlePrevStep}
                  setStep={setStep}
                />
              )}
              {step === 4 && (
                <Step4Confirmation
                  bookingData={bookingData}
                  resetBooking={resetBooking}
                />
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
