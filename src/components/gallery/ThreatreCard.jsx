"use client";

import Link from "next/link";
import { useState } from "react";

export default function TheatreCard({ theatre }) {
  const [lightboxOpen, setLightboxOpen] = useState(false);

  return (
    <>
      <div className="overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03]">
        <div
          className="group h-64 cursor-zoom-in overflow-hidden"
          onClick={() => setLightboxOpen(true)}
        >
          <img
            src={theatre.image}
            alt={theatre.name}
            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
          />
        </div>

        <div className="p-5">
          <h3 className="text-xl font-medium">
            {theatre.name}
          </h3>

          <p className="mt-2 text-sm text-white/50">
            {theatre.capacity}
          </p>

          <div className="mt-4 flex gap-2">
            <span className="rounded-full bg-white/10 px-3 py-1 text-xs">
              {theatre.screen}
            </span>

            <span className="rounded-full bg-white/10 px-3 py-1 text-xs">
              {theatre.sound}
            </span>
          </div>

          <div className="mt-5 flex items-center justify-between">
            <span>{theatre.price}</span>

            <Link
              href={`/booking?theaterId=${theatre.id}`}
              className="rounded-full bg-white px-4 py-2 text-sm text-black"
              onClick={(e) => e.stopPropagation()}
            >
              Book
            </Link>
          </div>
        </div>
      </div>

      {lightboxOpen && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-6"
          onClick={() => setLightboxOpen(false)}
        >
          <button
            type="button"
            onClick={() => setLightboxOpen(false)}
            className="absolute right-6 top-6 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white text-xl text-black"
            aria-label="Close image"
          >
            ×
          </button>

          <div
            className="relative max-h-[90vh] max-w-5xl"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={theatre.image}
              alt={theatre.name}
              className="max-h-[85vh] max-w-full rounded-2xl object-contain"
            />

            <p className="mt-3 text-center text-sm text-white/70">
              {theatre.name}
            </p>
          </div>
        </div>
      )}
    </>
  );
}