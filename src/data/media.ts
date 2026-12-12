import chachaniCoverUrl from "@/assets/tours/chachani-cover.webp?url";
import chachani1Url from "@/assets/tours/chachani-1.webp?url";
import chachaniPosterUrl from "@/assets/tours/chachani-poster.jpg?url";
import chachaniVideoUrl from "@/assets/tours/chachani-video.mp4?url";
import coropunaCoverUrl from "@/assets/tours/coropuna-cover.webp?url";
import coropuna1Url from "@/assets/tours/coropuna-1.webp?url";
import coropuna2Url from "@/assets/tours/coropuna-2.webp?url";
import coropuna3Url from "@/assets/tours/coropuna-3.webp?url";
import coropuna4Url from "@/assets/tours/coropuna-4.webp?url";
import coropuna5Url from "@/assets/tours/coropuna-5.webp?url";
import coropuna6Url from "@/assets/tours/coropuna-6.webp?url";
import coropunaPosterUrl from "@/assets/tours/coropuna-poster.jpg?url";
import coropunaVideoUrl from "@/assets/tours/coropuna-video.mp4?url";
import homeHeroVideoUrl from "@/assets/tours/home-hero.mp4?url";
import mismiCoverUrl from "@/assets/tours/mismi-cover.webp?url";
import mismi1Url from "@/assets/tours/mismi-1.webp?url";
import mismi2Url from "@/assets/tours/mismi-2.webp?url";
import mismi3Url from "@/assets/tours/mismi-3.webp?url";
import mismi4Url from "@/assets/tours/mismi-4.webp?url";
import mismi5Url from "@/assets/tours/mismi-5.webp?url";
import mismi6Url from "@/assets/tours/mismi-6.webp?url";
import mismiPosterUrl from "@/assets/tours/mismi-poster.jpg?url";
import mismiVideoUrl from "@/assets/tours/mismi-video.mp4?url";
import mistiPosterUrl from "@/assets/tours/misti-poster.jpg?url";
import mistiVideoUrl from "@/assets/tours/misti-video.mp4?url";

export type Photo = { url: string; width: number; height: number };
export type Clip = Photo & { poster: string };
export type TourMedia = { cover?: Photo; gallery?: Photo[]; video?: Clip };
type Asset = { url: string };

const asAsset = (url: string): Asset => ({ url });

const chachaniCover = asAsset(chachaniCoverUrl);
const chachani1 = asAsset(chachani1Url);
const chachaniPoster = asAsset(chachaniPosterUrl);
const chachaniVideo = asAsset(chachaniVideoUrl);
const coropunaCover = asAsset(coropunaCoverUrl);
const coropuna1 = asAsset(coropuna1Url);
const coropuna2 = asAsset(coropuna2Url);
const coropuna3 = asAsset(coropuna3Url);
const coropuna4 = asAsset(coropuna4Url);
const coropuna5 = asAsset(coropuna5Url);
const coropuna6 = asAsset(coropuna6Url);
const coropunaPoster = asAsset(coropunaPosterUrl);
const coropunaVideo = asAsset(coropunaVideoUrl);
const homeHeroVideo = asAsset(homeHeroVideoUrl);
const mismiCover = asAsset(mismiCoverUrl);
const mismi1 = asAsset(mismi1Url);
const mismi2 = asAsset(mismi2Url);
const mismi3 = asAsset(mismi3Url);
const mismi4 = asAsset(mismi4Url);
const mismi5 = asAsset(mismi5Url);
const mismi6 = asAsset(mismi6Url);
const mismiPoster = asAsset(mismiPosterUrl);
const mismiVideo = asAsset(mismiVideoUrl);
const mistiPoster = asAsset(mistiPosterUrl);
const mistiVideo = asAsset(mistiVideoUrl);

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
