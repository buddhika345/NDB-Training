"use client";

import { useState } from "react";

export default function LoginPage() {
  const [email, setEmail] =
    useState("");

  const [password, setPassword] =
    useState("");

  const [loading, setLoading] =
    useState(false);

  const [error, setError] =
    useState("");

  async function handleLogin(
    e: React.FormEvent
  ) {
    e.preventDefault();

    setLoading(true);
    setError("");

    try {
      const response =
        await fetch(
          "/api/auth/login",
          {
            method: "POST",
            headers: {
              "Content-Type":
                "application/json",
            },
            body: JSON.stringify({
              email,
              password,
            }),
          }
        );

      const data =
        await response.json();

      console.log(
        "Response Status:",
        response.status
      );

      console.log(
        "Response Data:",
        data
      );

      if (!response.ok) {
        setError(
          data.message ||
            "Login failed"
        );
        return;
      }

      window.location.href =
        "/dashboard";
    } catch {
      setError(
        "Something went wrong"
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <div
      className="
      min-h-screen
      bg-black
      flex
      items-center
      justify-center
      px-4
    "
    >

      <div
        className="
        w-full
        max-w-md
        bg-zinc-900
        border
        border-zinc-800
        rounded-3xl
        p-8
        shadow-2xl
      "
      >

        {/* Logo */}

        <div className="flex justify-center mb-6">

          <div
            className="
            w-16
            h-16
            bg-red-600
            rounded-2xl
            flex
            items-center
            justify-center
            text-2xl
            font-bold
            text-white
          "
          >
            N
          </div>

        </div>

        <h1
          className="
          text-3xl
          font-bold
          text-center
          text-white
        "
        >
          Welcome Back
        </h1>

        <p
          className="
          text-zinc-400
          text-center
          mt-2
          mb-8
        "
        >
          Sign in to your banking
          account
        </p>

        {error && (

          <div
            className="
            bg-red-900/30
            border
            border-red-700
            text-red-400
            p-3
            rounded-xl
            mb-6
          "
          >
            {error}
          </div>

        )}

        <form
          onSubmit={handleLogin}
          className="space-y-5"
        >

          <div>

            <label
              className="
              block
              text-sm
              text-zinc-400
              mb-2
            "
            >
              Email Address
            </label>

            <input
              type="email"
              value={email}
              onChange={(e) =>
                setEmail(
                  e.target.value
                )
              }
              className="
              w-full
              bg-zinc-800
              border
              border-zinc-700
              rounded-xl
              px-4
              py-3
              text-white
              focus:outline-none
              focus:border-red-500
              "
              placeholder="Enter email"
              required
            />

          </div>

          <div>

            <label
              className="
              block
              text-sm
              text-zinc-400
              mb-2
            "
            >
              Password
            </label>

            <input
              type="password"
              value={password}
              onChange={(e) =>
                setPassword(
                  e.target.value
                )
              }
              className="
              w-full
              bg-zinc-800
              border
              border-zinc-700
              rounded-xl
              px-4
              py-3
              text-white
              focus:outline-none
              focus:border-red-500
              "
              placeholder="Enter password"
              required
            />

          </div>

          <button
            type="submit"
            disabled={loading}
            className="
            w-full
            bg-red-600
            hover:bg-red-700
            py-3
            rounded-xl
            text-white
            font-medium
            transition
            disabled:opacity-50
          "
          >
            {loading
              ? "Signing In..."
              : "Login"}
          </button>

        </form>

        <div
          className="
          text-center
          mt-8
          text-zinc-400
        "
        >
          Don&apos;t have an account?

          <a
            href="/register"
            className="
            text-red-500
            ml-2
            hover:text-red-400
          "
          >
            Register
          </a>

        </div>

      </div>

    </div>
  );
}