"use client";

import Navbar from "@/components/Navbar";
import Sidebar from "@/components/Sidebar";

export default function ProfilePage() {
  return (
    <div>

      <Navbar />

      <div className="flex">

        <Sidebar />

        <main className="p-10 flex-1">

          <h1 className="text-3xl font-bold mb-6">
            Profile
          </h1>

          <div className="bg-white p-6 rounded shadow">

            <p>
              Name:
              Test User
            </p>

            <p>
              Email:
              test@gmail.com
            </p>

            <p>
              Customer ID:
              1001
            </p>

          </div>

        </main>

      </div>

    </div>
  );
}