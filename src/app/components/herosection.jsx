// "use client";
import { useState } from "react";
import AddPropertyModal from "./AddPropform";
import Link from "next/link";
import LoginSignup from "./LoginSignup";
import { useUser } from "../context/UserContext";

export default function HeroSection({ user }) {
  const [showAddProperty, setShowAddProperty] = useState(false);
  const [openAuth, setOpenAuth] = useState(false);
  const { setUser } = useUser();


  return (
    <section className="min-h-[60vh] flex flex-col justify-center items-center bg-gradient-to-br from-blue-50 to-gray-100 text-center px-4">
      {/* Main Heading */}
      <h1 className="text-4xl md:text-5xl font-extrabold text-gray-800 mb-2 leading-snug">Manage Your Listings</h1>
      <p className="text-gray-600 mb-6">Add new properties and keep your details up to date.</p>

      {/* Sub Text */}
      <p className="text-lg md:text-xl text-gray-600 max-w-2xl mb-10">
        Find or List Properties Easily – Secure, Simple, and Hassle-Free
      </p>

      {/* If logged in → show Add Property button */}
      {user ? (
        <>
          <button className="px-8 py-3 bg-blue-600 text-white rounded-xl text-lg font-semibold hover:bg-blue-700 shadow-md hover:shadow-lg transition-all duration-200" onClick={() => setShowAddProperty(true)}>➕ Add Property</button>
          <Link
            href={`/properties${user?.id ? `?userId=${user.id}` : ""}`}
            className="mt-4 md:mt-0 md:ml-4 inline-block px-6 py-3 rounded-xl border border-blue-200 text-blue-700 bg-white hover:bg-blue-50 transition"
          >
            View Uploaded Properties
          </Link>

          {/* Modal */}
          {showAddProperty && (
            <div className="fixed inset-0 bg-blue-900 bg-opacity-40 backdrop-blur-sm flex items-center justify-center z-50">
              <div className="bg-white rounded-2xl shadow-2xl w-[95%] md:w-[720px] p-6 relative">
                {/* Close button */}
                <button
                  className="absolute top-3 right-3 text-gray-500 hover:text-red-500 text-xl"
                  onClick={() => setShowAddProperty(false)}
                >
                  ✖
                </button>

                {/* Form Component */}
                <AddPropertyModal onClose={() => setShowAddProperty(false)} user={user} />
              </div>
            </div>
          )}
        </>
      ) : (
        <>
          <p className="text-md text-gray-700 mt-6">
            Please{" "}
            <span
              className="text-blue-600 font-semibold cursor-pointer hover:underline"
              onClick={() => setOpenAuth(true)}
            >
              Login / Signup
            </span>{" "}
            to add your property.
          </p>
          {openAuth && (
            <LoginSignup onClose={() => setOpenAuth(false)} setUser={setUser} apiPath="/api/auth-owner" />
          )}
        </>
      )}
    </section>
  );
}
