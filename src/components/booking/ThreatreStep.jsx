"use client";

import { useEffect, useState } from "react";

export default function TheatreStep({
  bookingData,
  setBookingData,
}) {
  const [theatres, setTheatres] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const getTheatres = async () => {
      try {
        const response = await fetch("/api/theaters");

        const data = await response.json();

        if (!response.ok) {
          throw new Error(
            data.message || "Failed to fetch theatres"
          );
        }

        setTheatres(data.theaters);

        
        if (bookingData.theaterId) {
          const selectedTheatre = data.theaters.find(
            (theatre) =>
              theatre.id === bookingData.theaterId
          );

          if (selectedTheatre) {
            setBookingData((prev) => ({
              ...prev,
              theatre: selectedTheatre,
            }));
          }
        }
      } catch (error) {
        console.error(
          "Error fetching theatres:",
          error
        );
      } finally {
        setLoading(false);
      }
    };

    getTheatres();

  }, []);

  const selectTheatre = (theatre) => {
    setBookingData((prev) => ({
      ...prev,
      theaterId: theatre.id,
      theatre: theatre,
    }));
  };

  if (loading) {
    return (
      <div className="py-10 text-center">
        <p className="text-white/50">
          Loading theatres...
        </p>
      </div>
    );
  }

  if (theatres.length === 0) {
    return (
      <div className="py-10 text-center">
        <p className="text-white/50">
          No theatres available.
        </p>
      </div>
    );
  }

  return (
    <div className="grid gap-5 md:grid-cols-3">
      {theatres.map((theatre) => {
        const isSelected =
          bookingData.theatre?.id === theatre.id;

        return (
          <button
            key={theatre.id}
            type="button"
            onClick={() => selectTheatre(theatre)}
            className={`rounded-2xl border p-5 text-left transition ${
              isSelected
                ? "border-white bg-white text-black"
                : "border-white/10 bg-black text-white hover:border-white/30"
            }`}
          >
            <h3 className="text-xl font-semibold">
              {theatre.name}
            </h3>

            <p className="mt-2 text-sm opacity-60">
              Up to {theatre.maxCapacity} guests
            </p>

            <div className="mt-5 space-y-2 text-sm">
              <p>{theatre.screen}</p>
              <p>{theatre.sound}</p>
            </div>

            <p className="mt-6 text-lg font-medium">
              ₹
              {theatre.basePrice.toLocaleString(
                "en-IN"
              )}
            </p>

            {isSelected && (
              <p className="mt-3 text-sm font-medium">
                ✓ Selected
              </p>
            )}
          </button>
        );
      })}
    </div>
  );
}