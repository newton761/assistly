"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabase";

export default function SignUpPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  async function signUp() {
    console.log("Signup button clicked");

    if (!email || !password) {
      alert("Please enter your email and password.");
      return;
    }

    setLoading(true);

    try {
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
      });

      console.log("Supabase response:", { data, error });

      if (error) {
        alert(error.message);
        return;
      }

      alert("✅ Account created! Check your email to verify your account.");
    } catch (err) {
      console.error("Unexpected error:", err);
      alert("An unexpected error occurred. Check the browser console (F12).");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-black">
      <div className="w-full max-w-md rounded-xl bg-zinc-900 p-8 shadow-xl">
        <h1 className="mb-6 text-3xl font-bold text-white">
          Create Account
        </h1>

        <input
          type="email"
          className="mb-4 w-full rounded bg-zinc-800 p-3 text-white outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          className="mb-6 w-full rounded bg-zinc-800 p-3 text-white outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="Password (minimum 6 characters)"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button
          onClick={signUp}
          disabled={loading}
          className="w-full rounded bg-blue-600 py-3 font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {loading ? "Creating Account..." : "Create Account"}
        </button>
      </div>
    </main>
  );
}