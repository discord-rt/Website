import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

export const dynamic = "force-static";

/** Each page of this site. The docs are on a domain of their own, so they need their own sitemap. */
const paths = ["/"];

export default function sitemap(): MetadataRoute.Sitemap {
  return paths.map((path) => ({ url: new URL(path, SITE_URL).href }));
}
