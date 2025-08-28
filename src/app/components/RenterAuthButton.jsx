"use client";
import { useState } from "react";
import LoginSignup from "./LoginSignup";
import { useUser } from "../context/UserContext";

export default function RenterAuthButton() {
  const [open, setOpen] = useState(false);
  const { setUser } = useUser();

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="px-6 py-2 rounded-xl bg-blue-600 text-white hover:bg-blue-700"
      >
        Login / Signup
      </button>
      {open && (
        <LoginSignup onClose={() => setOpen(false)} setUser={setUser} apiPath="/api/auth-renter" />
      )}
    </>
  );
}


