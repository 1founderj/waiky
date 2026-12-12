import { describe, expect, it } from "vitest";
import { contact, findTour, locales, tours } from "@/data/site";
import { dictionary } from "@/data/i18n";
import { whatsappLink } from "@/data/whatsapp";
describe("Approved public pricing", () => {
  for (const [id, amount] of [
    ["misti-aguada-blanca", 400],
    ["misti-chiguata", 380],
    ["chachani-1-dia", 380],
    ["chachani-2-dias", 400],
    ["coropuna", 980],
  ] as const) {
    it(`${id} costs S/ ${amount} per person`, () => expect(findTour(id)?.price).toBe(amount));
    it(`${id} requires four passengers`, () => expect(findTour(id)?.minimum).toBe(4));
  }
  for (const id of ["mismi", "ruta-del-sillar"])
    it(`${id} has no public price`, () => expect(findTour(id)?.price).toBeUndefined());
  it("publishes the approved contact email", () =>
    expect(contact.email).toBe("waikyadventours@hotmail.com"));
  for (const id of ["colca", "sandboarding", "misti-3-dias", "cusco", "puno", "selva"])
    it(`does not offer unconfirmed ${id}`, () => expect(findTour(id)).toBeUndefined());
  for (const id of [
    "misti-full-day",
    "pichu-pichu-coronado",
    "pichu-pichu-simbral",
    "pichu-pichu-monte-blanco",
    "ampato",
  ]) {
    it(`offers ${id} from the 2027 programmes`, () => expect(findTour(id)).toBeDefined());
    it(`${id} has no public price`, () => expect(findTour(id)?.price).toBeUndefined());
  }
  for (const [id, altitude] of [
    ["misti-aguada-blanca", 5825],
    ["misti-full-day", 5825],
    ["chachani-2-dias", 6075],
    ["pichu-pichu-coronado", 5664],
    ["pichu-pichu-simbral", 5664],
    ["pichu-pichu-monte-blanco", 5550],
    ["coropuna", 6425],
    ["ampato", 6318],
    ["hualca-hualca", 6025],
  ] as const)
    it(`${id} reaches ${altitude} m`, () => expect(findTour(id)?.altitude).toBe(altitude));
  it("Coropuna is a two-day expedition", () =>
    expect(findTour("coropuna")?.duration).toBe("twoDays"));
  it("Mismi is a one-day visit that does not reach the 5,597 m summit", () => {
    expect(findTour("mismi")?.duration).toBe("day");
    expect(findTour("mismi")?.altitude).toBe(5160);
  });
  it("Mismi is rated easy to moderate and Monte Blanco moderate, as in their programmes", () => {
    expect(dictionary("es").ui[findTour("mismi")?.difficulty ?? "easy"]).toBe("Fácil a moderada");
    expect(dictionary("es").ui[findTour("pichu-pichu-monte-blanco")?.difficulty ?? "easy"]).toBe(
      "Moderada",
    );
  });
});
describe("WhatsApp inquiries", () => {
  for (const locale of locales) {
    it(`uses the exact wa.me number and encoded ${locale} inquiry`, () => {
      const url = new URL(
        whatsappLink(locale, {
          subject: "Misti · Aguada Blanca",
          name: "Ana & Léa",
          country: "Perú",
          date: "2027-06-12",
          adults: 4,
          children: 0,
        }),
      );
      expect(url.origin + url.pathname).toBe("https://wa.me/51974748986");
      const message = url.searchParams.get("text");
      expect(message).toContain("Misti · Aguada Blanca");
      expect(message).toContain("Ana & Léa");
      expect(message).toContain(`${dictionary(locale).ui.adults}: 4`);
      expect(message).toContain(`${dictionary(locale).ui.children}: 0`);
      expect(message).toContain("2027-06-12");
      expect(message).toContain(dictionary(locale).ui.messageEnd);
    });
  }
  it("includes no optional personal fields unless supplied", () => {
    const message = new URL(whatsappLink("es", { subject: "Consulta general" })).searchParams.get(
      "text",
    );
    expect(message).not.toContain("Nombre:");
    expect(message).not.toContain("País:");
  });
});
describe("Localised catalog integrity", () => {
  for (const locale of locales)
    it(`every available tour has ${locale} data`, () => {
      for (const tour of tours) {
        const text = dictionary(locale).tours[tour.id];
        expect(text?.name.length).toBeGreaterThan(2);
        expect(text?.description.length).toBeGreaterThan(30);
      }
    });
});
