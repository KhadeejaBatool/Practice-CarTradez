"use client";
import { useState } from "react";

export default function AuthForm({ type, onLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    // For now just fake login
    const fakeUser = { name: "John Doe", email };
    onLogin(fakeUser);

    // Later replace with API call
    // fetch("/api/auth", { method: "POST", body: JSON.stringify({ email, password }) })
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <input
        type="email"
        placeholder="Email"
        className="border rounded p-2"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
      />

      <input
        type="password"
        placeholder="Password"
        className="border rounded p-2"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        required
      />

      <button type="submit" className="bg-green-600 text-white py-2 rounded">
        {type === "signin" ? "Sign In" : "Sign Up"}
      </button>
    </form>
  );
}
