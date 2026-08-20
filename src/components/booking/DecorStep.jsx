"use client";

import { useEffect, useState } from "react";

export default function DecorStep({
  bookingData,
  setBookingData,
}) {
  const [decorations, setDecorations] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const getDecorations = async () => {
      try {
        const response = await fetch("/api/addons");

        const data = await response.json();

        if (!response.ok) {
          throw new Error(
            data.message || "Failed to fetch decorations"
          );
        }

        const decorAddons = data.addons.filter(
          (addon) => addon.type === "decor"
        );

        setDecorations(decorAddons);
      } catch (error) {
        console.error(
          "Error fetching decorations:",
          error
        );
      } finally {
        setLoading(false);
      }
    };

    getDecorations();
  }, []);

  const selectDecoration = (decoration) => {
    setBookingData((prev) => ({
      ...prev,
      decor: decoration,
    }));
  };

  const skipDecoration = () => {
    setBookingData((prev) => ({
      ...prev,
      decor: null,
    }));
  };

  if (loading) {
    return (
      <div className="py-10 text-center">
        <p className="text-white/50">
          Loading decorations...
        </p>
      </div>
    );
  }

  return (
    <div>
      <p className="mb-5 text-sm text-white/60">
        Choose a decoration package
      </p>

      {decorations.length === 0 ? (
        <p className="text-sm text-white/50">
          No decorations available.
        </p>
      ) : (
        <div className="grid gap-5 md:grid-cols-3">
          {decorations.map((decoration) => (
            <button
              key={decoration.id}
              type="button"
              onClick={() =>
                selectDecoration(decoration)
              }
              className={`rounded-2xl border p-6 text-left transition ${
                bookingData.decor?.id === decoration.id
                  ? "border-white bg-white text-black"
                  : "border-white/10 bg-black text-white hover:border-white/30"
              }`}
            >
              <h3 className="text-lg font-semibold">
                {decoration.name}
              </h3>

              {decoration.description && (
                <p className="mt-3 text-sm opacity-60">
                  {decoration.description}
                </p>
              )}

              <p className="mt-5 text-lg">
                ₹
                {decoration.price.toLocaleString(
                  "en-IN"
                )}
              </p>

              {bookingData.decor?.id === decoration.id && (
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
        onClick={skipDecoration}
        className="mt-6 text-sm text-white/50 hover:text-white"
      >
        Skip decoration
      </button>
    </div>
  );
}