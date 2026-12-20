"use client";

import { useEffect } from "react";
import { useState } from "react";
import { useRouter } from "next/navigation";

const products = [
  {
    id: 1,
    name: "HBS Gray Hoodie",
    oldPrice: 899,
price: 699,
    category: "Hoodies",
    image: "/Hoodie.gray.png",
    colors: ["Gray"],
    sizes: ["M", "L", "XL", "2XL"],
  },
  {
    id: 2,
    name: "HBS dark gray Hoodie",
    oldPrice: 899,
price: 699,
    category: "Hoodies",
    image: "/Hoodie.hadydy.png",
    colors: ["dark gray"],
    sizes: ["M", "L", "XL", "2XL"],
  },
  {
    id: 3,
    name: "HBS olive Hoodie",
    oldPrice: 899,
price: 699,
    category: "Hoodies",
    image: "/Hoodie.zeti.png",
    colors: ["olive"],
    sizes: ["M", "L", "XL", "2XL"],
  },
  {
    id: 4,
    name: "HBS Black Pants",
    oldPrice: 799,
price: 599,
    category: "Pants",
    image: "/Pants.black.png",
    colors: ["Black"],
    sizes: ["M", "L", "XL", "2XL"],
  },
  {
    id: 5,
    name: "HBS Bony Pants",
    oldPrice: 799,
price: 599,
    category: "Pants",
    image: "/Pants.bony.png",
    colors: ["bony"],
    sizes: ["M", "L", "XL", "2XL"],
  },
];

