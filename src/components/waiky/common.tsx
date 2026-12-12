import {
  ArrowUpRight,
  Image,
  Mountain,
  Waves,
  Landmark,
  ArrowRight,
  MessageCircle,
  Pause,
  Play,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { dictionary } from "@/data/i18n";
import { whatsappLink } from "@/data/whatsapp";
import { categories, type Category, type Locale, type TourRecord } from "@/data/site";
import { homeHero, tourMedia } from "@/data/media";
import { PageLink } from "./navigation";
export function WhatsAppButton({
  locale,
  subject,
  className = "",
  label,
}: {
  locale: Locale;
  subject?: string;
  className?: string;
  label?: string;
}) {
  const t = dictionary(locale).ui;
  return (
    <Button asChild className={`action-button ${className}`}>
      <a
        href={whatsappLink(locale, { subject: subject ?? t.contactSubject })}
        target="_blank"
        rel="noopener noreferrer"
      >
        <MessageCircle />
        {label ?? t.consult}
        <ArrowUpRight />
      </a>
    </Button>
  );
}
export function PhotoPlaceholder({
  locale,
  className = "",
  index,
  hero = false,
}: {
  locale: Locale;
  className?: string;
  index?: string;
  hero?: boolean;
}) {
  return (
    <div
      role="img"
      aria-label={dictionary(locale).ui.photo}
      className={`photo-placeholder ${hero ? "photo-hero" : ""} ${className}`}
    >
      <span className="photo-corner corner-tl" />
      <span className="photo-corner corner-br" />
      <Image aria-hidden="true" className="photo-symbol" />
      {index && <span className="photo-index">{index}</span>}
    </div>
  );
}
export function TourPhoto({
  locale,
  tour,
  alt,
  className = "",
  index,
  priority = false,
}: {
  locale: Locale;
  tour: TourRecord;
  alt: string;
  className?: string;
  index?: string;
  priority?: boolean;
}) {
  const cover = tourMedia[tour.id]?.cover;
  if (!cover)
    return <PhotoPlaceholder locale={locale} className={className} {...(index ? { index } : {})} />;
  return (
    <img
      src={cover.url}
      alt={alt}
      width={cover.width}
      height={cover.height}
      className={`tour-image ${className}`}
      {...(priority ? { fetchPriority: "high" as const } : { loading: "lazy" as const })}
    />
  );
}
export function HeroMedia({ locale }: { locale: Locale }) {
  const t = dictionary(locale).ui;
  const video = useRef<HTMLVideoElement>(null);
  const [ready, setReady] = useState(false);
  const [playing, setPlaying] = useState(false);
  useEffect(() => {
    const el = video.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    el.src = homeHero.url;
    void el.play().catch(() => undefined);
  }, []);
  const toggle = () => {
    const el = video.current;
    if (!el) return;
    if (!el.getAttribute("src")) el.src = homeHero.url;
    if (el.paused) void el.play().catch(() => undefined);
    else el.pause();
  };
  return (
    <>
      <div className="hero-media" aria-hidden="true">
        <img
          src={homeHero.poster}
          alt=""
          width={homeHero.width}
          height={homeHero.height}
          fetchPriority="high"
        />
        <video
          ref={video}
          muted
          loop
          playsInline
          preload="none"
          tabIndex={-1}
          className={ready ? "is-ready" : ""}
          onPlaying={() => {
            setReady(true);
            setPlaying(true);
          }}
          onPause={() => setPlaying(false)}
        />
      </div>
      <button
        type="button"
        className="hero-video-toggle"
        onClick={toggle}
        aria-label={playing ? t.pauseVideo : t.playVideo}
      >
        {playing ? <Pause /> : <Play />}
      </button>
    </>
  );
}
export function CategoryIcon({
  category,
  className = "",
}: {
  category: Category;
  className?: string;
}) {
  const Icon = category === "montana" ? Mountain : category === "aventura" ? Waves : Landmark;
  return <Icon className={className} strokeWidth={1.3} />;
}
export function TourCard({
  locale,
  tour,
  index = 0,
}: {
  locale: Locale;
  tour: TourRecord;
  index?: number;
}) {
  const d = dictionary(locale);
  const content = d.tours[tour.id];
  if (!content) return null;
  return (
    <article className="tour-card group">
      <PageLink locale={locale} page="tour" slug={tour.id} className="tour-photo-link">
        <TourPhoto
          locale={locale}
          tour={tour}
          alt={content.name}
          index={`0${index + 1}`}
          className="tour-photo"
        />
        <span className="photo-tag">
          <CategoryIcon category={tour.category} />
          {d.categories[tour.category].name}
        </span>
        <span className="tour-photo-arrow">
          <ArrowUpRight />
        </span>
      </PageLink>
      <div className="tour-meta">
        {tour.duration && <span>{d.ui[tour.duration]}</span>}
        <span>AREQUIPA</span>
      </div>
      <PageLink locale={locale} page="tour" slug={tour.id}>
        <h3>{content.name}</h3>
      </PageLink>
      <p className="tour-card-description">{content.description}</p>
      <div className="tour-card-bottom">
        <span>
          {tour.price ? (
            <>
              <strong>S/ {tour.price}</strong> <small>{d.ui.perPerson}</small>
              {tour.priceBefore ? <s className="price-before">S/ {tour.priceBefore}</s> : null}
            </>
          ) : (
            <small>{d.ui.onRequest}</small>
          )}
        </span>
        <PageLink locale={locale} page="tour" slug={tour.id} className="text-link">
          {d.ui.viewTour}
          <ArrowUpRight size={17} />
        </PageLink>
      </div>
      {tour.minimum ? (
        <p className="minimum-text">{d.ui.minimum.replace("{count}", String(tour.minimum))}</p>
      ) : null}
    </article>
  );
}
export function CategoryLinks({ locale }: { locale: Locale }) {
  const d = dictionary(locale);
  return (
    <div className="category-link-grid">
      {categories.map((c, i) => (
        <PageLink locale={locale} page="category" slug={c} key={c} className="category-link">
          <span className="category-number">0{i + 1}</span>
          <CategoryIcon category={c} />
          <span>{d.categories[c].name}</span>
          <ArrowUpRight className="ml-auto" />
        </PageLink>
      ))}
    </div>
  );
}
export function CTABand({ locale }: { locale: Locale }) {
  const d = dictionary(locale);
  return (
    <section className="cta-band">
      <div className="container-wide cta-inner">
        <div>
          <p className="eyebrow">WAIKY ADVENTOURS</p>
          <h2>{d.content.ctaTitle}</h2>
          <p>{d.content.ctaDesc}</p>
        </div>
        <WhatsAppButton locale={locale} />
      </div>
    </section>
  );
}
export function SectionHeading({
  eyebrow,
  title,
  description,
  children,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  children?: React.ReactNode;
}) {
  return (
    <div className="section-heading">
      <div>
        <p className="eyebrow">{eyebrow}</p>
        <h2>{title}</h2>
        {description && <p className="section-description">{description}</p>}
      </div>
      {children}
    </div>
  );
}
export function ExploreButton({ locale }: { locale: Locale }) {
  return (
    <Button asChild className="action-button">
      <PageLink locale={locale} page="experiences">
        {dictionary(locale).ui.explore}
        <ArrowRight />
      </PageLink>
    </Button>
  );
}
