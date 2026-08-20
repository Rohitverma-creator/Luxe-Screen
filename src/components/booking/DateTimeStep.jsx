"use client";

const timeSlots = [
  {
    label: "10:00 AM",
    startTime: "10:00",
    endTime: "12:00",
  },
  {
    label: "12:00 PM",
    startTime: "12:00",
    endTime: "14:00",
  },
  {
    label: "02:00 PM",
    startTime: "14:00",
    endTime: "16:00",
  },
  {
    label: "04:00 PM",
    startTime: "16:00",
    endTime: "18:00",
  },
  {
    label: "06:00 PM",
    startTime: "18:00",
    endTime: "20:00",
  },
  {
    label: "08:00 PM",
    startTime: "20:00",
    endTime: "22:00",
  },
];

export default function DateTimeStep({
  bookingData,
  setBookingData,
}) {
  const selectTime = (slot) => {
    setBookingData((prev) => ({
      ...prev,
      time: slot.label,
      startTime: slot.startTime,
      endTime: slot.endTime,
    }));
  };

  return (
    <div>
    

      <div>
        <label className="mb-2 block text-sm text-white/60">
          Select your date
        </label>

        <input
          type="date"
          value={bookingData.date}
          min={new Date().toISOString().split("T")[0]}
          onChange={(e) =>
            setBookingData((prev) => ({
              ...prev,
              date: e.target.value,
            }))
          }
          className="rounded-xl border border-white/10 bg-black px-4 py-3"
        />
      </div>

   

      <div className="mt-8">
        <p className="mb-4 text-sm text-white/60">
          Select time
        </p>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {timeSlots.map((slot) => (
            <button
              key={slot.startTime}
              type="button"
              onClick={() => selectTime(slot)}
              className={`rounded-xl border px-4 py-3 text-sm ${
                bookingData.startTime === slot.startTime
                  ? "border-white bg-white text-black"
                  : "border-white/10 bg-black text-white"
              }`}
            >
              {slot.label}
            </button>
          ))}
        </div>

       

        {bookingData.startTime && (
          <p className="mt-4 text-sm text-white/50">
            Selected: {bookingData.startTime} -{" "}
            {bookingData.endTime}
          </p>
        )}
      </div>
    </div>
  );
}