export default function Home() {
  const router = useRouter();

  const [cart, setCart] = useState<{id:number; name:string; price:number; image:string; size:string; color:string}[]>([]);
  useEffect(() => {
  const savedCart = localStorage.getItem("hbs-cart");

  if (savedCart) {
    setCart(JSON.parse(savedCart));
  }
}, []);

useEffect(() => {
  localStorage.setItem("hbs-cart", JSON.stringify(cart));
}, [cart]);
  const [category, setCategory] = useState("All");
  const [selected, setSelected] = useState<number | null>(null);
  const [size, setSize] = useState("L");
  const [color, setColor] = useState("Black");
  const [showCart, setShowCart] = useState(false);
useEffect(() => {
  localStorage.setItem("hbs-cart", JSON.stringify(cart));
}, [cart]);
  const filtered = category === "All" ? products : products.filter(p => p.category === category);
  const total = cart.reduce((sum, item) => sum + (products.find(p => p.id === item.id)?.price || 0), 0);
  
  return (
    <main className="min-h-screen bg-black text-white">
      <div className="bg-white text-black text-center py-2 text-xs tracking-widest">
        WELCOME TO HBS STORE — NEW COLLECTION
      </div>

      <header className="flex justify-between items-center px-6 md:px-16 py-6 border-b border-white/10">
        <h1 className="text-5xl font-black tracking-widest">HBS<span className="text-gray-500">.</span></h1>
        <nav className="hidden md:flex gap-8 text-sm text-gray-300">
          <a href="#home">HOME</a>
          <a href="#products">COLLECTION</a>
          <a href="#about">ABOUT</a>
        </nav>
        <button onClick={() => setShowCart(!showCart)} className="border border-white px-5 py-2 text-sm">
          BAG ({cart.length})
        </button>
      </header>

      <section id="home" className="relative min-h-[550px] flex items-center px-8 md:px-20 overflow-hidden">
       <div className="absolute inset-0 bg-[url('/hbs-new.png')] bg-[length:110%_auto] md:bg-[length:85%_auto] bg-no-repeat bg-center" />
        <div className="relative max-w-xl py-24">
          
         
          
          <a href="#products" className="inline-block bg-white text-black px-9 py-4 font-bold text-sm">SHOP NOW</a>
        </div>
      </section>

      <section id="products" className="px-6 md:px-16 py-20">
        <div className="flex justify-between items-end mb-10">
          <div>
            <p className="text-gray-500 text-xs tracking-[.3em]">OUR COLLECTION</p>
            <h2 className="text-4xl font-black mt-2">LATEST DROPS</h2>
          </div>
        </div>

        <div className="flex gap-3 mb-10 flex-wrap">
          {["All", "Hoodies", "T-Shirts", "Pants"].map(c => (
            <button key={c} onClick={() => setCategory(c)} className={`px-6 py-2 border text-sm ${category === c ? "bg-white text-black" : "border-gray-700 text-gray-300"}`}>
              {c}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-7">
          {filtered.map(p => (
            <article key={p.id}>
<img src={p.image} alt={p.name} className="w-full h-80 object-cover bg-gray-900" />
                <h3 className="font-bold mt-4">{p.name}</h3>
                <div className="mt-2 flex flex-col">
  <span className="text-gray-500 line-through text-sm">{p.oldPrice} EGP</span>
  <span className="text-white font-bold text-lg">{p.price} EGP</span>
</div>
             
              <button onClick={() => {setSelected(p.id); setSize("L"); setColor(p.colors[0]);}} className="w-full border border-white/30 py-3 mt-4 text-xs tracking-widest hover:bg-white hover:text-black">
                SELECT OPTIONS
              </button>
            </article>
          ))}
        </div>
      </section>

      {selected !== null && (
        <div className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-5">
          <div className="bg-neutral-900 p-7 w-full max-w-md">
            <button onClick={() => setSelected(null)} className="float-right text-2xl">×</button>
            <h2 className="text-2xl font-bold mb-6">{products.find(p => p.id === selected)?.name}</h2>
            <p className="mb-3 text-gray-400">SIZE</p>
            <div className="flex gap-3 mb-6">
              {products.find(p => p.id === selected)?.sizes.map(s => (
                <button key={s} onClick={() => setSize(s)} className={`border px-5 py-2 ${size === s ? "bg-white text-black" : ""}`}>{s}</button>
              ))}
            </div>
            <p className="mb-3 text-gray-400">COLOR</p>
            <div className="flex gap-3 mb-8">
              {products.find(p => p.id === selected)?.colors.map(c => (
                <button key={c} onClick={() => setColor(c)} className={`border px-5 py-2 ${color === c ? "bg-white text-black" : ""}`}>{c}</button>
              ))}
            </div>
           <button
  onClick={() => {
    const product = products.find((p) => p.id === selected);

    if (!product) return;

    setCart([
      ...cart,
      {
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.image,
        size,
        color,
      },
    ]);

    setSelected(null);
  }}
  className="w-full bg-white text-black py-4 font-bold"
>
  ADD TO BAG
</button>
          </div>
        </div>
      )}

      {showCart && (
        <div className="fixed inset-0 z-50 bg-black/90 flex justify-end">
          <div className="bg-neutral-900 w-full max-w-md p-7 overflow-y-auto">
            <button onClick={() => setShowCart(false)} className="float-right text-2xl">×</button>
            <h2 className="text-3xl font-black mb-8">YOUR BAG</h2>
            {cart.length === 0 ? <p className="text-gray-400">Your bag is empty.</p> : cart.map((item,i) => {
              const p = products.find(x => x.id === item.id)!;
              return <div key={i} className="border-b border-white/10 py-5 flex justify-between">
                <div><p className="font-bold">{p.name}</p><p className="text-gray-400 text-sm">{item.size} / {item.color}</p><p>{p.price} EGP</p></div>
                <button onClick={() => setCart(cart.filter((_,index)=>index!==i))}>REMOVE</button>
              </div>;
            })}
            <p className="text-xl font-bold mt-8">TOTAL: {total} EGP</p>
            <button
  onClick={() => router.push("/checkout")}
  className="w-full bg-white text-black py-4 mt-6 font-bold"
>
  PROCEED TO CHECKOUT
</button>
          </div>
        </div>
      )}

      <section id="about" className="border-t border-white/10 py-16 text-center">
        <h2 className="text-4xl font-black tracking-widest">HBS STORE</h2>
        <p className="text-gray-500 mt-4">WEAR YOUR IDENTITY.</p>
        <p className="text-gray-600 text-xs mt-10">© 2026 HBS STORE. ALL RIGHTS RESERVED.</p>
      </section>
    </main>
  );
}