"use client";

import { useEffect, useState } from "react";

export default function BookingsPage() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const getBookings = async () => {
      try {
        const response = await fetch("/api/bookings/my", {
          credentials: "include",
        });

        const data = await response.json();

        if (!response.ok) {
          throw new Error(
            data.message || "Failed to fetch bookings"
          );
        }

        setBookings(data.bookings || []);
      } catch (error) {
        setError(
          error.message || "Something went wrong"
        );
      } finally {
        setLoading(false);
      }
    };

    getBookings();
  }, []);

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "long",
      year: "numeric",
    });
  };

  if (loading) {
    return (
      <main className="min-h-screen bg-[#080808] px-6 py-28 text-white">
        <div className="mx-auto max-w-5xl">
          <p className="text-white/50">
            Loading your bookings...
          </p>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#080808] px-6 py-28 text-white">
      <div className="mx-auto max-w-5xl">

        <div className="mb-10">
          <p className="text-sm uppercase tracking-[0.25em] text-white/50">
            Booking History
          </p>

          <h1 className="mt-3 text-4xl font-semibold">
            My Bookings
          </h1>

          <p className="mt-3 text-white/50">
            View all your bookings and payment details.
          </p>
        </div>

        {error && (
          <div className="rounded-2xl border border-red-500/20 bg-red-500/10 p-5 text-red-400">
            {error}
          </div>
        )}

        {!error && bookings.length === 0 && (
          <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-10 text-center">
            <h2 className="text-xl font-semibold">
              No bookings yet
            </h2>

            <p className="mt-2 text-white/50">
              Your bookings will appear here.
            </p>

            <a
              href="/booking"
              className="mt-6 inline-block rounded-full bg-white px-6 py-3 text-sm font-medium text-black"
            >
              Book Now
            </a>
          </div>
        )}

        <div className="space-y-5">
          {bookings.map((booking) => (
            <div
              key={booking.id}
              className="rounded-2xl border border-white/10 bg-white/[0.03] p-6"
            >
              <div className="flex flex-col justify-between gap-4 md:flex-row">
                <div>
                  <p className="text-sm text-white/40">
                    Theatre
                  </p>

                  <h2 className="mt-2 text-2xl font-semibold">
                    {booking.theater?.name || "Theatre"}
                  </h2>

                  <p className="mt-2 text-sm text-white/40">
                    Booking ID: {booking.id}
                  </p>
                </div>

                <div
                  className={`h-fit rounded-full px-4 py-2 text-xs font-medium ${
                    booking.status === "CONFIRMED"
                      ? "bg-green-500/10 text-green-400"
                      : booking.status === "PENDING"
                      ? "bg-yellow-500/10 text-yellow-400"
                      : "bg-red-500/10 text-red-400"
                  }`}
                >
                  {booking.status}
                </div>
              </div>

              <div className="mt-6 grid gap-5 sm:grid-cols-2 md:grid-cols-4">
                <div>
                  <p className="text-xs text-white/40">
                    Date
                  </p>

                  <p className="mt-1 text-sm">
                    {formatDate(booking.bookingDate)}
                  </p>
                </div>

                <div>
                  <p className="text-xs text-white/40">
                    Time
                  </p>

                  <p className="mt-1 text-sm">
                    {booking.startTime} - {booking.endTime}
                  </p>
                </div>

                <div>
                  <p className="text-xs text-white/40">
                    Amount
                  </p>

                  <p className="mt-1 text-sm font-semibold">
                    ₹
                    {booking.totalAmount.toLocaleString(
                      "en-IN"
                    )}
                  </p>
                </div>

                <div>
                  <p className="text-xs text-white/40">
                    Payment
                  </p>

                  <p className="mt-1 text-sm">
                    {booking.payment?.status || "Not Paid"}
                  </p>
                </div>
              </div>

              <div className="mt-6 border-t border-white/10 pt-5">
                <p className="text-xs text-white/40">
                  Booked on{" "}
                  {formatDate(booking.createdAt)}
                </p>

                {booking.payment?.razorpayPaymentId && (
                  <p className="mt-2 break-all text-xs text-white/30">
                    Payment ID:{" "}
                    {booking.payment.razorpayPaymentId}
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>

      </div>
    </main>
  );
}