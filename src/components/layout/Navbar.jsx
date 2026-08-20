"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function Navbar() {
  const router = useRouter();

  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);

  const getCurrentUser = async () => {
    try {
      const response = await fetch("/api/auth/me", {
        credentials: "include",
      });

      if (!response.ok) {
        setUser(null);
        return;
      }

      const data = await response.json();
      setUser(data.user);
    } catch {
      setUser(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getCurrentUser();
  }, []);

  const handleLogout = async () => {
    try {
      await fetch("/api/auth/logout", {
        method: "POST",
        credentials: "include",
      });

      setUser(null);
      setMenuOpen(false);

      router.push("/");
      router.refresh();
    } catch {
      setUser(null);
    }
  };

  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <nav className="fixed left-0 right-0 top-0 z-50 border-b border-white/10 bg-black/90 backdrop-blur">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6">

        {/* Logo */}
        <a
          href="/"
          className="text-xl font-semibold tracking-widest"
        >
          LUXE SCREENS
        </a>

        {/* ================= DESKTOP NAVBAR ================= */}
        <div className="hidden items-center gap-7 md:flex">

          <a
            href="/"
            className="text-sm text-white/70 transition hover:text-white"
          >
            Home
          </a>

          <a
            href="/gallery"
            className="text-sm text-white/70 transition hover:text-white"
          >
            Gallery
          </a>

          <a
            href="/ai-planner"
            className="text-sm text-white/70 transition hover:text-white"
          >
            AI Planner
          </a>

          <a
            href="/waitlist"
            className="text-sm text-white/70 transition hover:text-white"
          >
            Waitlist
          </a>

          <a
            href="#faq"
            className="text-sm text-white/70 transition hover:text-white"
          >
            FAQ
          </a>

          {!loading && user ? (
            <>
              {/* My Bookings */}
              <a
                href="/bookings"
                className="text-sm text-white/70 transition hover:text-white"
              >
                My Bookings
              </a>

              {/* User */}
              <span className="text-sm text-white/70">
                Hi, {user.name}
              </span>

              {/* Logout */}
              <button
                onClick={handleLogout}
                className="text-sm text-white/70 transition hover:text-white"
              >
                Logout
              </button>
            </>
          ) : (
            !loading && (
              <>
                <a
                  href="/login"
                  className="text-sm text-white/70 transition hover:text-white"
                >
                  Login
                </a>

                <a
                  href="/register"
                  className="text-sm text-white/70 transition hover:text-white"
                >
                  Register
                </a>
              </>
            )
          )}

          {/* Book Now */}
          <a
            href="/booking"
            className="rounded-full bg-white px-5 py-2.5 text-sm font-medium text-black transition hover:bg-gray-200"
          >
            Book Now
          </a>
        </div>

        {/* ================= MOBILE MENU BUTTON ================= */}
        <button
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-white md:hidden"
          aria-label="Toggle menu"
        >
          {menuOpen ? "✕" : "☰"}
        </button>
      </div>

      {/* ================= MOBILE NAVBAR ================= */}
      {menuOpen && (
        <div className="border-t border-white/10 bg-black px-6 py-6 md:hidden">

          <div className="flex flex-col gap-5">

            {/* Home */}
            <a
              href="/"
              onClick={closeMenu}
              className="text-sm text-white/70 transition hover:text-white"
            >
              Home
            </a>

            {/* Gallery */}
            <a
              href="/gallery"
              onClick={closeMenu}
              className="text-sm text-white/70 transition hover:text-white"
            >
              Gallery
            </a>

            {/* AI Planner */}
            <a
              href="/ai-planner"
              onClick={closeMenu}
              className="text-sm text-white/70 transition hover:text-white"
            >
              AI Planner
            </a>

            {/* Waitlist */}
            <a
              href="/waitlist"
              onClick={closeMenu}
              className="text-sm text-white/70 transition hover:text-white"
            >
              Waitlist
            </a>

            {/* FAQ */}
            <a
              href="#faq"
              onClick={closeMenu}
              className="text-sm text-white/70 transition hover:text-white"
            >
              FAQ
            </a>

            {/* User Section */}
            <div className="border-t border-white/10 pt-5">

              {!loading && user ? (
                <div className="flex flex-col gap-5">

                  {/* User Name */}
                  <span className="text-sm text-white/70">
                    Hi, {user.name}
                  </span>

                  {/* My Bookings */}
                  <a
                    href="/bookings"
                    onClick={closeMenu}
                    className="text-sm text-white/70 transition hover:text-white"
                  >
                    My Bookings
                  </a>

                  {/* Logout */}
                  <button
                    onClick={handleLogout}
                    className="text-left text-sm text-white/70 transition hover:text-white"
                  >
                    Logout
                  </button>

                </div>
              ) : (
                <div className="flex flex-col gap-5">

                  {/* Login */}
                  <a
                    href="/login"
                    onClick={closeMenu}
                    className="text-sm text-white/70 transition hover:text-white"
                  >
                    Login
                  </a>

                  {/* Register */}
                  <a
                    href="/register"
                    onClick={closeMenu}
                    className="text-sm text-white/70 transition hover:text-white"
                  >
                    Register
                  </a>

                </div>
              )}
            </div>

            {/* Book Now */}
            <a
              href="/booking"
              onClick={closeMenu}
              className="mt-2 rounded-full bg-white px-5 py-3 text-center text-sm font-medium text-black transition hover:bg-gray-200"
            >
              Book Now
            </a>

          </div>
        </div>
      )}
    </nav>
  );
}