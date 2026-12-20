import Image from "next/image";
import Link from "next/link";
import { ArrowDownRight, ArrowRight, Sparkles } from "lucide-react";
import { products, collections } from "@/lib/catalog";
import { ProductCard } from "@/components/product-card";
export default function Home() {
 return <main>
  <section className="hero">
   <Image src="https://images.unsplash.com/photo-1603006905003-be475563bc59?auto=format&fit=crop&w=2200&q=90" alt="Warm candlelit still life" fill priority sizes="100vw" className="hero-image"/>
   <div className="hero-shade"/>
   <div className="hero-copy"><span className="eyebrow light">THE ART OF SLOW LIVING</span><h1>Objects that make<br/><em>moments matter.</em></h1><p>Thoughtfully handcrafted pieces for the rituals, corners and people you hold close.</p><Link className="button button-light" href="/collections">Discover the collections <ArrowRight size={16}/></Link></div>
   <span className="hero-index">01 / 03 — SANJORA ATELIER</span>
  </section>
  <section className="intro section-wrap"><span className="eyebrow">MADE WITH INTENTION · KEPT WITH LOVE</span><h2>A little more meaning<br/>in the everyday.</h2><p>From the quiet glow of a candle to the character of a handmade object, each piece is made to bring warmth into your world.</p></section>
  {collections.map((c,i)=><section className={"collection-band band-"+c.slug} key={c.slug}><div className="collection-head"><div><span className="eyebrow">COLLECTION 0{i+1}</span><h2>{c.name}</h2></div><div className="collection-desc"><p>{c.description}</p><Link href={"/collections/"+c.slug} className="text-link">Explore {c.name} <ArrowDownRight size={17}/></Link></div></div><div className="product-rail">{products.filter(p=>p.collection===c.slug).slice(0,4).map(p=><ProductCard key={p.slug} product={p}/>)}</div></section>)}
  <section className="story section-wrap"><div className="story-image"><Image src="https://images.unsplash.com/photo-1602874801007-bd458bb1b8b6?auto=format&fit=crop&w=1100&q=85" alt="Handcrafted candle and natural textures" fill sizes="50vw"/></div><div className="story-copy"><span className="eyebrow">A NOTE FROM OUR STUDIO</span><h2>Made slowly.<br/><em>Meant to stay.</em></h2><p>Sanjora is a celebration of thoughtful making — tactile materials, gentle forms and the beauty of things made by hand.</p><Link href="/our-journey" className="text-link">Our journey <ArrowRight size={16}/></Link></div></section>
  <section className="closing"><Sparkles size={18}/><p>Find beauty in the little things.</p><Link href="/collections" className="button button-dark">Shop Sanjora <ArrowRight size={16}/></Link></section>
 </main>;
}
