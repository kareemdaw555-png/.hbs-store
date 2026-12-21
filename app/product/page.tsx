"use client";

import { useParams, useRouter } from "next/navigation";
import { useState } from "react";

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
    colors: ["Black"],
    sizes: ["M", "L", "XL", "2XL"],
  },
  {
    id: 3,
    name: "HBS olive Hoodie",
    oldPrice: 899,
    price: 699,
    category: "Hoodies",
    image: "/Hoodie.zeti.png",
    colors: ["Black"],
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
    name: "HBS Brown Pants",
    oldPrice: 799,
    price: 599,
    category: "Pants",
    image: "/Pants.bony.png",
    colors: ["Brown"],
    sizes: ["M", "L", "XL", "2XL"],
  },
];

export default function ProductPage() {
  const params = useParams();
  const router = useRouter();

  const id = Number(params.id);
  const product = products.find((p) => p.id === id);

  const [size, setSize] = useState("L");
  const [color, setColor] = useState(product?.colors[0] || "");

  if (!product) {
    return (
      <main className="min-h-screen bg-black text-white flex flex-col items-center justify-center">
        <h1 className="text-4xl font-black">PRODUCT NOT FOUND</h1>
        <button
          onClick={() => router.push("/")}
          className="mt-6 bg-white text-black px-8 py-3"
        >
          BACK TO STORE
        </button>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-black text-white px-6 md:px-16 py-10">
      <header className="flex justify-between items-center border-b border-white/10 pb-6">
        <h1 className="text-4xl font-black tracking-widest">
          HBS<span className="text-gray-500">.</span>
        </h1>
        <button onClick={() => router.push("/")} className="border px-5 py-2">
          BACK TO STORE
        </button>
      </header>

      <section className="grid md:grid-cols-2 gap-12 py-12">
        <div>
          <img
            src={product.image}
            alt={product.name}
            className="w-full max-h-[650px] object-contain bg-neutral-900"
          />
        </div>

        <div className="flex flex-col justify-center">
          <p className="text-gray-500 tracking-[.3em] text-xs">
            HBS COLLECTION
          </p>

          <h2 className="text-4xl font-black mt-4">{product.name}</h2>

          <div className="flex gap-4 items-center mt-6">
            <span className="text-gray-500 line-through">
              {product.oldPrice} EGP
            </span>
            <span className="text-2xl font-bold">{product.price} EGP</span>
          </div>

          <div className="mt-10">
            <p className="text-gray-400 mb-4">SELECT SIZE</p>
            <div className="flex gap-3">
              {product.sizes.map((s) => (
                <button
                  key={s}
                  onClick={() => setSize(s)}
                  className={`border px-5 py-3 ${
                    size === s ? "bg-white text-black" : "border-gray-600"
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-8">
            <p className="text-gray-400 mb-4">SELECT COLOR</p>
            <div className="flex gap-3">
              {product.colors.map((c) => (
                <button
                  key={c}
                  onClick={() => setColor(c)}
                  className={`border px-5 py-3 ${
                    color === c ? "bg-white text-black" : "border-gray-600"
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>

          <button
            onClick={() => {
              const cart = JSON.parse(localStorage.getItem("hbs-cart") || "[]");
              cart.push({
                id: product.id,
                name: product.name,
                price: product.price,
                image: product.image,
                size,
                color,
              });
              localStorage.setItem("hbs-cart", JSON.stringify(cart));
              alert("Added to bag successfully!");
            }}
            className="w-full bg-white text-black font-bold py-5 mt-12 hover:bg-gray-300"
          >
            ADD TO BAG
          </button>

          <p className="text-gray-500 text-sm mt-6">
            WEAR YOUR IDENTITY. HBS STORE.
          </p>
        </div>
      </section>
    </main>
  );
}