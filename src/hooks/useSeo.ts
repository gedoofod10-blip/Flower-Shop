import { useEffect } from "react";
import { store } from "../data/store";
import { absoluteUrl } from "../lib/seo";

interface SeoOptions {
  title: string;
  description: string;
  /** مسار الصفحة داخل التطبيق مثل /shop */
  path?: string;
  image?: string;
  jsonLd?: object | object[];
  type?: "website" | "product";
}

function upsertMeta(attr: "name" | "property", key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

/** يضبط عنوان الصفحة والوصف وOpen Graph وCanonical وStructured Data لكل صفحة */
export function useSeo({ title, description, path = "/", image, jsonLd, type = "website" }: SeoOptions) {
  const ldKey = jsonLd ? JSON.stringify(jsonLd) : "";

  useEffect(() => {
    const url = absoluteUrl(path);
    const img = image ?? store.seo.ogImage;

    document.title = title;
    upsertMeta("name", "description", description);
    upsertMeta("property", "og:title", title);
    upsertMeta("property", "og:description", description);
    upsertMeta("property", "og:type", type);
    upsertMeta("property", "og:url", url);
    upsertMeta("property", "og:image", img);
    upsertMeta("property", "og:site_name", store.name);
    upsertMeta("property", "og:locale", "ar_EG");
    upsertMeta("name", "twitter:card", "summary_large_image");
    upsertMeta("name", "twitter:title", title);
    upsertMeta("name", "twitter:description", description);
    upsertMeta("name", "twitter:image", img);

    let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.rel = "canonical";
      document.head.appendChild(canonical);
    }
    canonical.href = url;

    let script = document.getElementById("page-jsonld") as HTMLScriptElement | null;
    if (ldKey) {
      if (!script) {
        script = document.createElement("script");
        script.type = "application/ld+json";
        script.id = "page-jsonld";
        document.head.appendChild(script);
      }
      script.textContent = ldKey;
    } else if (script) {
      script.remove();
    }
  }, [title, description, path, image, ldKey, type]);
}
