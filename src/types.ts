export type Language = 'hi' | 'en';

export interface TourPackage {
  id: string;
  nameHi: string;
  nameEn: string;
  departureDate: string;
  durationHi: string;
  durationEn: string;
  priceUpper: number;
  priceLower: number;
  vehicleHi: string;
  vehicleEn: string;
  routeHi: string[];
  routeEn: string[];
  foodHi: string;
  foodEn: string;
  accommodationHi: string;
  accommodationEn: string;
  notesHi: string[];
  notesEn: string[];
  darshanSthalHi?: string[];
  darshanSthalEn?: string[];
  upcomingTour?: {
    date: string;
    nameHi: string;
    nameEn: string;
  };
  isCustom?: boolean; // to track admin added/edited packages
  imageUrl?: string;
}

export interface Vehicle {
  id: string;
  name: string;
  type: string;
  seats: number;
  acType: 'AC' | 'Non-AC';
  features: string[];
  pricePerKm: number;
  registrationNumber: string;
}

export interface Enquiry {
  id: string;
  name: string;
  mobile: string;
  packageId: string;
  packageName: string;
  travellerCount: number;
  seatType: 'Upper' | 'Lower';
  message: string;
  timestamp: string;
  status: 'Pending' | 'Contacted' | 'Cancelled';
}
