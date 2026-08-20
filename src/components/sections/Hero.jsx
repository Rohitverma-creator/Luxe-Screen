"use client";

import { useEffect, useState } from "react";

const slides = [
  {
    image:
      "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=1600&q=80",
    title: "Your movie.",
  },
  {
    image:
      "https://images.unsplash.com/photo-1595769816263-9b910be24d5f?auto=format&fit=crop&w=1600&q=80",
    title: "Your moment.",
  },
  {
    image:
      "https://images.unsplash.com/photo-1543536448-d209d2d13a1c?auto=format&fit=crop&w=1600&q=80",
    title: "Your private theatre.",
  },
];

export default function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative min-h-screen overflow-hidden">
      {slides.map((slide, index) => (
        <div
          key={slide.image}
          className={`absolute inset-0 bg-cover bg-center transition-opacity duration-1000 ${
            index === currentSlide
              ? "opacity-100"
              : "opacity-0"
          }`}
          style={{
            backgroundImage: `url('${slide.image}')`,
          }}
        />
      ))}

      <div className="absolute inset-0 bg-black/60" />

      <div className="relative mx-auto flex min-h-screen max-w-7xl items-center px-6">
        <div className="max-w-2xl pt-20">
          <p className="mb-4 text-sm uppercase tracking-[0.3em] text-white/60">
            Private Cinema Experience
          </p>

          <h1 className="text-5xl font-light leading-tight md:text-7xl">
            Your movie.
            <br />
            Your moment.
            <br />
            <span className="font-semibold">
              Your private theatre.
            </span>
          </h1>

          <p className="mt-6 max-w-lg leading-7 text-white/60">
            Enjoy movies, celebrations and special moments
            in your own private theatre.
          </p>

          <a
            href="/booking"
            className="mt-8 inline-block rounded-full bg-white px-7 py-3.5 text-sm font-medium text-black hover:bg-gray-200"
          >
            Book Your Experience
          </a>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 flex -translate-x-1/2 gap-2">
        {slides.map((_, index) => (
          <button
            key={index}
            type="button"
            onClick={() => setCurrentSlide(index)}
            className={`h-2 rounded-full transition-all ${
              index === currentSlide
                ? "w-8 bg-white"
                : "w-2 bg-white/40"
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </section>
  );
}