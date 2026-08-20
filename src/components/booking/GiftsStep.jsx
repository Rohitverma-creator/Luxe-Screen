"use client";

import { useEffect, useState } from "react";

export default function GiftsStep({
  bookingData,
  setBookingData,
}) {
  const [gifts, setGifts] = useState([]);
  const [loading, setLoading] = useState(true);

  const selectedGifts = bookingData.gifts || [];

  useEffect(() => {
    const getGifts = async () => {
      try {
        const response = await fetch("/api/addons");

        const data = await response.json();

        if (!response.ok) {
          throw new Error(
            data.message || "Failed to fetch gifts"
          );
        }

        const giftAddons = data.addons.filter(
          (addon) => addon.type === "gift"
        );

        setGifts(giftAddons);
      } catch (error) {
        console.error("Error fetching gifts:", error);
      } finally {
        setLoading(false);
      }
    };

    getGifts();
  }, []);

  const toggleGift = (gift) => {
    const alreadySelected = selectedGifts.some(
      (item) => item.id === gift.id
    );

    const updatedGifts = alreadySelected
      ? selectedGifts.filter(
          (item) => item.id !== gift.id
        )
      : [...selectedGifts, gift];

    setBookingData((prev) => ({
      ...prev,
      gifts: updatedGifts,
    }));
  };

  if (loading) {
    return (
      <div className="py-10 text-center">
        <p className="text-white/50">
          Loading gifts...
        </p>
      </div>
    );
  }

  return (
    <div>
      <p className="mb-5 text-sm text-white/60">
        Choose gifts for your experience
      </p>

      {gifts.length === 0 ? (
        <p className="text-sm text-white/50">
          No gifts available.
        </p>
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 md:grid-cols-4">
          {gifts.map((gift) => {
            const selected = selectedGifts.some(
              (item) => item.id === gift.id
            );

            return (
              <button
                key={gift.id}
                type="button"
                onClick={() => toggleGift(gift)}
                className={`rounded-2xl border p-5 text-left transition ${
                  selected
                    ? "border-white bg-white text-black"
                    : "border-white/10 bg-black text-white hover:border-white/30"
                }`}
              >
                <h3 className="font-semibold">
                  {gift.name}
                </h3>

                <p className="mt-4">
                  ₹{gift.price.toLocaleString("en-IN")}
                </p>

                {gift.description && (
                  <p className="mt-3 text-xs opacity-50">
                    {gift.description}
                  </p>
                )}

                <p className="mt-3 text-xs opacity-50">
                  {selected
                    ? "Selected"
                    : "Add gift"}
                </p>
              </button>
            );
          })}
        </div>
      )}

      <p className="mt-6 text-sm text-white/50">
        {selectedGifts.length} gift
        {selectedGifts.length !== 1 ? "s" : ""}{" "}
        selected
      </p>
    </div>
  );
}