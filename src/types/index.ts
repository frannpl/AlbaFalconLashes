export interface Service {
  id: string;
  title: string;
  description: string;
  duration: string;
  priceStr: string;
  image: string;
}

export type GalleryCategory = 'all' | 'extensiones' | 'lifting' | 'cejas';

export interface GalleryItemData {
  id: string;
  image: string;
  title: string;
  category: GalleryCategory;
  description: string;
}

export interface BookingData {
  serviceId: string;
  date: Date | null;
  time: string;
  clientName: string;
  clientLastName: string;
  clientPhone: string;
  clientEmail: string;
  notes: string;
}
