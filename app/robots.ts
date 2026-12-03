import type { MetadataRoute } from "next";
import { abs } from "@/lib/seo";

// /checkout en /bedankt staan op noindex. Ze blijven crawlbaar, zodat Google die noindex ook ziet.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: abs("/sitemap.xml"),
  };
}
