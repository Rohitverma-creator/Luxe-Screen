"use client";

import { useEffect, useState } from "react";
import GalleryFilters from "../../components/gallery/GalleryFilters";
import TheatreCard from "../../components/gallery/ThreatreCard";

const theatreImages = [
  "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1595769816263-9b910be24d5f?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1543536448-d209d2d13a1c?auto=format&fit=crop&w=900&q=80",
];

export default function Gallery() {
  const [theatres, setTheatres] = useState([]);
  const [search, setSearch] = useState("");
  const [type, setType] = useState("all");
  const [sort, setSort] = useState("default");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const getTheatres = async () => {
      try {
        const response = await fetch("/api/theaters");

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Failed to fetch theatres");
        }

        const formattedTheatres = data.theaters.map((theatre, index) => ({
          ...theatre,
          price: theatre.basePrice,
          capacity: `Up to ${theatre.maxCapacity} guests`,
          type:
            theatre.name === "Luxe Royale"
              ? "premium"
              : theatre.name === "Luxe Premium"
              ? "celebrations"
              : "couples",
          image: theatreImages[index % theatreImages.length],
        }));

        setTheatres(formattedTheatres);
      } catch (error) {
        console.error("Error fetching theatres:", error);
      } finally {
        setLoading(false);
      }
    };

    getTheatres();
  }, []);

  let filteredTheatres = theatres.filter((theatre) => {
    const matchesSearch = theatre.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesType =
      type === "all" || theatre.type === type;

    return matchesSearch && matchesType;
  });

  if (sort === "low") {
    filteredTheatres.sort((a, b) => a.price - b.price);
  }

  if (sort === "high") {
    filteredTheatres.sort((a, b) => b.price - a.price);
  }

  return (
    <main className="min-h-screen bg-[#080808] px-6 py-28 text-white">
      <div className="mx-auto max-w-7xl">

        <div className="mb-12">
          <p className="text-sm uppercase tracking-[0.25em] text-white/50">
            Gallery
          </p>

          <h1 className="mt-3 text-4xl font-semibold md:text-5xl">
            Find your perfect theatre
          </h1>

          <p className="mt-4 max-w-2xl text-white/50">
            Explore our private theatre spaces and choose the one that fits
            your occasion.
          </p>
        </div>

        <GalleryFilters
          search={search}
          setSearch={setSearch}
          type={type}
          setType={setType}
          sort={sort}
          setSort={setSort}
        />

        {loading ? (
          <p className="mt-10 text-center text-white/50">
            Loading theatres...
          </p>
        ) : (
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredTheatres.map((theatre) => (
              <TheatreCard
                key={theatre.id}
                theatre={{
                  ...theatre,
                  price: `₹${theatre.price.toLocaleString("en-IN")}`,
                }}
              />
            ))}
          </div>
        )}

        {!loading && filteredTheatres.length === 0 && (
          <p className="mt-10 text-center text-white/50">
            No theatre found.
          </p>
        )}

      </div>
    </main>
  );
}