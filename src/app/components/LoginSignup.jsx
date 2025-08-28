"use client";
import { useState } from "react";

export default function LoginSignup({ onClose, setUser, apiPath = "/api/auth" }) {
  const [mode, setMode] = useState("login"); // login | signup
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    confirm: "",
  });
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMsg("");

    try {
      const res = await fetch(apiPath, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, type: mode }),
      });
      const data = await res.json();
      setMsg(data.message);

      if (data.success) {
        if (mode === "signup") {
          // After signup → switch to login
          setTimeout(() => {
            setMode("login");
            setMsg("Account created ✅ Please login.");
          }, 1000);
        } else if (mode === "login") {
          // ✅ Save token in localStorage
          if (data.token) {
            localStorage.setItem("token", data.token);
          }

          // Save user in state
          if (setUser) {
            setUser(data.user);
          }

          // Close modal after short delay
          setTimeout(() => onClose(), 1000);
        }
      }
    } catch (err) {
      setMsg("Something went wrong ❌");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center z-50">
      <div className="bg-white rounded-2xl shadow-xl p-6 w-[380px] relative">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-3 right-3 text-gray-400 hover:text-gray-600 text-xl"
        >
          ✕
        </button>

        <h2 className="text-2xl font-bold text-center mb-4 text-blue-600">
          {mode === "login" ? "Welcome Back 👋" : "Create Your Account"}
        </h2>

        <form className="space-y-4" onSubmit={handleSubmit}>
          {mode === "signup" && (
            <>
              <input
                type="text"
                placeholder="Full Name"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
              <input
                type="text"
                placeholder="Phone Number"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
              <input
                type="email"
                placeholder="Email Address"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
            </>
          )}

          {mode === "login" && (
            <input
              type="text"
              placeholder="Email or Phone"
              value={form.email || form.phone}
              onChange={(e) => {
                const val = e.target.value;
                if (/^\d+$/.test(val)) {
                  setForm({ ...form, phone: val, email: "" });
                } else {
                  setForm({ ...form, email: val, phone: "" });
                }
              }}
              className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          )}

          <input
            type="password"
            placeholder="Password"
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
            className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />

          {mode === "signup" && (
            <input
              type="password"
              placeholder="Confirm Password"
              value={form.confirm}
              onChange={(e) => setForm({ ...form, confirm: e.target.value })}
              className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition font-medium"
          >
            {loading ? "Please wait..." : mode === "login" ? "Login" : "Sign Up"}
          </button>
        </form>

        {msg && <p className="text-center text-sm mt-3 text-gray-700">{msg}</p>}

        <p className="text-center mt-4 text-gray-600 text-sm">
          {mode === "login" ? (
            <>
              Don’t have an account?{" "}
              <span
                onClick={() => setMode("signup")}
                className="text-blue-600 cursor-pointer font-medium"
              >
                Sign Up
              </span>
            </>
          ) : (
            <>
              Already have an account?{" "}
              <span
                onClick={() => setMode("login")}
                className="text-blue-600 cursor-pointer font-medium"
              >
                Login
              </span>
            </>
          )}
        </p>
      </div>
    </div>
  );
}
