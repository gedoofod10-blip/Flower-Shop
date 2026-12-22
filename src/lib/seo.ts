import { store } from "../data/store";
import type { Product } from "../data/products";
import { categories } from "../data/products";
import { effectivePrice } from "./catalog";

/** مسار الموقع الكامل (يعمل مع HashRouter) */
export function siteBase(): string {
  if (store.siteUrl) return store.siteUrl.replace(/\/$/, "");
  return `${window.location.origin}${window.location.pathname}`.replace(/\/$/, "");
}

export function absoluteUrl(path: string): string {
  return `${siteBase()}#${path.startsWith("/") ? path : `/${path}`}`;
}

/** Structured data: نشاط محلي من نوع Florist */
export function businessSchema() {
  const sameAs = Object.values(store.social).filter(Boolean);
  return {
    "@context": "https://schema.org",
    "@type": "Florist",
    name: store.name,
    description: store.descriptionAr,
    image: store.seo.ogImage,
    telephone: store.phoneTel,
    url: siteBase(),
    hasMap: store.mapsUrl,
    priceRange: "$$",
    currenciesAccepted: store.currency.code,
    paymentAccepted: "Cash",
    address: {
      "@type": "PostalAddress",
      streetAddress: `${store.address.streetAr}، ${store.address.landmarkAr}`,
      addressLocality: store.address.districtAr,
      addressRegion: store.address.cityAr,
      addressCountry: store.address.postalCountryCode,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: store.coordinates.lat,
      longitude: store.coordinates.lng,
    },
    areaServed: ["الدقي", "الجيزة", "القاهرة"],
    ...(sameAs.length ? { sameAs } : {}),
  };
}

/** Structured data للمنتج */
export function productSchema(p: Product, path: string) {
  const price = effectivePrice(p);
  const category = categories.find((c) => c.id === p.category);
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: p.nameAr,
    description: p.shortDescriptionAr,
    image: p.images,
    category: category?.nameEn,
    brand: { "@type": "Brand", name: store.name },
    url: absoluteUrl(path),
    offers: {
      "@type": "Offer",
      url: absoluteUrl(path),
      priceCurrency: store.currency.code,
      price: price ?? undefined,
      availability: p.inStock
        ? "https://schema.org/InStock"
        : "https://schema.org/OutOfStock",
      itemCondition: "https://schema.org/NewCondition",
      seller: { "@type": "Organization", name: store.name },
    },
  };
}

/** Breadcrumb للمنتج */
export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: absoluteUrl(it.path),
    })),
  };
}
