export type FleetFilter = "All Vehicles" | "Sedan" | "SUV" | "Luxury" | "With Chauffeur" | "Cargo & Utility";
export type GalleryPhoto = { url: string; label: string };

export type FleetVehicle = {
  id: string;
  name: string;
  tagline: string;
  category: "EXECUTIVE SEDAN" | "COMFORT SEDAN" | "PREMIUM SUV" | "LUXURY PROTOCOL" | "CARGO & UTILITY";
  filterTags: Exclude<FleetFilter, "All Vehicles">[];
  available: boolean;
  cities: string[];
  dailyRate: number;
  weeklyRate: number;
  monthlyRate: number;
  chauffeurAddonPerDay: number;
  securityDeposit: number;
  seats: number;
  transmission: "Automatic" | "Manual";
  fuelType: "Petrol" | "Diesel" | "Hybrid";
  engine: string;
  luggageBags: number;
  ac: true;
  year: number;
  serviceModes: ("Self-Drive" | "With Chauffeur")[];
  mileageLimit: string;
  insurance: string;
  highlights: string[];
  images: GalleryPhoto[];
};

const cities = ["Lahore"];
const gallery = (front: string): GalleryPhoto[] => [
  { url: front, label: "Front Three-Quarter Studio" },
  { url: "", label: "Interior Cabin" },
  { url: "", label: "Rear Profile" },
];

export const fleetVehicles: FleetVehicle[] = [
  {
    id: "civic-rs", name: "Honda Civic RS Turbo", tagline: "A confident arrival, every time.", category: "EXECUTIVE SEDAN", filterTags: ["Sedan", "Luxury", "With Chauffeur"], available: true, cities,
    dailyRate: 12000, weeklyRate: 75600, monthlyRate: 280800, chauffeurAddonPerDay: 4500, securityDeposit: 30000,
    seats: 5, transmission: "Automatic", fuelType: "Petrol", engine: "1.5L Turbo", luggageBags: 3, ac: true, year: 2025,
    serviceModes: ["Self-Drive", "With Chauffeur"], mileageLimit: "250 km/day included", insurance: "Comprehensive Fleet Coverage", highlights: ["Sunroof", "Adaptive cruise", "Leather-trim cabin"], images: gallery("/images/fleet/civic-studio.jpg"),
  },
  {
    id: "corolla-grande", name: "Toyota Corolla Altis Grande", tagline: "Quiet comfort for the long way round.", category: "COMFORT SEDAN", filterTags: ["Sedan", "With Chauffeur"], available: true, cities,
    dailyRate: 9500, weeklyRate: 59850, monthlyRate: 222300, chauffeurAddonPerDay: 4000, securityDeposit: 25000,
    seats: 5, transmission: "Automatic", fuelType: "Petrol", engine: "1.8L VVT-i", luggageBags: 3, ac: true, year: 2024,
    serviceModes: ["Self-Drive", "With Chauffeur"], mileageLimit: "250 km/day included", insurance: "Comprehensive Fleet Coverage", highlights: ["Premium audio", "Spacious rear bench", "Dual-zone climate"], images: gallery("/images/fleet/corolla-studio.jpg"),
  },
  {
    id: "sportage-awd", name: "Kia Sportage AWD", tagline: "A little more room for the unexpected.", category: "PREMIUM SUV", filterTags: ["SUV", "Luxury", "With Chauffeur"], available: true, cities,
    dailyRate: 16000, weeklyRate: 100800, monthlyRate: 374400, chauffeurAddonPerDay: 5000, securityDeposit: 40000,
    seats: 5, transmission: "Automatic", fuelType: "Petrol", engine: "2.0L GDi AWD", luggageBags: 4, ac: true, year: 2025,
    serviceModes: ["Self-Drive", "With Chauffeur"], mileageLimit: "250 km/day included", insurance: "Comprehensive Fleet Coverage", highlights: ["All-wheel drive", "Panoramic roof", "Elevated seating"], images: gallery("/images/fleet/sportage-studio.jpg"),
  },
  {
    id: "fortuner-legender", name: "Toyota Fortuner Legender", tagline: "Composed presence, built for the open road.", category: "LUXURY PROTOCOL", filterTags: ["SUV", "Luxury", "With Chauffeur"], available: true, cities,
    dailyRate: 32000, weeklyRate: 201600, monthlyRate: 748800, chauffeurAddonPerDay: 6000, securityDeposit: 75000,
    seats: 7, transmission: "Automatic", fuelType: "Diesel", engine: "2.8L Turbo Diesel", luggageBags: 5, ac: true, year: 2025,
    serviceModes: ["Self-Drive", "With Chauffeur"], mileageLimit: "250 km/day included", insurance: "Comprehensive Fleet Coverage", highlights: ["7-seat cabin", "4×4 capability", "Protocol-ready finish"], images: gallery(""),
  },
  {
    id: "prado-tx", name: "Toyota Prado TX", tagline: "A considered choice for the northern route.", category: "LUXURY PROTOCOL", filterTags: ["SUV", "Luxury", "With Chauffeur"], available: true, cities,
    dailyRate: 38000, weeklyRate: 239400, monthlyRate: 889200, chauffeurAddonPerDay: 6500, securityDeposit: 90000,
    seats: 7, transmission: "Automatic", fuelType: "Diesel", engine: "2.8L Turbo Diesel", luggageBags: 5, ac: true, year: 2024,
    serviceModes: ["Self-Drive", "With Chauffeur"], mileageLimit: "250 km/day included", insurance: "Comprehensive Fleet Coverage", highlights: ["Full-time 4WD", "Three-row seating", "Touring comfort"], images: gallery(""),
  },
  {
    id: "hiace-executive", name: "Toyota Hiace Executive", tagline: "Room for the whole team, and the details.", category: "CARGO & UTILITY", filterTags: ["Cargo & Utility", "With Chauffeur"], available: true, cities,
    dailyRate: 22000, weeklyRate: 138600, monthlyRate: 514800, chauffeurAddonPerDay: 5000, securityDeposit: 50000,
    seats: 12, transmission: "Automatic", fuelType: "Diesel", engine: "2.8L Turbo Diesel", luggageBags: 8, ac: true, year: 2025,
    serviceModes: ["Self-Drive", "With Chauffeur"], mileageLimit: "250 km/day included", insurance: "Comprehensive Fleet Coverage", highlights: ["Executive captain seats", "Rear climate control", "Airport-ready luggage bay"], images: gallery(""),
  },
  {
    id: "hyundai-porter", name: "Hyundai Porter H-100", tagline: "A capable hand for the heavier lift.", category: "CARGO & UTILITY", filterTags: ["Cargo & Utility", "With Chauffeur"], available: true, cities,
    dailyRate: 10500, weeklyRate: 66150, monthlyRate: 245700, chauffeurAddonPerDay: 3500, securityDeposit: 25000,
    seats: 3, transmission: "Manual", fuelType: "Diesel", engine: "2.5L CRDi", luggageBags: 0, ac: true, year: 2024,
    serviceModes: ["Self-Drive", "With Chauffeur"], mileageLimit: "200 km/day included", insurance: "Comprehensive Fleet Coverage", highlights: ["Open cargo bed", "Urban delivery size", "Dispatch support"], images: gallery(""),
  },
];
