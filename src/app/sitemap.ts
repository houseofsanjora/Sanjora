import type { MetadataRoute } from "next";
import {collections,products} from "@/lib/catalog";
export default function sitemap():MetadataRoute.Sitemap{const base=process.env.NEXT_PUBLIC_SITE_URL||"http://localhost:3000";return [{url:base,changeFrequency:"weekly",priority:1},{url:base+"/collections",changeFrequency:"weekly",priority:.8},...collections.map(c=>({url:base+"/collections/"+c.slug,changeFrequency:"weekly" as const,priority:.7})),...products.map(p=>({url:base+"/products/"+p.slug,changeFrequency:"weekly" as const,priority:.6}))];}
