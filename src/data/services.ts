import { Service } from "@/types";
import { getServiceImages } from "./registry";

export const services: Service[] = [
  {
    id: "extensiones-volumen",
    title: "Extensiones Volumen",
    description: "Aplicación de múltiples extensiones ultra finas por cada pestaña natural. Ideal para un efecto tupido, denso y glamuroso.",
    priceStr: "Desde 55€",
    duration: "120 min",
    // Tomar la primera imagen asignada a la categoría "extensiones" en el registro, o fallback
    image: getServiceImages('extensiones', 1)[0]?.src || "/images/instagram/extensiones/ext-01.webp",
  },

  {
    id: "lifting-pestanas",
    title: "Lifting de Pestañas",
    description: "Eleva y curva tus pestañas naturales desde la raíz. Incluye tinte e hidratación para un efecto máscara duradero.",
    priceStr: "35€",
    duration: "60 min",
    image: getServiceImages('lifting', 1)[0]?.src || "/images/instagram/lifting/lift-01.webp",
  },
  {
    id: "laminado-cejas",
    title: "Laminado de Cejas",
    description: "Alisado y redirección del vello rebelde para conseguir unas cejas más gruesas, definidas y simétricas.",
    priceStr: "30€",
    duration: "45 min",
    image: getServiceImages('cejas', 1)[0]?.src || "/images/instagram/cejas/cej-01.webp",
  },
];
