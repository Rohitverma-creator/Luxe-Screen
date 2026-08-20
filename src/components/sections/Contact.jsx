"use client";

import { useState } from "react";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [status, setStatus] = useState("");

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.name || !form.email || !form.message) {
      setStatus("Please fill in all fields.");
      return;
    }

    setStatus(
      "Thank you! Your message has been received."
    );

    setForm({
      name: "",
      email: "",
      message: "",
    });
  };

  return (
    <section className="bg-[#080808] px-6 py-24">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-10 rounded-3xl border border-white/10 bg-white/[0.03] p-8 md:p-12 lg:grid-cols-2">
          <div>
            <p className="text-sm uppercase tracking-[0.25em] text-white/50">
              Get in touch
            </p>

            <h2 className="mt-4 text-4xl font-semibold">
              Have a question?
            </h2>

            <p className="mt-5 max-w-md leading-7 text-white/50">
              Want to know more about our theatres or need
              help with your booking? Send us a message and
              our team will get back to you.
            </p>
          </div>

          <form
            onSubmit={handleSubmit}
            className="space-y-4"
          >
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Your name"
              className="w-full rounded-xl border border-white/10 bg-black px-4 py-3 text-sm outline-none"
            />

            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="Your email"
              className="w-full rounded-xl border border-white/10 bg-black px-4 py-3 text-sm outline-none"
            />

            <textarea
              name="message"
              value={form.message}
              onChange={handleChange}
              rows="4"
              placeholder="Your message"
              className="w-full resize-none rounded-xl border border-white/10 bg-black px-4 py-3 text-sm outline-none"
            />

            <button
              type="submit"
              className="rounded-xl bg-white px-6 py-3 text-sm font-medium text-black hover:bg-gray-200"
            >
              Send Message
            </button>

            {status && (
              <p className="text-sm text-white/60">
                {status}
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}