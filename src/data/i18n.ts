import es from "@/locales/es.json";
import en from "@/locales/en.json";
import de from "@/locales/de.json";
import fr from "@/locales/fr.json";
import type { Locale } from "./site";
export type TourContent = {
  name: string;
  description: string;
  itinerary: string[];
  includes: string[];
  excludes: string[];
  bring: string[];
  note: string;
};
export type Dictionary = Omit<typeof es, "tours"> & { tours: Record<string, TourContent> };
const dictionaries: Record<Locale, Dictionary> = { es, en, de, fr };
export function dictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}
