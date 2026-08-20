"use client";

import { useState } from "react";

const paymentMethods = [
  {
    id: "razorpay",
    name: "Razorpay",
    description: "UPI, Cards, Net Banking and more",
  },
];

export default function PaymentStep({
  bookingData,
  setBookingData,
}) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const selectedMethod =
    bookingData.payment?.method || "";

  const selectMethod = (method) => {
    setBookingData((prev) => ({
      ...prev,
      payment: {
        ...prev.payment,
        method,
      },
    }));
  };

  const theatrePrice =
    bookingData.theatre?.basePrice || 0;

  const cakePrice =
    bookingData.cake?.price || 0;

  const decorPrice =
    bookingData.decor?.price || 0;

  const giftsPrice = (
    bookingData.gifts || []
  ).reduce(
    (total, gift) => total + gift.price,
    0
  );

  const total =
    theatrePrice +
    cakePrice +
    decorPrice +
    giftsPrice;

  return (
    <div>
      <div className="rounded-2xl border border-white/10 bg-black p-5">
        <p className="text-sm text-white/50">
          Booking Summary
        </p>

        <div className="mt-5 space-y-3 text-sm">
          <div className="flex justify-between">
            <span className="text-white/50">
              Theatre
            </span>

            <span>
              ₹{theatrePrice.toLocaleString("en-IN")}
            </span>
          </div>

          <div className="flex justify-between">
            <span className="text-white/50">
              Cake
            </span>

            <span>
              ₹{cakePrice.toLocaleString("en-IN")}
            </span>
          </div>

          <div className="flex justify-between">
            <span className="text-white/50">
              Decor
            </span>

            <span>
              ₹{decorPrice.toLocaleString("en-IN")}
            </span>
          </div>

          <div className="flex justify-between">
            <span className="text-white/50">
              Gifts
            </span>

            <span>
              ₹{giftsPrice.toLocaleString("en-IN")}
            </span>
          </div>

          <div className="my-4 border-t border-white/10" />

          <div className="flex justify-between text-lg font-semibold">
            <span>Total</span>

            <span>
              ₹{total.toLocaleString("en-IN")}
            </span>
          </div>
        </div>
      </div>

      <div className="mt-8">
        <p className="mb-4 text-sm text-white/60">
          Select payment method
        </p>

        <div className="grid gap-4 md:grid-cols-2">
          {paymentMethods.map((method) => (
            <button
              key={method.id}
              type="button"
              onClick={() =>
                selectMethod(method.id)
              }
              className={`rounded-2xl border p-5 text-left ${
                selectedMethod === method.id
                  ? "border-white bg-white text-black"
                  : "border-white/10 bg-black text-white hover:border-white/30"
              }`}
            >
              <h3 className="font-semibold">
                {method.name}
              </h3>

              <p className="mt-2 text-sm opacity-60">
                {method.description}
              </p>
            </button>
          ))}
        </div>
      </div>

      {error && (
        <p className="mt-5 text-sm text-red-400">
          {error}
        </p>
      )}

      <div className="mt-8 rounded-xl border border-white/10 p-4">
        <div className="flex justify-between">
          <span className="text-white/50">
            Amount to pay
          </span>

          <span className="font-semibold">
            ₹{total.toLocaleString("en-IN")}
          </span>
        </div>
      </div>

      {selectedMethod === "razorpay" && (
        <p className="mt-5 text-center text-sm text-white/40">
          Click Confirm to proceed with Razorpay payment.
        </p>
      )}
    </div>
  );
}