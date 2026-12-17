import { useEffect, useMemo, useState } from "react";
import {
  ArrowUpRight,
  ArrowRight,
  MapPin,
  Search,
  Clock3,
  Mountain,
  Check,
  Minus,
  Mail,
  Phone,
  Compass,
  MoveUpRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { dictionary } from "@/data/i18n";
import {
  categories,
  contact,
  featuredIds,
  tours,
  type Category,
  type Locale,
  type TourRecord,
} from "@/data/site";
import {
  PhotoPlaceholder,
  TourPhoto,
  HeroMedia,
  TourCard,
  CategoryLinks,
  CTABand,
  SectionHeading,
  ExploreButton,
  WhatsAppButton,
  CategoryIcon,
} from "./common";
import { PageLink } from "./navigation";
import { BookingForm } from "./booking";
import { trackEvent } from "@/data/analytics";
import { tourMedia } from "@/data/media";
import arequipaPhotoUrl from "@/assets/home/arequipa.webp?url";
import montanaPhotoUrl from "@/assets/home/categoria-montana.webp?url";
import aventuraPhotoUrl from "@/assets/home/categoria-aventura.webp?url";
import culturaPhotoUrl from "@/assets/home/categoria-cultura.webp?url";
import equipoPhotoUrl from "@/assets/home/equipo-waiky.webp?url";
import heroWordmarkUrl from "@/assets/logo/hero-wordmark.png?url";
import heroSunUrl from "@/assets/logo/sol-hero.png?url";
const categoryPhoto: Record<Category, string> = {
  montana: montanaPhotoUrl,
  aventura: aventuraPhotoUrl,
  cultura: culturaPhotoUrl,
};
export function HomePage({ locale }: { locale: Locale }) {
  const d = dictionary(locale);
  return (
    <>
      <section className="home-hero">
        <HeroMedia locale={locale} />
        <div className="hero-grid-lines" aria-hidden="true" />
        <img
          className="hero-sun"
          src={heroSunUrl}
          alt=""
          aria-hidden="true"
          width={623}
          height={629}
        />
        <div className="container-wide hero-content">
          <p className="eyebrow hero-eyebrow">
            <span className="status-dot" />
            {d.content.heroEyebrow}
          </p>
          <h1 className="hero-title">
            <span className="sr-only">Waiky Adventours</span>
            <img
              className="hero-wordmark"
              src={heroWordmarkUrl}
              alt=""
              aria-hidden="true"
              width={947}
              height={312}
              fetchPriority="high"
            />
          </h1>
          <p className="hero-description">{d.content.heroDesc}</p>
          <ExploreButton locale={locale} />
          <div className="hero-side-note" aria-hidden="true">
            <Compass strokeWidth={1} />
            <span>
              WAIKY
              <br />
              AREQUIPA, PERÚ
            </span>
          </div>
        </div>
        <div className="hero-bottom">
          <div className="container-wide">
            <span>
              <MapPin size={15} /> {d.ui.peru}
            </span>
            <span className="hero-bottom-right">
              {d.ui.experiences}
              <ArrowRight size={16} />
            </span>
          </div>
        </div>
      </section>
      <div className="container-wide">
        <CategoryLinks locale={locale} />
      </div>
      <section className="section-space container-wide">
        <SectionHeading
          eyebrow={d.content.featuredEyebrow}
          title={d.content.featuredTitle}
          description={d.content.featuredDesc}
        >
          <Button asChild variant="outline" className="outline-action">
            <PageLink locale={locale} page="experiences">
              {d.ui.allTours}
              <ArrowUpRight />
            </PageLink>
          </Button>
        </SectionHeading>
        <div className="tour-grid">
          {featuredIds.map((id, i) => {
            const tour = tours.find((t) => t.id === id);
            return tour ? <TourCard key={id} locale={locale} tour={tour} index={i} /> : null;
          })}
        </div>
      </section>
      <section className="destination-band">
        <div className="container-wide destination-layout">
          <div className="destination-copy">
            <p className="eyebrow">{d.ui.destinations}</p>
            <h2>{d.content.destinationTitle}</h2>
            <p>{d.content.destinationDesc}</p>
            <Button asChild variant="outline" className="outline-action">
              <PageLink locale={locale} page="destination" slug="arequipa">
                {d.content.discoverArequipa}
                <ArrowUpRight />
              </PageLink>
            </Button>
          </div>
          <img
            src={arequipaPhotoUrl}
            alt={d.pages.destinations.title}
            className="destination-photo"
            width={1344}
            height={756}
            loading="lazy"
            decoding="async"
          />
        </div>
      </section>
      <section className="section-space container-wide">
        <SectionHeading eyebrow={d.ui.experiences} title={d.content.categoryTitle} />
        <div className="experience-grid">
          {categories.map((c) => (
            <PageLink locale={locale} page="category" slug={c} key={c} className="experience-item">
              <img
                src={categoryPhoto[c]}
                alt={d.categories[c].name}
                className={`experience-photo experience-photo-${c}`}
                width={1344}
                height={756}
                loading="lazy"
                decoding="async"
              />
              <div className="experience-label">
                <CategoryIcon category={c} />
                <h3>{d.categories[c].name}</h3>
                <ArrowUpRight />
              </div>
              <p>{d.categories[c].description}</p>
            </PageLink>
          ))}
        </div>
      </section>
      <section className="about-band">
        <div className="container-wide about-preview">
          <div>
            <p className="eyebrow">{d.content.localEyebrow}</p>
            <h2>{d.content.localTitle}</h2>
          </div>
          <div>
            <p>{d.content.aboutBody}</p>
            <div className="trust-row">
              <span>
                <Mountain />
                {d.content.guides}
              </span>
              <span>
                <Compass />
                {d.content.personal}
              </span>
            </div>
            <PageLink locale={locale} page="about" className="text-link">
              {d.ui.about}
              <ArrowUpRight />
            </PageLink>
          </div>
        </div>
      </section>
      <CTABand locale={locale} />
    </>
  );
}
export function PageIntro({
  locale,
  title,
  description,
  eyebrow,
}: {
  locale: Locale;
  title: string;
  description: string;
  eyebrow?: string;
}) {
  const d = dictionary(locale);
  return (
    <section className="page-intro">
      <div className="container-wide">
        <div className="breadcrumbs">
          <PageLink locale={locale} page="home">
            {d.ui.home}
          </PageLink>
          <span>/</span>
          <span>{eyebrow ?? title}</span>
        </div>
        <p className="eyebrow">{eyebrow ?? "WAIKY ADVENTOURS"}</p>
        <h1>{title}</h1>
        <p className="intro-description">{description}</p>
      </div>
    </section>
  );
}
export function Catalog({ locale, category }: { locale: Locale; category?: Category }) {
  const d = dictionary(locale);
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState(category ?? "all");
  const [duration, setDuration] = useState("all");
  const [difficulty, setDifficulty] = useState("all");
  const filtered = useMemo(
    () =>
      tours.filter((t) => {
        const text = d.tours[t.id];
        return (
          text &&
          (selected === "all" || t.category === selected) &&
          (duration === "all" || t.duration === duration) &&
          (difficulty === "all" || t.difficulty === difficulty) &&
          `${text.name} ${text.description}`
            .toLocaleLowerCase(locale)
            .includes(search.toLocaleLowerCase(locale))
        );
      }),
    [d, selected, duration, difficulty, search, locale],
  );
  const reset = () => {
    setSearch("");
    setSelected(category ?? "all");
    setDuration("all");
    setDifficulty("all");
  };
  useEffect(() => {
    if (search || selected !== "all" || duration !== "all" || difficulty !== "all")
      trackEvent({
        event: "filter_change",
        locale,
        ...(categories.some((c) => c === selected) ? { category: selected } : {}),
      });
  }, [locale, search, selected, duration, difficulty]);
  return (
    <div className="catalog">
      <div className="catalog-toolbar">
        <div className="catalog-search">
          <Search size={18} />
          <Input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            aria-label={d.ui.search}
            placeholder={d.ui.search}
          />
        </div>
        <label className="catalog-select">
          <Clock3 size={16} />
          <span className="sr-only">{d.ui.duration}</span>
          <select
            aria-label={d.ui.duration}
            value={duration}
            onChange={(e) => setDuration(e.target.value)}
          >
            <option value="all">{d.ui.allDurations}</option>
            {(["halfDay", "day", "twoDays", "threeDays"] as const).map((v) => (
              <option value={v} key={v}>
                {d.ui[v]}
              </option>
            ))}
          </select>
        </label>
        <label className="catalog-select">
          <Mountain size={16} />
          <span className="sr-only">{d.ui.difficulty}</span>
          <select
            aria-label={d.ui.difficulty}
            value={difficulty}
            onChange={(e) => setDifficulty(e.target.value)}
          >
            <option value="all">{d.ui.allDifficulties}</option>
            {(["easy", "moderate", "medium", "demanding", "technical"] as const).map((v) => (
              <option value={v} key={v}>
                {d.ui[v]}
              </option>
            ))}
          </select>
        </label>
      </div>
      {!category && (
        <div className="filter-tabs">
          <Button
            variant="ghost"
            className={selected === "all" ? "filter-active" : ""}
            onClick={() => setSelected("all")}
          >
            {d.ui.all}
          </Button>
          {categories.map((c) => (
            <Button
              key={c}
              variant="ghost"
              className={selected === c ? "filter-active" : ""}
              onClick={() => setSelected(c)}
            >
              <CategoryIcon category={c} />
              {d.categories[c].name}
            </Button>
          ))}
        </div>
      )}
      <p className="results-count" aria-live="polite">
        {filtered.length} {d.ui.results}
      </p>
      {filtered.length ? (
        <div className="tour-grid">
          {filtered.map((tour, i) => (
            <TourCard key={tour.id} locale={locale} tour={tour} index={i} />
          ))}
        </div>
      ) : (
        <div className="empty-results">
          <Search />
          <p>{d.ui.empty}</p>
          <Button variant="outline" onClick={reset}>
            {d.ui.clear}
          </Button>
        </div>
      )}
    </div>
  );
}
export function ExperiencesPage({ locale, category }: { locale: Locale; category?: Category }) {
  const d = dictionary(locale);
  const page = category ? d.categories[category] : d.pages.experiences;
  return (
    <>
      <PageIntro
        locale={locale}
        title={page.title}
        description={page.description}
        eyebrow={category ? d.categories[category].name : d.ui.experiences}
      />
      <section className="container-wide catalog-section">
        <Catalog
          key={`${locale}-${category ?? "all"}`}
          locale={locale}
          {...(category ? { category } : {})}
        />
      </section>
      <CTABand locale={locale} />
    </>
  );
}
export function DestinationsPage({ locale, detail = false }: { locale: Locale; detail?: boolean }) {
  const d = dictionary(locale);
  return (
    <>
      <PageIntro
        locale={locale}
        title={detail ? "Arequipa" : d.pages.destinations.title}
        description={d.content.destinationDesc}
        eyebrow={d.ui.destinations}
      />
      <div className="container-wide">
        <PhotoPlaceholder locale={locale} className="wide-photo" index="AREQUIPA · PERÚ" />
        {detail ? (
          <section className="catalog-section">
            <SectionHeading eyebrow={d.ui.catalog} title={d.pages.experiences.title} />
            <Catalog locale={locale} />
          </section>
        ) : (
          <section className="destination-summary">
            <div>
              <span className="eyebrow">PERÚ / 01</span>
              <h2>Arequipa</h2>
            </div>
            <div>
              <p>{d.content.destinationDesc}</p>
              <Button asChild className="action-button">
                <PageLink locale={locale} page="destination" slug="arequipa">
                  {d.content.discoverArequipa}
                  <ArrowUpRight />
                </PageLink>
              </Button>
            </div>
          </section>
        )}
      </div>
      <CTABand locale={locale} />
    </>
  );
}
function ListBlock({
  title,
  items,
  include = false,
}: {
  title: string;
  items: string[];
  include?: boolean;
}) {
  return items.length ? (
    <section className="detail-list">
      <h2>{title}</h2>
      <ul>
        {items.map((item) => (
          <li key={item}>
            {include ? <Check /> : <Minus />}
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </section>
  ) : null;
}
export function TourPage({ locale, tour }: { locale: Locale; tour: TourRecord }) {
  const d = dictionary(locale);
  const text = d.tours[tour.id];
  if (!text) return null;
  const media = tourMedia[tour.id];
  const dayLabels: string[] =
    tour.duration === "twoDays"
      ? [d.ui.day1, d.ui.day2]
      : tour.duration === "threeDays"
        ? [d.ui.day1, d.ui.day2, d.ui.day3]
        : [];
  const related = tours.filter((t) => t.category === tour.category && t.id !== tour.id).slice(0, 3);
  return (
    <>
      <section className="tour-intro">
        <div className="container-wide">
          <div className="breadcrumbs">
            <PageLink locale={locale} page="home">
              {d.ui.home}
            </PageLink>
            <span>/</span>
            <PageLink locale={locale} page="category" slug={tour.category}>
              {d.categories[tour.category].name}
            </PageLink>
            <span>/</span>
            <span>{text.name}</span>
          </div>
          <div className="tour-title-row">
            <div>
              <p className="eyebrow">
                <CategoryIcon category={tour.category} /> {d.categories[tour.category].name}
              </p>
              <h1>{text.name}</h1>
            </div>
            <span className="tour-location">
              <MapPin />
              {d.ui.peru}
            </span>
          </div>
          <TourPhoto
            locale={locale}
            tour={tour}
            alt={text.name}
            className="tour-cover"
            index="WAIKY ADVENTOURS / AREQUIPA"
            priority
          />
        </div>
      </section>
      <div className="container-wide tour-detail-layout">
        <div className="tour-detail-main">
          <div className="tour-facts">
            {tour.duration && (
              <div>
                <Clock3 />
                <span>
                  {d.ui.duration}
                  <strong>{d.ui[tour.duration]}</strong>
                </span>
              </div>
            )}
            {tour.altitude && (
              <div>
                <Mountain />
                <span>
                  {d.ui.altitude}
                  <strong>{tour.altitude.toLocaleString(locale)} m</strong>
                </span>
              </div>
            )}
            {tour.difficulty && (
              <div>
                <MoveUpRight />
                <span>
                  {d.ui.difficulty}
                  <strong>{d.ui[tour.difficulty]}</strong>
                </span>
              </div>
            )}
          </div>
          <p className="tour-description">{text.description}</p>
          {text.itinerary.length > 0 && (
            <section className="itinerary">
              <h2>{d.ui.itinerary}</h2>
              {text.itinerary.map((step, i) => (
                <div className="itinerary-step" key={step}>
                  <span>{String(i + 1).padStart(2, "0")}</span>
                  <div>
                    {dayLabels[i] ? <h3>{dayLabels[i]}</h3> : null}
                    <p>{step}</p>
                  </div>
                </div>
              ))}
            </section>
          )}
          <div className="detail-lists-grid">
            <ListBlock title={d.ui.includes} items={text.includes} include />
            <ListBlock title={d.ui.excludes} items={text.excludes} />
          </div>
          <ListBlock title={d.ui.bring} items={text.bring} />
          {(text.note || tour.category === "montana") && (
            <section className="important-note">
              <Compass />
              <div>
                <h3>{d.ui.important}</h3>
                <p>{text.note || d.content.mountainNote}</p>
              </div>
            </section>
          )}
          {media?.gallery && media.gallery.length > 0 && (
            <section className="tour-gallery">
              <h2>{d.ui.gallery}</h2>
              <div className="tour-gallery-grid">
                {media.gallery.map((p, i) => (
                  <img
                    key={p.url}
                    src={p.url}
                    alt={`${text.name} · ${i + 1}`}
                    width={p.width}
                    height={p.height}
                    loading="lazy"
                  />
                ))}
              </div>
            </section>
          )}
          {media?.video && (
            <section className="tour-video">
              <h2>{d.ui.video}</h2>
              <video
                controls
                playsInline
                preload="none"
                poster={media.video.poster}
                width={media.video.width}
                height={media.video.height}
                aria-label={`${d.ui.video}: ${text.name}`}
                className={media.video.height > media.video.width ? "is-portrait" : ""}
                style={{ aspectRatio: `${media.video.width} / ${media.video.height}` }}
              >
                <source src={media.video.url} type="video/mp4" />
              </video>
            </section>
          )}
        </div>
        <aside className="tour-booking">
          <div className="booking-price">
            {tour.price ? (
              <>
                <span className="price-number">S/ {tour.price}</span>
                <span>{d.ui.perPerson}</span>
                {tour.priceBefore ? (
                  <p className="price-before">
                    {d.ui.before} <s>S/ {tour.priceBefore}</s>
                  </p>
                ) : null}
                {tour.minimum ? (
                  <p>{d.ui.minimum.replace("{count}", String(tour.minimum))}</p>
                ) : null}
              </>
            ) : (
              <h3>{d.ui.onRequest}</h3>
            )}
          </div>
          <BookingForm locale={locale} subject={text.name} />
        </aside>
      </div>
      {related.length > 0 && (
        <section className="section-space container-wide">
          <SectionHeading eyebrow={d.ui.experiences} title={d.ui.related} />
          <div className="tour-grid">
            {related.map((t, i) => (
              <TourCard key={t.id} locale={locale} tour={t} index={i} />
            ))}
          </div>
        </section>
      )}
      <CTABand locale={locale} />
    </>
  );
}
export function AboutPage({ locale }: { locale: Locale }) {
  const d = dictionary(locale);
  return (
    <>
      <PageIntro
        locale={locale}
        title={d.pages.about.title}
        description={d.pages.about.description}
        eyebrow={d.ui.about}
      />
      <section className="container-wide about-page-layout">
        <img
          src={equipoPhotoUrl}
          alt={d.ui.aboutPhoto}
          className="about-photo"
          width={1088}
          height={925}
          loading="lazy"
          decoding="async"
        />
        <div className="editorial-copy">
          <p className="eyebrow">{d.content.localEyebrow}</p>
          <h2>{d.content.localTitle}</h2>
          <p>{d.content.aboutBody}</p>
          <div className="about-values">
            {[d.content.guides, d.content.personal, d.content.localRoutes].map((v) => (
              <span key={v}>
                <Check />
                {v}
              </span>
            ))}
          </div>
        </div>
      </section>
      <section className="mission-band">
        <div className="container-wide mission-grid">
          <div>
            <span className="eyebrow">01 / WAIKY</span>
            <h2>{d.content.mission}</h2>
            <p>{d.content.missionBody}</p>
          </div>
          <div>
            <span className="eyebrow">02 / WAIKY</span>
            <h2>{d.content.vision}</h2>
            <p>{d.content.visionBody}</p>
          </div>
        </div>
      </section>
      <CTABand locale={locale} />
    </>
  );
}
export function SchoolsPage({ locale }: { locale: Locale }) {
  const d = dictionary(locale);
  return (
    <>
      <PageIntro
        locale={locale}
        title={d.pages.schools.title}
        description={d.pages.schools.description}
        eyebrow={d.ui.schools}
      />
      <div className="container-wide">
        <PhotoPlaceholder locale={locale} className="wide-photo" index="WAIKY / VIAJES" />
        <section className="school-layout">
          <div>
            <p className="school-description">{d.content.schoolBody}</p>
            {(["schoolPlanning", "schoolSupport", "schoolAdvance"] as const).map((k, i) => (
              <section className="school-point" key={k}>
                <span>0{i + 1}</span>
                <div>
                  <h2>{d.content[k]}</h2>
                  <p>{d.content[`${k}Body`]}</p>
                </div>
              </section>
            ))}
          </div>
          <aside className="school-inquiry">
            <BookingForm locale={locale} subject={d.ui.schoolsSubject} />
          </aside>
        </section>
      </div>
      <CTABand locale={locale} />
    </>
  );
}
export function ContactPage({ locale }: { locale: Locale }) {
  const d = dictionary(locale);
  return (
    <>
      <PageIntro
        locale={locale}
        title={d.pages.contact.title}
        description={d.pages.contact.description}
        eyebrow={d.ui.contact}
      />
      <section className="container-wide contact-layout">
        <div className="contact-details">
          <p className="eyebrow">AREQUIPA · PERÚ</p>
          <h2>{d.ui.office}</h2>
          <div className="contact-item">
            <MapPin />
            <div>
              <h3>{d.ui.location}</h3>
              <p>{contact.address}</p>
              <a
                className="text-link"
                href="https://www.google.com/maps/search/?api=1&query=Calle+Santa+Marta+101+Arequipa+Peru"
                target="_blank"
                rel="noopener noreferrer"
              >
                {d.ui.map}
                <ArrowUpRight />
              </a>
            </div>
          </div>
          <div className="contact-item">
            <Mail />
            <div>
              <h3>{d.ui.email}</h3>
              <a href={`mailto:${contact.email}`}>{contact.email}</a>
            </div>
          </div>
          <div className="contact-item">
            <Phone />
            <div>
              <h3>{d.ui.phone}</h3>
              <a href="tel:+5154215514">{contact.landline}</a>
              <p>{contact.phone}</p>
            </div>
          </div>
          <div className="contact-item">
            <Compass />
            <div>
              <h3>{d.ui.social}</h3>
              <div className="contact-social-links">
                <a href={contact.instagram} target="_blank" rel="noopener noreferrer">
                  Instagram
                  <ArrowUpRight />
                </a>
                <a href={contact.facebook} target="_blank" rel="noopener noreferrer">
                  Facebook
                  <ArrowUpRight />
                </a>
                <a href={contact.tiktok} target="_blank" rel="noopener noreferrer">
                  TikTok
                  <ArrowUpRight />
                </a>
              </div>
            </div>
          </div>
        </div>
        <BookingForm locale={locale} subject={d.ui.contactSubject} />
      </section>
      <CTABand locale={locale} />
    </>
  );
}
export function LegalPage({ locale }: { locale: Locale }) {
  const d = dictionary(locale);
  const legal = d.legal;
  return (
    <>
      <PageIntro
        locale={locale}
        title={legal.title}
        description={legal.intro}
        eyebrow={legal.eyebrow}
      />
      <section className="container-wide legal-page">
        <p className="legal-updated">{legal.updated}</p>
        {legal.sections.map((section, i) => (
          <article className="legal-section" key={section.title}>
            <span className="legal-index">{String(i + 1).padStart(2, "0")}</span>
            <div>
              <h2>{section.title}</h2>
              {section.body.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </article>
        ))}
        <section className="legal-contact">
          <h2>{d.ui.contact}</h2>
          <p>{contact.address}</p>
          <p>
            <a href={`mailto:${contact.email}`}>{contact.email}</a>
            {" · "}
            <a href={`tel:${contact.phone.replace(/\s/g, "")}`}>{contact.phone}</a>
          </p>
        </section>
      </section>
      <CTABand locale={locale} />
    </>
  );
}
