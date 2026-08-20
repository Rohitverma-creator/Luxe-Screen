const services = [
  {
    title: "Private Cinema",
    text: "Enjoy your favourite movies in a theatre reserved just for you.",
  },
  {
    title: "Special Celebrations",
    text: "Make birthdays, anniversaries and special occasions memorable.",
  },
  {
    title: "Date Night",
    text: "Spend quality time together in a private cinematic setting.",
  },
];

export default function Services() {
  return (
    <section className="bg-[#080808] px-6 py-24">
      <div className="mx-auto max-w-7xl">

        <div className="mb-12">
          <p className="text-sm uppercase tracking-[0.25em] text-white/50">
            What we offer
          </p>

          <h2 className="mt-3 text-4xl font-semibold">
            Experiences made for you
          </h2>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {services.map((service, index) => (
            <div
              key={service.title}
              className="rounded-2xl border border-white/10 bg-white/[0.03] p-7"
            >
              <span className="text-sm text-white/40">
                0{index + 1}
              </span>

              <h3 className="mt-10 text-2xl font-medium">
                {service.title}
              </h3>

              <p className="mt-4 leading-7 text-white/50">
                {service.text}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}