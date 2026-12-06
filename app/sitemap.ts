import type { MetadataRoute } from "next";
import { homeUrl, siteUrl } from "./site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [{
    url: homeUrl,
    images: [`${siteUrl}/johnson-oyebode-hd.jpg`],
  }];
}
