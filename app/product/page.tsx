"use client";

import { useParams } from "next/navigation";
import { useState } from "react";

const products = [
  { id: 1, name: "Gray Hoodie", price: 699, oldPrice: 899, image: "/Hoodie.gray.png", sizes: ["M", "L", "XL", "2XL"] },
  { id: 2, name: "Olive Hoodie", price: 699, oldPrice: 899, image: "/Hoodie.hadydy.png", sizes: ["M", "L", "XL", "2XL"] },
  { id: 3, name: "Dark Gray Hoodie", price: 699, oldPrice: 899, image: "/Hoodie.zeti.png", sizes: ["M", "L", "XL", "2XL"] },
  { id: 4, name: "Black Pants", price: 599, oldPrice: 799, image: "/Pants.black.png", sizes: ["M", "L", "XL", "2XL"] },
  { id: 5, name: "Brown Pants", price: 599, oldPrice: 799, image: "/Pants.bony.png", sizes: ["M", "L", "XL", "2XL"] },
];

export default function ProductPage() {
  const params = useParams();
  const id = Number(params.id);
  const product = products.find((p) => p.id === id);
  const [size, setSize] = useState("");

  if (!product) {
    return <main className="min-h-screen bg-black text-white p-10">Product not found</main>;
  }

  return (
    <main className="min-h-screen bg-black text-white px-6 py-10">
      <div className="max-w-5xl mx-auto">
        <button onClick={() => window.history.back()} className="mb-8 text-gray-400 hover:text-white">
          ← Back
        </button>

        <div className="grid md:grid-cols-2 gap-10 items-start">
          <img
            src={product.image}
            alt={product.name}
            className="w-full max-h-[650px] object-contain bg-gray-900"
          />

          <div className="pt-4">
            <p className="text-gray-500 tracking-widest text-sm mb-3">HBS COLLECTION</p>
            <h1 className="text-4xl font-black mb-5">{product.name}</h1>

            <div className="flex flex-col mb-8">
              <span className="text-gray-500 line-through text-lg">{product.oldPrice} EGP</span>
              <span className="text-3xl font-bold">{product.price} EGP</span>
            </div>

            <p className="text-gray-400 mb-4">SELECT SIZE</p>

            <div className="flex flex-wrap gap-3 mb-8">
              {["M", "L", "XL", "2XL"].map((item) => (
                <button
                  key={item}
                  onClick={() => setSize(item)}
                  className={`border px-6 py-3 ${
                    size === item
                      ? "bg-white text-black border-white"
                      : "border-white/30 text-white"
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>

            <button
              disabled={!size}
              onClick={() => alert("تم اختيار مقاس " + size)}
              className="w-full bg-white text-black py-4 font-bold disabled:opacity-30"
            >
              ADD TO CART
            </button>
          </div>
        </div>
      </div>
    </main>
  );
}