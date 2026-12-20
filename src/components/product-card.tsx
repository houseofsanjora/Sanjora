import Image from "next/image";
import Link from "next/link";
import { Heart } from "lucide-react";
import type {Product} from "@/lib/catalog";
export function ProductCard({product:p}:{product:Product}){return <article className="product-card"><Link href={"/products/"+p.slug} className="product-photo"><Image src={p.image} alt={p.name} fill sizes="(max-width:700px) 75vw, 25vw"/>{p.tag&&<span className="product-tag">{p.tag}</span>}</Link><div className="product-meta"><div><Link href={"/products/"+p.slug} className="product-name">{p.name}</Link><span className="product-price">₹{p.price.toLocaleString("en-IN")}</span></div><button className="wish-button" aria-label={"Add "+p.name+" to wishlist"}><Heart size={18}/></button></div></article>}
