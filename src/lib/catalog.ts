export type Product = {slug:string;name:string;collection:string;price:number;compareAt?:number;description:string;image:string;tag?:string};
export const collections = [
 {slug:"aura",name:"AURA",subtitle:"Candles",description:"A softer kind of glow. Hand-poured candles that turn everyday pauses into little rituals."},
 {slug:"forma",name:"FORMA",subtitle:"InstaCast",description:"Sculptural forms, gentle textures and considered objects made to live beautifully."},
 {slug:"luster",name:"LUSTER",subtitle:"Resin Art",description:"Light-catching, expressive pieces where colour, craft and chance meet."}
];
export const products:Product[] = [
 {slug:"solstice-bubble",name:"Solstice Bubble Candle",collection:"aura",price:649,description:"A playful sculptural candle with a warm, considered presence.",image:"https://images.unsplash.com/photo-1603006905003-be475563bc59?auto=format&fit=crop&w=900&q=85",tag:"Bestseller"},
 {slug:"earthwick",name:"Earthwick Candle",collection:"aura",price:799,description:"A quiet companion for slow evenings and softer spaces.",image:"https://images.unsplash.com/photo-1602874801007-bd458bb1b8b6?auto=format&fit=crop&w=900&q=85"},
 {slug:"amber-hour",name:"Amber Hour",collection:"aura",price:899,description:"An inviting candle made for the golden hour at home.",image:"https://images.unsplash.com/photo-1602523961358-f9f03dd557db?auto=format&fit=crop&w=900&q=85"},
 {slug:"arc-tray",name:"Arc Catchall Tray",collection:"forma",price:749,description:"A softly sculpted tray for the pieces you reach for every day.",image:"https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=900&q=85",tag:"Studio favourite"},
 {slug:"terra-vessel",name:"Terra Vessel",collection:"forma",price:999,description:"A tactile statement vessel with an earthy, mineral finish.",image:"https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=900&q=85"},
 {slug:"muse-coasters",name:"Muse Coaster Set",collection:"forma",price:599,description:"A set of handcrafted forms for the everyday table.",image:"https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=900&q=85"},
 {slug:"tideline-art",name:"Tideline Art Panel",collection:"luster",price:1499,description:"A one-of-a-kind resin composition inspired by shifting water.",image:"https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?auto=format&fit=crop&w=900&q=85",tag:"Limited"},
 {slug:"rosewater-platter",name:"Rosewater Platter",collection:"luster",price:1199,description:"A luminous serving piece in soft, layered blush tones.",image:"https://images.unsplash.com/photo-1577083552431-6e5fd01aa342?auto=format&fit=crop&w=900&q=85"},
 {slug:"ocean-drift",name:"Ocean Drift",collection:"luster",price:1799,description:"Fluid colour and translucent depth, captured in resin.",image:"https://images.unsplash.com/photo-1541961017774-22349e4a1262?auto=format&fit=crop&w=900&q=85"}
];
