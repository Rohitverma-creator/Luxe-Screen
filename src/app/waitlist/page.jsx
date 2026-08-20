"use client";

import { useEffect, useState } from "react";

export default function WaitlistPage() {
  const [theatres, setTheatres] = useState([]);
  const [theatreId, setTheatreId] = useState("");
  const [bookingDate, setBookingDate] = useState("");
  const [startTime, setStartTime] = useState("");

  const [loadingTheatres, setLoadingTheatres] = useState(true);
  const [loading, setLoading] = useState(false);

  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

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

        setTheatres(data.theaters || []);
      } catch (error) {
        setError(
          error.message || "Failed to load theatres"
        );
      } finally {
        setLoadingTheatres(false);
      }
    };

    getTheatres();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setMessage("");

    if (!theatreId) {
      setError("Please select a theatre.");
      return;
    }

    if (!bookingDate) {
      setError("Please select a date.");
      return;
    }

    if (!startTime) {
      setError("Please select a time.");
      return;
    }

    try {
      setLoading(true);

      const response = await fetch("/api/waitlist", {
        method: "POST",
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          theaterId: theatreId,
          bookingDate,
          startTime,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "Failed to join waitlist"
        );
      }

      setMessage(
        "You have been successfully added to the waitlist."
      );

      setTheatreId("");
      setBookingDate("");
      setStartTime("");
    } catch (error) {
      setError(
        error.message || "Something went wrong"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-[#080808] px-6 py-28 text-white">
      <div className="mx-auto max-w-3xl">

        {/* Header */}
        <div className="text-center">
          <p className="text-sm uppercase tracking-[0.25em] text-white/50">
            Waitlist
          </p>

          <h1 className="mt-4 text-4xl font-semibold md:text-5xl">
            Join the waitlist
          </h1>

          <p className="mx-auto mt-4 max-w-2xl leading-7 text-white/50">
            Didn&apos;t find the slot you wanted?
            Join our waitlist and we&apos;ll keep your
            request on record.
          </p>
        </div>

        {/* Form */}
        <form
          onSubmit={handleSubmit}
          className="mt-12 rounded-2xl border border-white/10 bg-white/[0.03] p-7 md:p-10"
        >
          <div className="space-y-6">

            {/* Theatre */}
            <div>
              <label className="mb-2 block text-sm text-white/70">
                Select Theatre
              </label>

              <select
                value={theatreId}
                onChange={(e) =>
                  setTheatreId(e.target.value)
                }
                disabled={loadingTheatres}
                className="w-full rounded-xl border border-white/10 bg-black px-4 py-3 outline-none disabled:opacity-50"
              >
                <option value="">
                  {loadingTheatres
                    ? "Loading theatres..."
                    : "Select a theatre"}
                </option>

                {theatres.map((theatre) => (
                  <option
                    key={theatre.id}
                    value={theatre.id}
                  >
                    {theatre.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Date */}
            <div>
              <label className="mb-2 block text-sm text-white/70">
                Preferred Date
              </label>

              <input
                type="date"
                value={bookingDate}
                min={
                  new Date()
                    .toISOString()
                    .split("T")[0]
                }
                onChange={(e) =>
                  setBookingDate(e.target.value)
                }
                className="w-full rounded-xl border border-white/10 bg-black px-4 py-3 text-white outline-none"
              />
            </div>

            {/* Time */}
            <div>
              <label className="mb-2 block text-sm text-white/70">
                Preferred Time
              </label>

              <input
                type="time"
                value={startTime}
                onChange={(e) =>
                  setStartTime(e.target.value)
                }
                className="w-full rounded-xl border border-white/10 bg-black px-4 py-3 text-white outline-none"
              />
            </div>

            {/* Error */}
            {error && (
              <div className="rounded-xl border border-red-500/20 bg-red-500/10 p-4">
                <p className="text-sm text-red-400">
                  {error}
                </p>
              </div>
            )}

            {/* Success */}
            {message && (
              <div className="rounded-xl border border-green-500/20 bg-green-500/10 p-4">
                <p className="text-sm text-green-400">
                  {message}
                </p>
              </div>
            )}

            <button
              type="submit"
              disabled={loading || loadingTheatres}
              className="w-full rounded-xl bg-white py-3.5 font-medium text-black hover:bg-gray-200 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {loading
                ? "Joining Waitlist..."
                : "Join Waitlist"}
            </button>

          </div>
        </form>

      </div>
    </main>
  );
}