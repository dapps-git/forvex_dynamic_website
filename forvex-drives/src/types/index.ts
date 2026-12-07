export interface Car {
  id: number;
  folder: "car1" | "car2" | "car3" | "car4";
  name: string;
  brand: string;
  model: string;
  variant: string;
  category: "SUV" | "Luxury" | "Sedan";
  transmission: "Automatic" | "Manual";
  colour: string;
  fuel: string;
  year: number;
  kmsDriven: string;
  registration: string;
  ownership: string;
  serviceHistory: string;
  accidentOrReplacement: string;
  expectedPrice: string;
  priceNumeric: number;
  seats: number;
  images: string[];
  badge?: string;
}

export interface FilterState {
  category: string;
  maxPrice: number;
  transmission: string;
  seats: number;
}
