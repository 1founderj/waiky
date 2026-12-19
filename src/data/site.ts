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
  duration?: "day" | "twoDays" | "threeDays" | "halfDay";
  difficulty?: "easy" | "moderate" | "medium" | "demanding" | "technical";
  altitude?: number;
  price?: number;
  priceBefore?: number;
  minimum?: number;
};
export const tours: TourRecord[] = [
  // Montaña
  {
    id: "misti-aguada-blanca",
    category: "montana",
    duration: "twoDays",
    difficulty: "technical",
    altitude: 5825,
    price: 380,
    priceBefore: 400,
    minimum: 4,
  },
  {
    id: "misti-full-day",
    category: "montana",
    duration: "day",
    difficulty: "demanding",
    altitude: 5825,
    price: 380,
    minimum: 4,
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
    priceBefore: 400,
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
    price: 250,
    minimum: 5,
  },
  {
    id: "pichu-pichu-simbral",
    category: "montana",
    duration: "day",
    difficulty: "easy",
    altitude: 5664,
    price: 250,
    minimum: 5,
  },
  {
    id: "pichu-pichu-monte-blanco",
    category: "montana",
    duration: "day",
    difficulty: "medium",
    altitude: 5550,
    price: 250,
    minimum: 5,
  },
  {
    id: "coropuna",
    category: "montana",
    duration: "twoDays",
    difficulty: "technical",
    altitude: 6425,
    price: 950,
    priceBefore: 980,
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
  {
    id: "volcan-ubinas",
    category: "montana",
    duration: "day",
    difficulty: "moderate",
    altitude: 5430,
    price: 250,
    minimum: 5,
  },
  // Aventura
  {
    id: "rafting-rio-chili",
    category: "aventura",
    duration: "halfDay",
    price: 70,
    priceBefore: 80,
  },
  {
    id: "bike-trail",
    category: "aventura",
    duration: "halfDay",
    price: 250,
    minimum: 4,
  },
  {
    id: "escalada-en-roca",
    category: "aventura",
    duration: "halfDay",
    price: 120,
  },
  {
    id: "cuatrimotos-parque-de-las-rocas",
    category: "aventura",
    duration: "halfDay",
    difficulty: "easy",
    price: 95,
  },
  {
    id: "sandboarding-la-joya",
    category: "aventura",
    duration: "halfDay",
    difficulty: "easy",
    price: 160,
    priceBefore: 180,
  },
  // Cultura y naturaleza
  {
    id: "ruta-del-sillar",
    category: "cultura",
    duration: "halfDay",
    price: 45,
  },
  {
    id: "laguna-de-salinas",
    category: "cultura",
    duration: "day",
    price: 85,
  },
  {
    id: "colca-1-dia",
    category: "cultura",
    duration: "day",
    difficulty: "easy",
    price: 85,
  },
  {
    id: "colca-convencional-2-dias",
    category: "cultura",
    duration: "twoDays",
    difficulty: "easy",
    price: 180,
  },
  {
    id: "colca-trekking-2-dias",
    category: "aventura",
    duration: "twoDays",
    difficulty: "demanding",
    price: 250,
  },
  {
    id: "colca-trekking-3-dias",
    category: "aventura",
    duration: "threeDays",
    difficulty: "demanding",
    price: 350,
  },
  {
    id: "campina-arequipa",
    category: "cultura",
    duration: "halfDay",
    difficulty: "easy",
    price: 45,
  },
  {
    id: "catarata-de-pillones",
    category: "cultura",
    duration: "day",
    difficulty: "easy",
    price: 85,
  },
  {
    id: "valle-de-majes",
    category: "cultura",
    duration: "day",
    difficulty: "easy",
    price: 80,
  },
];
export function findTour(id: string) {
  return tours.find((t) => t.id === id);
}
export const featuredIds = ["chachani-2-dias", "coropuna", "mismi"];
