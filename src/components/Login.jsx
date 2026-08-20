"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function Login() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);
      setError("");

      const response = await fetch("/api/auth/login", {
        method: "POST",
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email,
          password,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "Login failed"
        );
      }

      router.push("/");
    } catch (error) {
      setError(
        error.message || "Something went wrong"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-[#080808] px-6 py-28 text-white">
      <div className="mx-auto max-w-md">

        <div className="mb-8">
          <p className="text-sm uppercase tracking-[0.25em] text-white/50">
            Welcome Back
          </p>

          <h1 className="mt-3 text-4xl font-semibold">
            Login
          </h1>

          <p className="mt-3 text-white/50">
            Login to continue your experience.
          </p>
        </div>

        <form
          onSubmit={handleLogin}
          className="rounded-2xl border border-white/10 bg-white/[0.03] p-7"
        >
          <div>
            <label className="mb-2 block text-sm text-white/60">
              Email
            </label>

            <input
              type="email"
              value={email}
              onChange={(e) =>
                setEmail(e.target.value)
              }
              placeholder="Enter your email"
              required
              className="w-full rounded-xl border border-white/10 bg-black px-4 py-3 outline-none focus:border-white/30"
            />
          </div>

          <div className="mt-5">
            <label className="mb-2 block text-sm text-white/60">
              Password
            </label>

            <input
              type="password"
              value={password}
              onChange={(e) =>
                setPassword(e.target.value)
              }
              placeholder="Enter your password"
              required
              className="w-full rounded-xl border border-white/10 bg-black px-4 py-3 outline-none focus:border-white/30"
            />
          </div>

          {error && (
            <p className="mt-4 text-sm text-red-400">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="mt-6 w-full rounded-full bg-white px-6 py-3 font-medium text-black disabled:opacity-50"
          >
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>

        <p className="mt-5 text-center text-sm text-white/50">
          Don't have an account?{" "}
          <button
            type="button"
            onClick={() => router.push("/register")}
            className="text-white hover:underline"
          >
            Register
          </button>
        </p>
      </div>
    </main>
  );
}