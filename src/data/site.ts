export const locales = ["es", "en", "de", "fr"] as const;
export type Locale = (typeof locales)[number];
export const isLocale = (value: string): value is Locale => locales.some((l) => l === value);
export const getLocale = (value?: string): Locale => (value && isLocale(value) ? value : "es");
export const contact = {
  email: "waikyadventours@hotmail.com",
  whatsapp: "51974748986",
  phone: "+51 974 748 986",
  landline: "(054) 215514",
  address: "Calle Santa Marta 101, Cercado, Arequipa, Perú",
  facebook: "https://www.facebook.com/waikyadventoursadvisor",
  instagram: "https://www.instagram.com/waiky_adventoursaqp/",
  tiktok: "https://www.tiktok.com/@waikyadventours",
};
export type Category = "montana" | "aventura" | "cultura";
export const categories: Category[] = ["montana", "aventura", "cultura"];
export type TourRecord = {
  id: string;
  category: Category;
  duration?: "day" | "twoDays" | "halfDay";
  difficulty?: "easy" | "moderate" | "medium" | "demanding" | "technical";
  altitude?: number;
  price?: number;
  minimum?: number;
};
export const tours: TourRecord[] = [
  {
    id: "misti-aguada-blanca",
    category: "montana",
    duration: "twoDays",
    difficulty: "technical",
    altitude: 5825,
    price: 400,
    minimum: 4,
  },
  {
    id: "misti-full-day",
    category: "montana",
    duration: "day",
    difficulty: "demanding",
    altitude: 5825,
  },
  {
    id: "misti-chiguata",
    category: "montana",
    duration: "twoDays",
    difficulty: "moderate",
    price: 380,
    minimum: 4,
  },
  {
    id: "chachani-1-dia",
    category: "montana",
    duration: "day",
    difficulty: "demanding",
    altitude: 6075,
    price: 380,
    minimum: 4,
  },
  {
    id: "chachani-2-dias",
    category: "montana",
    duration: "twoDays",
    difficulty: "demanding",
    altitude: 6075,
    price: 400,
    minimum: 4,
  },
  {
    id: "pichu-pichu-coronado",
    category: "montana",
    duration: "day",
    difficulty: "demanding",
    altitude: 5664,
  },
  {
    id: "pichu-pichu-simbral",
    category: "montana",
    duration: "day",
    difficulty: "easy",
    altitude: 5664,
  },
  {
    id: "pichu-pichu-monte-blanco",
    category: "montana",
    duration: "day",
    difficulty: "medium",
    altitude: 5550,
  },
  {
    id: "coropuna",
    category: "montana",
    duration: "twoDays",
    difficulty: "technical",
    altitude: 6425,
    price: 980,
    minimum: 4,
  },
  {
    id: "ampato",
    category: "montana",
    duration: "twoDays",
    difficulty: "technical",
    altitude: 6318,
  },
  {
    id: "hualca-hualca",
    category: "montana",
    duration: "twoDays",
    difficulty: "technical",
    altitude: 6025,
  },
  // Mismi is a visit to the Carhuasanta headwaters: altitude is the highest point reached, not the summit.
  { id: "mismi", category: "montana", duration: "day", difficulty: "moderate", altitude: 5160 },
  { id: "ruta-del-sillar", category: "cultura", duration: "halfDay" },
  { id: "laguna-de-salinas", category: "cultura", duration: "day" },
  { id: "rafting-rio-chili", category: "aventura", duration: "halfDay" },
  { id: "bike-trail", category: "aventura", duration: "halfDay" },
  { id: "escalada-en-roca", category: "aventura", duration: "halfDay" },
];
export function findTour(id: string) {
  return tours.find((t) => t.id === id);
}
export const featuredIds = ["chachani-2-dias", "coropuna", "mismi"];
