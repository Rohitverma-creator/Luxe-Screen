"use client";

import { useEffect, useState } from "react";

export default function CakeStep({
  bookingData,
  setBookingData,
}) {
  const [cakes, setCakes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const getCakes = async () => {
      try {
        const response = await fetch("/api/addons");

        const data = await response.json();

        if (!response.ok) {
          throw new Error(
            data.message || "Failed to fetch cakes"
          );
        }

        const cakeAddons = data.addons.filter(
          (addon) => addon.type === "cake"
        );

        setCakes(cakeAddons);
      } catch (error) {
        console.error("Error fetching cakes:", error);
      } finally {
        setLoading(false);
      }
    };

    getCakes();
  }, []);

  const selectCake = (cake) => {
    setBookingData((prev) => ({
      ...prev,
      cake,
    }));
  };

  const skipCake = () => {
    setBookingData((prev) => ({
      ...prev,
      cake: null,
    }));
  };

  if (loading) {
    return (
      <div className="py-10 text-center">
        <p className="text-white/50">
          Loading cakes...
        </p>
      </div>
    );
  }

  return (
    <div>
      <p className="mb-5 text-sm text-white/60">
        Choose a cake for your celebration
      </p>

      {cakes.length === 0 ? (
        <p className="text-sm text-white/50">
          No cakes available.
        </p>
      ) : (
        <div className="grid gap-5 md:grid-cols-3">
          {cakes.map((cake) => (
            <button
              key={cake.id}
              type="button"
              onClick={() => selectCake(cake)}
              className={`rounded-2xl border p-6 text-left transition ${
                bookingData.cake?.id === cake.id
                  ? "border-white bg-white text-black"
                  : "border-white/10 bg-black text-white hover:border-white/30"
              }`}
            >
              <h3 className="text-lg font-semibold">
                {cake.name}
              </h3>

              <p className="mt-4 text-lg">
                ₹{cake.price.toLocaleString("en-IN")}
              </p>

              {cake.description && (
                <p className="mt-2 text-sm opacity-60">
                  {cake.description}
                </p>
              )}

              {bookingData.cake?.id === cake.id && (
                <p className="mt-4 text-sm font-medium">
                  ✓ Selected
                </p>
              )}
            </button>
          ))}
        </div>
      )}

      <button
        type="button"
        onClick={skipCake}
        className="mt-6 text-sm text-white/50 hover:text-white"
      >
        Skip cake
      </button>
    </div>
  );
}