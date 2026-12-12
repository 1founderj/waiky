import { dictionary } from "./i18n";
import { contact, type Locale } from "./site";
export type Inquiry = {
  subject: string;
  name?: string;
  country?: string;
  date?: string;
  adults?: number;
  children?: number;
};
export function whatsappLink(locale: Locale, input: Inquiry): string {
  const t = dictionary(locale).ui;
  const lines = [`${t.greeting} ${input.subject}.`];
  if (input.date) lines.push(`${t.date}: ${input.date}`);
  if (input.adults !== undefined) lines.push(`${t.adults}: ${input.adults}`);
  if (input.children !== undefined) lines.push(`${t.children}: ${input.children}`);
  if (input.name?.trim()) lines.push(`${t.name}: ${input.name.trim()}`);
  if (input.country?.trim()) lines.push(`${t.country}: ${input.country.trim()}`);
  lines.push("", t.messageEnd);
  return `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(lines.join("\n"))}`;
}
