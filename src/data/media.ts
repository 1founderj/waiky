import chachaniCover from "@/assets/tours/chachani-cover.webp.asset.json";
import chachani1 from "@/assets/tours/chachani-1.webp.asset.json";
import chachaniPoster from "@/assets/tours/chachani-poster.jpg.asset.json";
import chachaniVideo from "@/assets/tours/chachani-video.mp4.asset.json";
import coropunaCover from "@/assets/tours/coropuna-cover.webp.asset.json";
import coropuna1 from "@/assets/tours/coropuna-1.webp.asset.json";
import coropuna2 from "@/assets/tours/coropuna-2.webp.asset.json";
import coropuna3 from "@/assets/tours/coropuna-3.webp.asset.json";
import coropuna4 from "@/assets/tours/coropuna-4.webp.asset.json";
import coropuna5 from "@/assets/tours/coropuna-5.webp.asset.json";
import coropuna6 from "@/assets/tours/coropuna-6.webp.asset.json";
import coropunaPoster from "@/assets/tours/coropuna-poster.jpg.asset.json";
import coropunaVideo from "@/assets/tours/coropuna-video.mp4.asset.json";
import homeHeroVideo from "@/assets/tours/home-hero.mp4.asset.json";
import mismiCover from "@/assets/tours/mismi-cover.webp.asset.json";
import mismi1 from "@/assets/tours/mismi-1.webp.asset.json";
import mismi2 from "@/assets/tours/mismi-2.webp.asset.json";
import mismi3 from "@/assets/tours/mismi-3.webp.asset.json";
import mismi4 from "@/assets/tours/mismi-4.webp.asset.json";
import mismi5 from "@/assets/tours/mismi-5.webp.asset.json";
import mismi6 from "@/assets/tours/mismi-6.webp.asset.json";
import mismiPoster from "@/assets/tours/mismi-poster.jpg.asset.json";
import mismiVideo from "@/assets/tours/mismi-video.mp4.asset.json";
import mistiPoster from "@/assets/tours/misti-poster.jpg.asset.json";
import mistiVideo from "@/assets/tours/misti-video.mp4.asset.json";

export type Photo = { url: string; width: number; height: number };
export type Clip = Photo & { poster: string };
export type TourMedia = { cover?: Photo; gallery?: Photo[]; video?: Clip };
type Asset = { url: string };
const photo = (asset: Asset, width: number, height: number): Photo => ({
  url: asset.url,
  width,
  height,
});
const clip = (asset: Asset, poster: Asset, width: number, height: number): Clip => ({
  url: asset.url,
  poster: poster.url,
  width,
  height,
});
const landscape = (asset: Asset) => photo(asset, 1280, 960);
const portrait = (asset: Asset) => photo(asset, 960, 1280);
const chachani = photo(chachaniCover, 1600, 1200);

/** Original Waiky photos and videos, keyed by tour id. Tours without an entry show a placeholder. */
export const tourMedia: Record<string, TourMedia> = {
  "misti-aguada-blanca": { video: clip(mistiVideo, mistiPoster, 720, 1280) },
  "chachani-1-dia": { cover: chachani },
  "chachani-2-dias": {
    cover: chachani,
    gallery: [photo(chachani1, 1600, 900)],
    video: clip(chachaniVideo, chachaniPoster, 720, 1280),
  },
  coropuna: {
    cover: photo(coropunaCover, 1920, 1080),
    gallery: [coropuna1, coropuna2, coropuna3, coropuna4, coropuna5, coropuna6].map(portrait),
    video: clip(coropunaVideo, coropunaPoster, 1280, 720),
  },
  mismi: {
    cover: landscape(mismiCover),
    gallery: [mismi1, mismi2, mismi3, mismi4, mismi5, mismi6].map(landscape),
    video: clip(mismiVideo, mismiPoster, 464, 832),
  },
};
export const homeHero = clip(homeHeroVideo, coropunaCover, 1920, 1080);
