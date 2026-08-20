const theatres = [
    {
        name: "Luxe Classic",
        price: "₹2,999",
        capacity: "Up to 4 guests",
        screen: "4K Screen",
        sound: "Premium Sound",
        image:
            "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=900&q=80",
    },
    {
        name: "Luxe Premium",
        price: "₹3,999",
        capacity: "Up to 6 guests",
        screen: "4K Screen",
        sound: "Dolby Sound",
        image:
            "https://images.unsplash.com/photo-1595769816263-9b910be24d5f?auto=format&fit=crop&w=900&q=80",
    },
    {
        name: "Luxe Royale",
        price: "₹5,999",
        capacity: "Up to 10 guests",
        screen: "4K Ultra HD",
        sound: "Dolby Atmos",
        image:
            "https://images.unsplash.com/photo-1543536448-d209d2d13a1c?auto=format&fit=crop&w=900&q=80",
    },
];

export default function FeaturedTheatres() {
    return (
        <section className="bg-[#0b0b0b] px-6 py-24">
            <div className="mx-auto max-w-7xl">

                <div className="flex items-end justify-between">
                    <div>
                        <p className="text-sm uppercase tracking-[0.25em] text-white/50">
                            Our Theatres
                        </p>

                        <h2 className="mt-3 text-4xl font-semibold">
                            Find your perfect space
                        </h2>
                    </div>

                    <a
                        href="/gallery"
                        className="hidden text-sm text-white/60 hover:text-white md:block"
                    >
                        View all →
                    </a>
                </div>

                <div className="mt-12 grid gap-6 md:grid-cols-3">
                    {theatres.map((theatre) => (
                        <div
                            key={theatre.name}
                            className="overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03]"
                        >
                            <div className="h-64 overflow-hidden">
                                <img
                                    src={theatre.image}
                                    alt={theatre.name}
                                    className="h-full w-full object-cover transition duration-500 hover:scale-105"
                                />
                            </div>

                            <div className="p-6">
                                <h3 className="text-2xl font-medium">
                                    {theatre.name}
                                </h3>

                                <p className="mt-2 text-sm text-white/50">
                                    {theatre.capacity}
                                </p>

                                <div className="mt-5 flex gap-2">
                                    <span className="rounded-full bg-white/10 px-3 py-1 text-xs">
                                        {theatre.screen}
                                    </span>

                                    <span className="rounded-full bg-white/10 px-3 py-1 text-xs">
                                        {theatre.sound}
                                    </span>
                                </div>

                                <div className="mt-6 flex items-center justify-between">
                                    <div>
                                        <p className="text-xs text-white/40">
                                            Starting from
                                        </p>

                                        <p className="mt-1 text-lg">
                                            {theatre.price}
                                        </p>
                                    </div>

                                    <a
                                        href="/booking"
                                        className="rounded-full bg-white px-5 py-2.5 text-sm font-medium text-black hover:bg-gray-200"
                                    >
                                        Book
                                    </a>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

            </div>
        </section>
    );
}