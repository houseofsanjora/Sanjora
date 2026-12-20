"use client";
import Link from "next/link";
import Image from "next/image";
import {useEffect,useMemo,useState} from "react";

type CartItem={slug:string;name:string;price:number;image:string;quantity:number};
type Address={name:string;email:string;phone:string;line1:string;line2:string;city:string;state:string;pincode:string;landmark:string};

const emptyAddress:Address={name:"",email:"",phone:"",line1:"",line2:"",city:"",state:"",pincode:"",landmark:""};

export default function CheckoutPage(){
 const [items,setItems]=useState<CartItem[]>([]);
 const [address,setAddress]=useState<Address>(emptyAddress);
 const [review,setReview]=useState(false);
 useEffect(()=>{try{setItems(JSON.parse(localStorage.getItem("sanjora-cart")||"[]"))}catch{setItems([])}},[]);
 const subtotal=useMemo(()=>items.reduce((sum,item)=>sum+item.price*item.quantity,0),[items]);
 const update=(key:keyof Address,value:string)=>{setAddress(current=>({...current,[key]:value}));setReview(false)};
 if(items.length===0)return <main className="page-shell"><div className="page-intro"><span className="eyebrow">A LITTLE MORE TO GO</span><h1>Your bag is <em>empty.</em></h1><p>Add something lovely to your bag before continuing.</p><Link className="button button-dark" href="/collections">Explore collections</Link></div></main>;
 return <main className="page-shell checkout-shell">
  <div className="page-intro"><span className="eyebrow">A THOUGHTFUL DELIVERY, FROM OUR STUDIO TO YOU</span><h1>Delivery <em>details.</em></h1><p>Share where your Sanjora pieces should find you.</p></div>
  <div className="checkout-layout">
   <form className="checkout-form" onSubmit={event=>{event.preventDefault();setReview(true);}}>
    <section className="checkout-section"><span className="eyebrow">01 / YOUR DETAILS</span><h2>Who are we sending it to?</h2>
     <div className="form-grid"><label className="field field-wide">Full name<input required autoComplete="name" value={address.name} onChange={e=>update("name",e.target.value)} placeholder="Name on the order"/></label>
      <label className="field">Email address<input required type="email" autoComplete="email" value={address.email} onChange={e=>update("email",e.target.value)} placeholder="you@example.com"/></label>
      <label className="field">Mobile number<input required type="tel" inputMode="numeric" pattern="[0-9+() -]{10,15}" autoComplete="tel" value={address.phone} onChange={e=>update("phone",e.target.value)} placeholder="+91"/></label>
     </div>
    </section>
    <section className="checkout-section"><span className="eyebrow">02 / DELIVERY ADDRESS</span><h2>Where should it arrive?</h2>
     <div className="form-grid"><label className="field field-wide">Address line 1<input required autoComplete="address-line1" value={address.line1} onChange={e=>update("line1",e.target.value)} placeholder="House / flat number, building, street"/></label>
      <label className="field field-wide">Address line 2 <span>(optional)</span><input autoComplete="address-line2" value={address.line2} onChange={e=>update("line2",e.target.value)} placeholder="Area, locality"/></label>
      <label className="field">City<input required autoComplete="address-level2" value={address.city} onChange={e=>update("city",e.target.value)} placeholder="City"/></label>
      <label className="field">State<input required autoComplete="address-level1" value={address.state} onChange={e=>update("state",e.target.value)} placeholder="State"/></label>
      <label className="field">PIN code<input required inputMode="numeric" pattern="[0-9]{6}" maxLength={6} autoComplete="postal-code" value={address.pincode} onChange={e=>update("pincode",e.target.value)} placeholder="6-digit PIN code"/></label>
      <label className="field">Landmark <span>(optional)</span><input value={address.landmark} onChange={e=>update("landmark",e.target.value)} placeholder="Nearby landmark"/></label>
     </div>
    </section>
    <button className="button button-dark checkout-review" type="submit">Review delivery details <span>→</span></button>
    {review&&<div className="review-notice" role="status"><strong>Delivery details look good.</strong><p>Your details have been checked in this session. Order placement and payment will be enabled once shipping rules, database storage and payment verification are configured. Nothing has been charged or submitted.</p></div>}
   </form>
   <aside className="order-summary checkout-summary"><span className="eyebrow">YOUR ORDER</span>
    {items.map(item=><div className="checkout-item" key={item.slug}><div className="checkout-item-image"><Image src={item.image} alt={item.name} fill sizes="64px"/></div><div><strong>{item.name}</strong><small>Qty: {item.quantity}</small></div><b>₹{(item.price*item.quantity).toLocaleString("en-IN")}</b></div>)}
    <div className="summary-line"><span>Subtotal</span><strong>₹{subtotal.toLocaleString("en-IN")}</strong></div>
    <div className="summary-line"><span>Shipping</span><span>Calculated before payment</span></div>
    <div className="summary-line summary-total"><span>Order total</span><strong>₹{subtotal.toLocaleString("en-IN")} + shipping</strong></div>
    <p>Shipping is not yet calculated because delivery zones and rates have not been configured.</p>
    <Link href="/cart" className="text-link">← Edit your bag</Link>
   </aside>
  </div>
 </main>;
}
