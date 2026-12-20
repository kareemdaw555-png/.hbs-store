"use client";

import { useState } from "react";

type Order = {
  id: number;
  name: string;
  phone: string;
  phone2: string | null;
  governorate: string;
  city: string;
  address: string;
  notes: string | null;
  paymentMethod: string;
  total: number;
  status: string;
  createdAt: string;
  items: {
    id: number;
    name: string;
    price: number;
    size: string;
    color: string;
    quantity: number;
  }[];
};

export default function AdminPage() {
  const [password, setPassword] = useState("");
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [loggedIn, setLoggedIn] = useState(false);

  async function loadOrders() {
    setLoading(true);
    setError("");

    try {
      const response = await fetch("/api/orders", {
        headers: {
          "x-admin-password": password,
        },
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          response.status === 401
            ? "Incorrect password"
            : data.error || "Failed to load orders"
        );
      }

      setOrders(data.orders || []);
      setLoggedIn(true);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Something went wrong"
      );
      setLoggedIn(false);
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-black text-white p-6">
      <h1 className="text-3xl font-bold mb-8">HBS Admin</h1>

      {!loggedIn ? (
        <div className="max-w-md">
          <p className="mb-3">Admin Password</p>

          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter admin password"
            className="w-full p-3 mb-4 bg-white text-black rounded"
          />

          <button
            onClick={loadOrders}
            disabled={loading || !password}
            className="w-full bg-white text-black p-3 rounded font-bold disabled:opacity-50"
          >
            {loading ? "Loading..." : "Login"}
          </button>

          {error && (
            <p className="text-red-400 mt-4">{error}</p>
          )}
        </div>
      ) : (
        <div>
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-bold">
              Orders ({orders.length})
            </h2>

            <button
              onClick={loadOrders}
              disabled={loading}
              className="bg-white text-black px-4 py-2 rounded"
            >
              {loading ? "Loading..." : "Refresh"}
            </button>
          </div>

          {orders.length === 0 ? (
            <p className="text-gray-400">No orders found.</p>
          ) : (
            <div className="space-y-5">
              {orders.map((order) => (
                <section
                  key={order.id}
                  className="border border-gray-700 rounded-lg p-5"
                >
                  <div className="flex justify-between gap-3 mb-4">
                    <h3 className="text-xl font-bold">
                      Order #{order.id}
                    </h3>
                    <span className="text-green-400">
                      {order.status}
                    </span>
                  </div>

                  <p>Customer: {order.name}</p>
                  <p>Phone: {order.phone}</p>
                  {order.phone2 && <p>Second Phone: {order.phone2}</p>}
                  <p>Governorate: {order.governorate}</p>
                  <p>City: {order.city}</p>
                  <p>Address: {order.address}</p>
                  <p>Payment Method: {order.paymentMethod}</p>
                  {order.notes && <p>Notes: {order.notes}</p>}

                  <div className="mt-4 border-t border-gray-700 pt-4">
                    <h4 className="font-bold mb-2">Products:</h4>

                    {order.items.map((item) => (
                      <div key={item.id} className="mb-2 text-gray-300">
                        {item.name} — {item.size} — {item.color}
                        {" — "}Quantity: {item.quantity}
                        {" — "}Price: {item.price} EGP
                      </div>
                    ))}
                  </div>

                  <p className="font-bold text-lg mt-4">
                    Total: {order.total} EGP
                  </p>

                  <p className="text-gray-400 text-sm mt-2">
                    {new Date(order.createdAt).toLocaleString("en-GB")}
                  </p>
                </section>
              ))}
            </div>
          )}
        </div>
      )}
    </main>
  );
}