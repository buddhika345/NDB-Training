"use client";

import Link from "next/link";
import { useState } from "react";

export default function Navbar() {
  const [menuOpen, setMenuOpen] =
    useState(false);

  return (
    <header className="sticky top-0 z-50 bg-black border-b border-zinc-800">

      <div className="h-16 px-6 flex items-center justify-between">

        {/* Logo */}

        <Link
          href="/"
          className="flex items-center gap-3"
        >

          <div
            className="
            w-10
            h-10
            rounded-lg
            bg-red-600
            flex
            items-center
            justify-center
            font-bold
          "
          >
            N
          </div>

          <div>

            <h1 className="font-bold text-lg text-white">
              NDB Secure Bank
            </h1>

            <p className="text-xs text-zinc-400">
              Cybersecurity Training
            </p>

          </div>

        </Link>

        {/* Desktop Menu */}

        <nav className="hidden md:flex items-center gap-8">

        

          <Link
            href="/login"
            className="
            border
            border-zinc-700
            px-4
            py-2
            rounded-lg
            text-white
          "
          >
            Login
          </Link>

          <Link
            href="/register"
            className="
            bg-red-600
            hover:bg-red-700
            px-4
            py-2
            rounded-lg
            text-white
          "
          >
            Register
          </Link>

        </nav>

        {/* Mobile Button */}

        <button
          onClick={() =>
            setMenuOpen(!menuOpen)
          }
          className="md:hidden text-white text-2xl"
        >
          ☰
        </button>

      </div>

      {/* Mobile Menu */}

      {menuOpen && (

        <div
          className="
          md:hidden
          bg-zinc-950
          border-t
          border-zinc-800
          px-6
          py-4
        "
        >

          <div className="flex flex-col gap-4">

            <Link
              href="/"
              onClick={() =>
                setMenuOpen(false)
              }
              className="text-zinc-300"
            >
              Home
            </Link>

            <a
              href="#features"
              onClick={() =>
                setMenuOpen(false)
              }
              className="text-zinc-300"
            >
              Features
            </a>

            <a
              href="#labs"
              onClick={() =>
                setMenuOpen(false)
              }
              className="text-zinc-300"
            >
              Security Labs
            </a>

            <Link
              href="/chatbot"
              onClick={() =>
                setMenuOpen(false)
              }
              className="text-zinc-300"
            >
              AI Agent
            </Link>

            <Link
              href="/login"
              onClick={() =>
                setMenuOpen(false)
              }
              className="
              border
              border-zinc-700
              px-4
              py-2
              rounded-lg
              text-center
            "
            >
              Login
            </Link>

            <Link
              href="/register"
              onClick={() =>
                setMenuOpen(false)
              }
              className="
              bg-red-600
              px-4
              py-2
              rounded-lg
              text-center
            "
            >
              Register
            </Link>

          </div>

        </div>

      )}

    </header>
  );
}