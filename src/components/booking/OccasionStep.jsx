"use client";

const occasions = [
  "Birthday",
  "Anniversary",
  "Date Night",
  "Proposal",
  "Movie Night",
  "Other",
];

export default function OccasionStep({
  bookingData,
  setBookingData,
}) {
  const selectOccasion = (occasion) => {
    setBookingData((prev) => ({
      ...prev,
      occasion: {
        ...prev.occasion,
        type: occasion,
      },
    }));
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    setBookingData((prev) => ({
      ...prev,
      occasion: {
        ...prev.occasion,
        [name]: value,
      },
    }));
  };

  return (
    <div className="space-y-6">
      <div>
        <label className="mb-3 block text-sm text-white/60">
          Select your occasion
        </label>

        <div className="grid gap-3 sm:grid-cols-2 md:grid-cols-3">
          {occasions.map((occasion) => (
            <button
              key={occasion}
              type="button"
              onClick={() => selectOccasion(occasion)}
              className={`rounded-xl border px-4 py-3 text-sm ${
                bookingData.occasion.type === occasion
                  ? "border-white bg-white text-black"
                  : "border-white/10 bg-black text-white"
              }`}
            >
              {occasion}
            </button>
          ))}
        </div>
      </div>

      <div>
        <label className="mb-2 block text-sm text-white/60">
          Number of guests
        </label>

        <input
          type="number"
          name="guests"
          min="1"
          value={bookingData.occasion.guests}
          onChange={handleChange}
          placeholder="How many guests?"
          className="w-full rounded-xl border border-white/10 bg-black px-4 py-3 outline-none focus:border-white/30"
        />
      </div>

      <div>
        <label className="mb-2 block text-sm text-white/60">
          Additional message
        </label>

        <textarea
          name="message"
          rows="4"
          value={bookingData.occasion.message}
          onChange={handleChange}
          placeholder="Tell us anything special about your occasion"
          className="w-full resize-none rounded-xl border border-white/10 bg-black px-4 py-3 outline-none focus:border-white/30"
        />
      </div>
    </div>
  );
}