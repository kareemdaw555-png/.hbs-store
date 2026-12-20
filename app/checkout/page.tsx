"use client";

import { useState, useSyncExternalStore } from "react";
import { useRouter } from "next/navigation";
import { getProductById } from "@/lib/products";

type CartItem = {
  id?: number;
  productId?: number;
  name?: string;
  price?: number | null;
  size?: string;
  color?: string;
  quantity?: number;
};

const EMPTY_CART: CartItem[] = [];
let lastRawCart: string | null = null;
let lastParsedCart: CartItem[] = EMPTY_CART;

function getCartSnapshot(): CartItem[] {
  const raw = localStorage.getItem("hbs-cart");
  if (raw === lastRawCart) return lastParsedCart;
  lastRawCart = raw;
  if (!raw) {
    lastParsedCart = EMPTY_CART;
    return lastParsedCart;
  }
  try {
    const parsed = JSON.parse(raw);
    lastParsedCart = Array.isArray(parsed) ? parsed : EMPTY_CART;
  } catch {
    lastParsedCart = EMPTY_CART;
  }
  return lastParsedCart;
}

function getServerCartSnapshot(): CartItem[] {
  return EMPTY_CART;
}

function subscribeToCart(callback: () => void) {
  window.addEventListener("storage", callback);
  return () => window.removeEventListener("storage", callback);
}

function resolveItemProduct(item: CartItem) {
  return getProductById(Number(item.id ?? item.productId));
}

export default function Checkout() {
  const router = useRouter();

  const cart = useSyncExternalStore(
    subscribeToCart,
    getCartSnapshot,
    getServerCartSnapshot
  );
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [form, setForm] = useState({
    name: "",
    phone: "",
    phone2: "",
    governorate: "",
    city: "",
    address: "",
    notes: "",
    paymentMethod: "cod",
  });

  function getPrice(item: CartItem) {
    return resolveItemProduct(item)?.price ?? 0;
  }

  function getName(item: CartItem) {
    return resolveItemProduct(item)?.name ?? item.name ?? "Unknown product";
  }

  const total = cart.reduce(
    (sum, item) => sum + getPrice(item) * Number(item.quantity || 1),
    0
  );

  function updateField(name: string, value: string) {
    setForm((previous) => ({ ...previous, [name]: value }));
  }

  async function placeOrder(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");

    if (cart.length === 0) {
      setError("Your bag is empty.");
      return;
    }

    const orderItems = cart.map((item) => {
      const product = resolveItemProduct(item);
      return {
        productId: product?.id ?? Number(item.id ?? item.productId),
        name: product?.name ?? item.name,
        price: product?.price ?? 0,
        size: item.size,
        color: item.color,
        quantity: Number(item.quantity || 1),
      };
    });

    if (orderItems.some((item) => !item.name || item.price <= 0)) {
      setError("One or more items in your bag are invalid.");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          items: orderItems,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Could not place your order.");
      }

      localStorage.removeItem("hbs-cart");
      alert("Your order was placed successfully! Order number: " + data.orderId);
      router.push("/");
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Something went wrong."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-black text-white p-8">
      <h1 className="text-3xl font-bold mb-8">CHECKOUT</h1>

      <h2 className="text-xl font-bold mb-4">YOUR ORDER</h2>

      {cart.map((item, i) => (
        <div key={i} className="border-b border-gray-700 py-3">
          {getName(item)} — Size: {item.size} — Color: {item.color}
          <div>{getPrice(item)} EGP</div>
        </div>
      ))}

      <h2 className="text-xl font-bold mt-6">
        TOTAL: {total} EGP
      </h2>

      <form onSubmit={placeOrder} className="max-w-xl space-y-4 mt-8">
        <input required value={form.name}
          onChange={(e) => updateField("name", e.target.value)}
          placeholder="Full Name"
          className="w-full p-3 bg-neutral-900 border border-gray-700" />

        <input required value={form.phone}
          onChange={(e) => updateField("phone", e.target.value)}
          placeholder="Phone Number" type="tel"
          className="w-full p-3 bg-neutral-900 border border-gray-700" />

        <input value={form.phone2}
          onChange={(e) => updateField("phone2", e.target.value)}
          placeholder="Additional Phone (Optional)" type="tel"
          className="w-full p-3 bg-neutral-900 border border-gray-700" />

        <input required value={form.governorate}
          onChange={(e) => updateField("governorate", e.target.value)}
          placeholder="Governorate"
          className="w-full p-3 bg-neutral-900 border border-gray-700" />

        <input required value={form.city}
          onChange={(e) => updateField("city", e.target.value)}
          placeholder="City / Area"
          className="w-full p-3 bg-neutral-900 border border-gray-700" />

        <textarea required value={form.address}
          onChange={(e) => updateField("address", e.target.value)}
          placeholder="Detailed Address"
          className="w-full p-3 bg-neutral-900 border border-gray-700" />

        <textarea value={form.notes}
          onChange={(e) => updateField("notes", e.target.value)}
          placeholder="Notes (Optional)"
          className="w-full p-3 bg-neutral-900 border border-gray-700" />

        <h2 className="text-xl font-bold pt-4">PAYMENT METHOD</h2>

        <label className="block">
          <input type="radio" name="payment" value="cod"
            checked={form.paymentMethod === "cod"}
            onChange={(e) => updateField("paymentMethod", e.target.value)} />
          {" "}Cash on Delivery
        </label>

        <label className="block">
          <input type="radio" name="payment" value="card"
            checked={form.paymentMethod === "card"}
            onChange={(e) => updateField("paymentMethod", e.target.value)} />
          {" "}Visa / Mastercard
        </label>

        {error && <p className="text-red-500">{error}</p>}

        <button disabled={loading || cart.length === 0}
          type="submit"
          className="w-full bg-white text-black p-4 font-bold mt-6 disabled:opacity-50">
          {loading ? "PLACING ORDER..." : "PLACE ORDER"}
        </button>
      </form>
    </main>
  );
}