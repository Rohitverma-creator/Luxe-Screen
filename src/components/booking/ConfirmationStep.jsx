export default function ConfirmationStep({ bookingData }) {
  const total = bookingData.totalAmount || 0;

  return (
    <div>
      <div className="text-center">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-white text-2xl text-black">
          ✓
        </div>

        <h3 className="mt-6 text-2xl font-semibold">
          Your experience is ready
        </h3>

        <p className="mt-2 text-sm text-white/50">
          Your payment has been successfully completed.
        </p>
      </div>

      <div className="mt-10 grid gap-5 md:grid-cols-2">
        <div className="rounded-2xl border border-white/10 bg-black p-5">
          <p className="text-sm text-white/40">
            Date & Time
          </p>

          <p className="mt-2">
            {bookingData.date || "Not selected"}
          </p>

          <p className="mt-1 text-white/50">
            {bookingData.time || "Time not selected"}
          </p>
        </div>

        <div className="rounded-2xl border border-white/10 bg-black p-5">
          <p className="text-sm text-white/40">
            Theatre
          </p>

          <p className="mt-2">
            {bookingData.theatre?.name || "Not selected"}
          </p>

          <p className="mt-1 text-white/50">
            {bookingData.theatre?.maxCapacity
              ? `${bookingData.theatre.maxCapacity} guests`
              : ""}
          </p>
        </div>

        <div className="rounded-2xl border border-white/10 bg-black p-5">
          <p className="text-sm text-white/40">
            Contact
          </p>

          <p className="mt-2">
            {bookingData.contact?.name || "Not provided"}
          </p>

          <p className="mt-1 text-white/50">
            {bookingData.contact?.email || ""}
          </p>

          <p className="mt-1 text-white/50">
            {bookingData.contact?.phone || ""}
          </p>
        </div>

        <div className="rounded-2xl border border-white/10 bg-black p-5">
          <p className="text-sm text-white/40">
            Occasion
          </p>

          <p className="mt-2">
            {bookingData.occasion?.type || "Not selected"}
          </p>

          <p className="mt-1 text-white/50">
            {bookingData.occasion?.guests || 0} guests
          </p>
        </div>
      </div>

      <div className="mt-5 rounded-2xl border border-white/10 bg-black p-5">
        <p className="text-sm text-white/40">
          Add-ons
        </p>

        <div className="mt-4 space-y-3 text-sm">
          <div className="flex justify-between">
            <span className="text-white/50">
              Cake
            </span>

            <span>
              {bookingData.cake?.name || "Not selected"}
            </span>
          </div>

          <div className="flex justify-between">
            <span className="text-white/50">
              Decoration
            </span>

            <span>
              {bookingData.decor?.name || "Not selected"}
            </span>
          </div>

          <div className="flex justify-between">
            <span className="text-white/50">
              Gifts
            </span>

            <span>
              {bookingData.gifts?.length || 0} selected
            </span>
          </div>
        </div>
      </div>

      <div className="mt-5 rounded-2xl border border-white/10 bg-white/[0.05] p-6">
        <div className="flex items-center justify-between">
          <span className="text-white/50">
            Total Amount
          </span>

          <span className="text-2xl font-semibold">
            ₹{total.toLocaleString("en-IN")}
          </span>
        </div>

        <p className="mt-2 text-right text-xs text-white/40">
          Payment:{" "}
          {bookingData.payment?.method || "Not selected"}
        </p>
      </div>
    </div>
  );
}