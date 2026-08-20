const questions = [
  {
    question: "How can I book a private theatre?",
    answer:
      "Choose your preferred date, time and theatre, then complete the booking steps.",
  },
  {
    question: "Can I add a cake or decoration?",
    answer:
      "Yes, cakes, decorations and gifts can be selected as add-ons during the booking process.",
  },
  {
    question: "How many guests can I bring?",
    answer:
      "The guest limit depends on the theatre you select. The capacity will be shown before booking.",
  },
  {
    question: "Can I choose a specific time slot?",
    answer:
      "Yes, you can select from the available time slots for your chosen date.",
  },
];

export default function FAQ() {
  return (
    <section className="bg-[#0b0b0b] px-6 py-24" id="faq">
      <div className="mx-auto max-w-4xl">

        <div className="mb-12">
          <p className="text-sm uppercase tracking-[0.25em] text-white/50">
            FAQ
          </p>

          <h2 className="mt-3 text-4xl font-semibold">
            Frequently asked questions
          </h2>
        </div>

        <div className="space-y-3">
          {questions.map((item) => (
            <details
              key={item.question}
              className="rounded-xl border border-white/10 bg-white/[0.03] p-5"
            >
              <summary className="cursor-pointer text-base font-medium">
                {item.question}
              </summary>

              <p className="mt-4 text-sm leading-6 text-white/50">
                {item.answer}
              </p>
            </details>
          ))}
        </div>

      </div>
    </section>
  );
}