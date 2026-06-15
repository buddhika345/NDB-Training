"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Sidebar() {
  const pathname =
    usePathname();

  const menu = [
    {
      name: "Dashboard",
      href: "/dashboard",
    },
    {
      name: "Accounts",
      href: "/accounts",
    },
    {
      name: "Transactions",
      href: "/transactions",
    },
    {
      name: "Profile",
      href: "/profile",
    },
    {
      name: "Documents",
      href: "/documents",
    },
    {
      name: "AI Agent",
      href: "/chat",
    },
  ];

  return (
    <aside className="w-64 bg-zinc-950 border-r border-zinc-800 min-h-[calc(100vh-64px)]">

      <div className="p-6">

        <h2 className="text-sm uppercase tracking-wider text-zinc-500 mb-5">
          Navigation
        </h2>

        <div className="space-y-2">

          {menu.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`block px-4 py-3 rounded-lg transition ${
                pathname === item.href
                  ? "bg-red-600 text-white"
                  : "text-zinc-300 hover:bg-zinc-800"
              }`}
            >
              {item.name}
            </Link>
          ))}

        </div>

      </div>

    </aside>
  );
}