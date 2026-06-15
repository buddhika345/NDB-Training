"use client";

import { useState } from "react";

export default function RegisterPage() {
  const [name, setName] =
    useState("");

  const [email, setEmail] =
    useState("");

  const [password, setPassword] =
    useState("");

  const [loading, setLoading] =
    useState(false);

  const [error, setError] =
    useState("");

  const [success, setSuccess] =
    useState("");

  async function handleRegister(
    e: React.FormEvent
  ) {
    e.preventDefault();

    setLoading(true);
    setError("");
    setSuccess("");

    try {
      const response =
        await fetch(
          "/api/auth/register",
          {
            method: "POST",
            headers: {
              "Content-Type":
                "application/json",
            },
            body: JSON.stringify({
              name,
              email,
              password,
            }),
          }
        );

      const data =
        await response.json();

      if (!response.ok) {
        setError(
          data.message ||
            "Registration failed"
        );
        return;
      }

      setSuccess(
        "Account created successfully!"
      );

      setName("");
      setEmail("");
      setPassword("");

      setTimeout(() => {
        window.location.href =
          "/login";
      }, 1500);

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
          Create Account
        </h1>

        <p
          className="
          text-zinc-400
          text-center
          mt-2
          mb-8
        "
        >
          Open your secure banking
          account today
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

        {success && (

          <div
            className="
            bg-green-900/30
            border
            border-green-700
            text-green-400
            p-3
            rounded-xl
            mb-6
          "
          >
            {success}
          </div>

        )}

        <form
          onSubmit={handleRegister}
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
              Full Name
            </label>

            <input
              type="text"
              value={name}
              onChange={(e) =>
                setName(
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
              placeholder="Enter full name"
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
              placeholder="Create password"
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
              ? "Creating Account..."
              : "Register"}
          </button>

        </form>

        <div
          className="
          text-center
          mt-8
          text-zinc-400
        "
        >
          Already have an account?

          <a
            href="/login"
            className="
            text-red-500
            ml-2
            hover:text-red-400
          "
          >
            Login
          </a>

        </div>

      </div>

    </div>
  );
}