"use client";

import { useState } from "react";

export default function AIPlanner() {
    const [occasion, setOccasion] = useState("Birthday");
    const [budget, setBudget] = useState("");
    const [guests, setGuests] = useState("");
    const [recommendation, setRecommendation] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();

        setError("");
        setRecommendation(null);

        const budgetAmount = Number(budget);
        const guestCount = Number(guests);

        if (!budgetAmount || budgetAmount <= 0) {
            setError("Please enter a valid budget.");
            return;
        }

        if (!guestCount || guestCount <= 0) {
            setError("Please enter a valid guest count.");
            return;
        }

        try {
            setLoading(true);

            const response = await fetch("/api/ai-planner", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    occasion,
                    budget: budgetAmount,
                    guests: guestCount,
                }),
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(
                    data.message || "Failed to generate recommendation"
                );
            }

            setRecommendation(data.recommendation);
        } catch (error) {
            setError(error.message || "Something went wrong");
        } finally {
            setLoading(false);
        }
    };

    return (
        <section className="bg-[#080808] px-6 py-24 text-white">
            <div className="mx-auto max-w-7xl">
                <div className="grid gap-12 rounded-3xl border border-white/10 bg-white/[0.03] p-8 md:p-12 lg:grid-cols-2">
                    <div>
                        <p className="text-sm uppercase tracking-[0.25em] text-white/50">
                            Experience Planner
                        </p>

                        <h2 className="mt-4 text-4xl font-semibold leading-tight md:text-5xl">
                            Not sure what to book?
                        </h2>

                        <p className="mt-5 max-w-lg leading-7 text-white/50">
                            Tell us about your occasion, budget and guests. We will
                            help you find an experience that fits your celebration.
                        </p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-5">
                        <div>
                            <label className="mb-2 block text-sm text-white/70">
                                What is the occasion?
                            </label>

                            <select
                                value={occasion}
                                onChange={(e) => setOccasion(e.target.value)}
                                className="w-full rounded-xl border border-white/10 bg-black px-4 py-3 text-sm outline-none"
                            >
                                <option>Birthday</option>
                                <option>Anniversary</option>
                                <option>Date Night</option>
                                <option>Proposal</option>
                                <option>Movie Night</option>
                            </select>
                        </div>

                        <div>
                            <label className="mb-2 block text-sm text-white/70">
                                Your budget
                            </label>

                            <input
                                type="number"
                                min="1"
                                value={budget}
                                onChange={(e) => setBudget(e.target.value)}
                                placeholder="Enter your budget"
                                className="w-full rounded-xl border border-white/10 bg-black px-4 py-3 text-sm outline-none"
                            />
                        </div>

                        <div>
                            <label className="mb-2 block text-sm text-white/70">
                                Number of guests
                            </label>

                            <input
                                type="number"
                                min="1"
                                value={guests}
                                onChange={(e) => setGuests(e.target.value)}
                                placeholder="How many guests?"
                                className="w-full rounded-xl border border-white/10 bg-black px-4 py-3 text-sm outline-none"
                            />
                        </div>

                        {error && (
                            <div className="rounded-xl border border-red-500/20 bg-red-500/10 p-4">
                                <p className="text-sm text-red-400">{error}</p>
                            </div>
                        )}

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full rounded-xl bg-white py-3.5 text-sm font-medium text-black hover:bg-gray-200 disabled:cursor-not-allowed disabled:opacity-50"
                        >
                            {loading
                                ? "AI is creating your plan..."
                                : "Get My Recommendation"}
                        </button>
                    </form>
                </div>

                {recommendation && (
                    <div className="mt-8 rounded-3xl border border-white/10 bg-white/[0.03] p-7 md:p-10">
                        <p className="text-sm uppercase tracking-[0.2em] text-white/40">
                            AI Recommendation
                        </p>

                        <h2 className="mt-3 text-2xl font-semibold">
                            Your perfect experience
                        </h2>

                        <p className="mt-3 leading-6 text-white/50">
                            {recommendation.reason}
                        </p>

                        {recommendation.theater && (
                            <div className="mt-8 rounded-xl border border-white/10 bg-black p-5">
                                <div className="flex flex-col justify-between gap-4 sm:flex-row">
                                    <div>
                                        <p className="text-sm text-white/40">
                                            Recommended Theatre
                                        </p>

                                        <h3 className="mt-2 text-xl font-semibold">
                                            {recommendation.theater.name}
                                        </h3>

                                        <p className="mt-1 text-sm text-white/50">
                                            Up to {recommendation.theater.maxCapacity}{" "}
                                            guests
                                        </p>

                                        <div className="mt-3 space-y-1 text-sm text-white/50">
                                            <p>{recommendation.theater.screen}</p>
                                            <p>{recommendation.theater.sound}</p>
                                        </div>
                                    </div>

                                    <p className="text-lg font-semibold">
                                        ₹
                                        {recommendation.theater.basePrice.toLocaleString(
                                            "en-IN"
                                        )}
                                    </p>
                                </div>
                            </div>
                        )}

                        <div className="mt-5 rounded-xl border border-white/10 bg-black p-5">
                            <p className="text-sm text-white/40">
                                Recommended Add-ons
                            </p>

                            {recommendation.addons?.length === 0 ? (
                                <p className="mt-4 text-sm text-white/50">
                                    No add-ons recommended for this plan.
                                </p>
                            ) : (
                                <div className="mt-4 space-y-3">
                                    {recommendation.addons.map((addon) => (
                                        <div
                                            key={addon.id}
                                            className="flex justify-between gap-4 text-sm"
                                        >
                                            <div>
                                                <p>{addon.name}</p>

                                                {addon.description && (
                                                    <p className="mt-1 text-xs text-white/40">
                                                        {addon.description}
                                                    </p>
                                                )}
                                            </div>

                                            <span className="whitespace-nowrap text-white/60">
                                                ₹
                                                {addon.price.toLocaleString(
                                                    "en-IN"
                                                )}
                                            </span>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>

                        <div className="mt-5 rounded-xl border border-white/10 bg-white/[0.05] p-5">
                            <div className="flex items-center justify-between">
                                <span className="text-white/50">
                                    Estimated Total
                                </span>

                                <span className="text-2xl font-semibold">
                                    ₹
                                    {recommendation.estimatedTotal.toLocaleString(
                                        "en-IN"
                                    )}
                                </span>
                            </div>
                        </div>

                        {recommendation.theater && (
                            <a
                                href={`/booking?theaterId=${recommendation.theater.id}`}
                                className="mt-6 block rounded-xl bg-white py-3.5 text-center font-medium text-black hover:bg-gray-200"
                            >
                                Book This Experience
                            </a>
                        )}
                    </div>
                )}
            </div>
        </section>
    );
}