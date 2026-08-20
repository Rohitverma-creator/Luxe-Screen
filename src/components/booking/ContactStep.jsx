"use client";

export default function ContactStep({
  bookingData,
  setBookingData,
}) {
  const handleChange = (e) => {
    const { name, value } = e.target;

    setBookingData((prev) => ({
      ...prev,
      contact: {
        ...prev.contact,
        [name]: value,
      },
    }));
  };

  return (
    <div className="space-y-5">
      <div>
        <label className="mb-2 block text-sm text-white/60">
          Full Name
        </label>

        <input
          type="text"
          name="name"
          value={bookingData.contact.name}
          onChange={handleChange}
          placeholder="Enter your name"
          required
          className="w-full rounded-xl border border-white/10 bg-black px-4 py-3 outline-none focus:border-white/30"
        />
      </div>

      <div>
        <label className="mb-2 block text-sm text-white/60">
          Email
        </label>

        <input
          type="email"
          name="email"
          value={bookingData.contact.email}
          onChange={handleChange}
          placeholder="Enter your email"
          required
          className="w-full rounded-xl border border-white/10 bg-black px-4 py-3 outline-none focus:border-white/30"
        />
      </div>

      <div>
        <label className="mb-2 block text-sm text-white/60">
          Phone Number
        </label>

        <input
          type="tel"
          name="phone"
          value={bookingData.contact.phone}
          onChange={handleChange}
          placeholder="Enter your phone number"
          required
          className="w-full rounded-xl border border-white/10 bg-black px-4 py-3 outline-none focus:border-white/30"
        />
      </div>

      <div>
        <label className="mb-2 block text-sm text-white/60">
          Special Request
        </label>

        <textarea
          name="request"
          value={bookingData.contact.request}
          onChange={handleChange}
          rows="4"
          placeholder="Any special request?"
          className="w-full resize-none rounded-xl border border-white/10 bg-black px-4 py-3 outline-none focus:border-white/30"
        />
      </div>
    </div>
  );
}