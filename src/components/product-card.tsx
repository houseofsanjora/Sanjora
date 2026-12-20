import Image from "next/image";
import Link from "next/link";
import type {Product} from "@/lib/catalog";
import {WishlistButton} from "@/components/wishlist-button";
export function ProductCard({product:p}:{product:Product}){return <article className="product-card"><Link href={"/products/"+p.slug} className="product-photo"><Image src={p.image} alt={p.name} fill sizes="(max-width:700px) 75vw, 25vw"/>{p.tag&&<span className="product-tag">{p.tag}</span>}</Link><div className="product-meta"><div><Link href={"/products/"+p.slug} className="product-name">{p.name}</Link><span className="product-price">₹{p.price.toLocaleString("en-IN")}</span></div><WishlistButton product={p}/></div></article>}
