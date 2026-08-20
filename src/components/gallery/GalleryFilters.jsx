"use client";

export default function GalleryFilters({
  search,
  setSearch,
  type,
  setType,
  sort,
  setSort,
}) {
  return (
    <div className="grid gap-4 md:grid-cols-3">
      <input
        type="text"
        placeholder="Search theatre..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm outline-none"
      />

      <select
        value={type}
        onChange={(e) => setType(e.target.value)}
        className="rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm outline-none"
      >
        <option value="all">All Theatres</option>
        <option value="couples">Couples</option>
        <option value="celebrations">Celebrations</option>
        <option value="premium">Premium</option>
      </select>

      <select
        value={sort}
        onChange={(e) => setSort(e.target.value)}
        className="rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm outline-none"
      >
        <option value="default">Sort by</option>
        <option value="low">Price: Low to High</option>
        <option value="high">Price: High to Low</option>
      </select>
    </div>
  );
}