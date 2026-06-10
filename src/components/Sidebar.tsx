"use client";

import Link from "next/link";

export default function Sidebar() {
  return (
    <aside className="w-64 bg-gray-900 text-white min-h-screen p-5">

      <h2 className="text-xl font-bold mb-6">
        Banking Menu
      </h2>

      <ul className="space-y-4">

        <li>
          <Link href="/dashboard">
            Dashboard
          </Link>
        </li>

        <li>
          <Link href="/accounts">
            Accounts
          </Link>
        </li>

        <li>
          <Link href="/transactions">
            Transactions
          </Link>
        </li>

        <li>
          <Link href="/profile">
            Profile
          </Link>
        </li>

      </ul>

    </aside>
  );
}