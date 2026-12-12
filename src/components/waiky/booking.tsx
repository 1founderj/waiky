import { useState, type FormEvent } from "react";
import { MessageCircle, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { dictionary } from "@/data/i18n";
import { whatsappLink } from "@/data/whatsapp";
import type { Locale } from "@/data/site";
export function BookingForm({ locale, subject }: { locale: Locale; subject: string }) {
  const t = dictionary(locale).ui;
  const [name, setName] = useState("");
  const [country, setCountry] = useState("");
  const [date, setDate] = useState("");
  const [adults, setAdults] = useState("1");
  const [children, setChildren] = useState("0");
  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const url = whatsappLink(locale, {
      subject,
      name,
      country,
      date,
      adults: Number(adults),
      children: Number(children),
    });
    window.open(url, "_blank", "noopener,noreferrer");
  }
  return (
    <form onSubmit={submit} className="booking-form">
      <div className="booking-heading">
        <MessageCircle />
        <h3>{t.formTitle}</h3>
      </div>
      <p className="booking-description">{t.formDesc}</p>
      <label>
        {t.name} <span>({t.optional})</span>
        <Input
          autoComplete="name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          maxLength={120}
        />
      </label>
      <div className="form-pair">
        <label>
          {t.country} <span>({t.optional})</span>
          <Input
            autoComplete="country-name"
            value={country}
            onChange={(e) => setCountry(e.target.value)}
            maxLength={80}
          />
        </label>
        <label>
          {t.date}
          <Input type="date" value={date} onChange={(e) => setDate(e.target.value)} />
        </label>
      </div>
      <div className="form-pair">
        <label>
          {t.adults}
          <Input
            type="number"
            min="1"
            step="1"
            required
            value={adults}
            onChange={(e) => setAdults(e.target.value)}
          />
        </label>
        <label>
          {t.children}
          <Input
            type="number"
            min="0"
            step="1"
            required
            value={children}
            onChange={(e) => setChildren(e.target.value)}
          />
        </label>
      </div>
      <Button type="submit" className="action-button w-full">
        <MessageCircle />
        {t.send}
        <ArrowUpRight />
      </Button>
      <p className="request-note">{t.requestNote}</p>
    </form>
  );
}
