export const WHATSAPP_NUMBER = "94784207818";
/**
 * Private driver and tour day rates, LKR per vehicle per day. Owner-confirmed 2026-12-18:
 * all-inclusive (driver's meals and accommodation, fuel, parking, tolls), no daily km
 * limit, no hidden fees. Keys are shown to visitors in the tour booking forms.
 * TODO(owner): Mini Van (Honda Freed) day rate.
 */
export const tourPricing: Record<string, number> = {
  "Wagon R": 20000,
  Sedan: 25000,
  "KDH Flat Roof": 30000,
  "KDH High Roof": 35000,
};

export const TOUR_RATE_INCLUSIONS = "Driver's meals and accommodation, fuel, parking and expressway tolls included. No daily km limit, no hidden fees.";

export const vehicles = ["Wagonr", "Sedan", "Mini van", "KDH", "KDH High roof"] as const;
export type VehicleType = (typeof vehicles)[number];

export const countries = [
  "Afghanistan",
  "Albania",
  "Algeria",
  "Argentina",
  "Australia",
  "Austria",
  "Bangladesh",
  "Belgium",
  "Brazil",
  "Canada",
  "China",
  "Colombia",
  "Czech Republic",
  "Denmark",
  "Egypt",
  "Finland",
  "France",
  "Germany",
  "Greece",
  "Hungary",
  "India",
  "Indonesia",
  "Iran",
  "Iraq",
  "Ireland",
  "Israel",
  "Italy",
  "Japan",
  "Kenya",
  "Malaysia",
  "Mexico",
  "Netherlands",
  "New Zealand",
  "Nigeria",
  "Norway",
  "Pakistan",
  "Philippines",
  "Poland",
  "Portugal",
  "Romania",
  "Russia",
  "Saudi Arabia",
  "Singapore",
  "South Africa",
  "South Korea",
  "Spain",
  "Sri Lanka",
  "Sweden",
  "Switzerland",
  "Thailand",
  "Turkey",
  "UAE",
  "UK",
  "Ukraine",
  "USA",
  "Vietnam",
];

export function generateWhatsAppURL(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
