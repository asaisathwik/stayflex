"use client";
import { useState } from "react";
import LoginSignup from "./LoginSignup";
import { useUser } from "../context/UserContext";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { user, setUser, role, setRole } = useUser();
  const pathname = usePathname();
  const showAuth = pathname !== "/" && !pathname?.startsWith("/renter"); // Hide auth on landing and renter pages
  const apiPath = pathname?.startsWith("/owner")
    ? "/api/auth-owner"
    : pathname?.startsWith("/renter")
    ? "/api/auth-renter"
    : "/api/auth";

  return (
    <nav className="w-full bg-white shadow-md px-6 py-4 flex justify-between items-center">
      {/* Logo */}
      <Link href="/" className="text-2xl font-bold text-blue-600">StayFlex</Link>

      {/* Right Side */}
      {!showAuth && (
        <div className="hidden md:flex items-center gap-6 text-gray-700 font-medium">
          <a href="#hero" className="hover:text-indigo-600">Home</a>
          <a href="#about" className="hover:text-indigo-600">About</a>
          <a href="#reviews" className="hover:text-indigo-600">Reviews</a>
          <a href="#contact" className="hover:text-indigo-600">Contact</a>
        </div>
      )}

      {showAuth && (
        user ? (
          <div className="flex items-center space-x-3">
            <span className="text-sm text-gray-600 capitalize">{role || "owner"}</span>
            <div className="w-9 h-9 bg-blue-600 text-white flex items-center justify-center rounded-full font-bold">
              {user.name?.charAt(0) || "U"}
            </div>
            <button
              onClick={() => { try { localStorage.removeItem('token'); } catch {} setUser(null); }}
              className="px-4 py-2 text-sm border rounded-full hover:bg-gray-50"
            >
              Logout
            </button>
          </div>
        ) : (
          <button
            onClick={() => setOpen(true)}
            className="px-5 py-2 rounded-full bg-blue-600 text-white hover:bg-blue-700 transition"
          >
            Login / Signup
          </button>
        )
      )}

      {/* Popup Modal */}
      {open && showAuth && (
        <LoginSignup onClose={() => setOpen(false)} setUser={setUser} apiPath={apiPath} />
      )}
    </nav>
  );
}
