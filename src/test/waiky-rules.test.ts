import { describe, expect, it } from "vitest";
import { contact, findTour, locales, tours } from "@/data/site";
import { dictionary } from "@/data/i18n";
import { whatsappLink } from "@/data/whatsapp";
describe("Approved public pricing", () => {
  for (const [id, amount, before] of [
    ["misti-aguada-blanca", 380, 400],
    ["misti-chiguata", 380, undefined],
    ["chachani-1-dia", 380, 400],
    ["chachani-2-dias", 400, undefined],
    ["coropuna", 950, 980],
    ["misti-full-day", 380, undefined],
    ["pichu-pichu-coronado", 250, undefined],
    ["pichu-pichu-simbral", 250, undefined],
    ["pichu-pichu-monte-blanco", 250, undefined],
    ["rafting-rio-chili", 70, 80],
    ["bike-trail", 250, undefined],
    ["escalada-en-roca", 120, undefined],
    ["ruta-del-sillar", 45, undefined],
    ["laguna-de-salinas", 85, undefined],
    ["colca-1-dia", 85, undefined],
    ["colca-convencional-2-dias", 180, undefined],
    ["colca-trekking-2-dias", 250, undefined],
    ["colca-trekking-3-dias", 350, undefined],
    ["campina-arequipa", 45, undefined],
    ["catarata-de-pillones", 85, undefined],
    ["valle-de-majes", 80, undefined],
    ["cuatrimotos-parque-de-las-rocas", 95, undefined],
    ["sandboarding-la-joya", 160, 180],
    ["volcan-ubinas", 250, undefined],
  ] as const) {
    it(`${id} costs S/ ${amount} per person`, () => expect(findTour(id)?.price).toBe(amount));
    it(`${id} keeps the previous price ${before ?? "unset"}`, () =>
      expect(findTour(id)?.priceBefore).toBe(before));
  }
  for (const [id, minimum] of [
    ["misti-aguada-blanca", 4],
    ["misti-chiguata", 4],
    ["chachani-1-dia", 4],
    ["chachani-2-dias", 4],
    ["coropuna", 4],
    ["misti-full-day", 4],
    ["bike-trail", 4],
    ["pichu-pichu-coronado", 5],
    ["pichu-pichu-simbral", 5],
    ["pichu-pichu-monte-blanco", 5],
    ["volcan-ubinas", 5],
  ] as const)
    it(`${id} requires ${minimum} passengers`, () => expect(findTour(id)?.minimum).toBe(minimum));
  for (const id of ["ampato", "hualca-hualca", "mismi"])
    it(`${id} has no public price`, () => expect(findTour(id)?.price).toBeUndefined());
  it("publishes the approved contact email", () =>
    expect(contact.email).toBe("waikyadventours@hotmail.com"));
  it("publishes the complete catalogue of programmes", () => expect(tours.length).toBe(27));
  for (const id of ["colca-1-dia", "colca-trekking-3-dias", "sandboarding-la-joya"])
    it(`offers ${id} from the text folder`, () => expect(findTour(id)).toBeDefined());
  for (const id of ["misti-3-dias", "cusco", "puno", "selva"])
    it(`does not offer unconfirmed ${id}`, () => expect(findTour(id)).toBeUndefined());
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
    ["volcan-ubinas", 5430],
  ] as const)
    it(`${id} reaches ${altitude} m`, () => expect(findTour(id)?.altitude).toBe(altitude));
  it("Coropuna is a two-day expedition", () =>
    expect(findTour("coropuna")?.duration).toBe("twoDays"));
  it("Colca trekking 3 days has its own duration", () =>
    expect(findTour("colca-trekking-3-dias")?.duration).toBe("threeDays"));
  it("a previous price is always higher than the current one", () => {
    for (const tour of tours)
      if (tour.priceBefore !== undefined)
        expect(tour.priceBefore, tour.id).toBeGreaterThan(tour.price ?? 0);
  });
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
describe("Legal pages", () => {
  for (const locale of locales) {
    it(`publishes terms and privacy in ${locale}`, () => {
      const legal = dictionary(locale).legal;
      expect(legal.title.length).toBeGreaterThan(3);
      expect(legal.intro.length).toBeGreaterThan(40);
      expect(legal.sections.length).toBe(8);
      for (const section of legal.sections) {
        expect(section.title.length).toBeGreaterThan(3);
        expect(section.body.length).toBeGreaterThan(0);
      }
      expect(dictionary(locale).ui.legal.length).toBeGreaterThan(2);
    });
  }
  it("keeps the same section structure in every language", () => {
    const reference = dictionary("es").legal.sections.map((s) => s.body.length);
    for (const locale of locales)
      expect(dictionary(locale).legal.sections.map((s) => s.body.length)).toEqual(reference);
  });
  it("states the cancellation policy taken from the programmes", () => {
    const text = dictionary("es")
      .legal.sections.map((s) => s.body.join(" "))
      .join(" ");
    expect(text).toContain("70 %");
    expect(text).toContain("Coropuna");
  });
});
describe("Localised catalog integrity", () => {
  for (const locale of locales)
    it(`every available tour has ${locale} data`, () => {
      for (const tour of tours) {
        const text = dictionary(locale).tours[tour.id];
        expect(text?.name.length).toBeGreaterThan(2);
        expect(text?.description.length).toBeGreaterThan(30);
        expect(text?.itinerary.length).toBeGreaterThan(0);
        expect(text?.includes.length).toBeGreaterThan(0);
        expect(text?.bring.length).toBeGreaterThan(0);
        expect(typeof text?.note).toBe("string");
      }
    });
  for (const locale of locales)
    it(`every duration and difficulty has a ${locale} label`, () => {
      const ui = dictionary(locale).ui as Record<string, string | undefined>;
      for (const tour of tours) {
        if (tour.duration) expect(ui[tour.duration], tour.duration).toBeTruthy();
        if (tour.difficulty) expect(ui[tour.difficulty], tour.difficulty).toBeTruthy();
      }
    });
});
