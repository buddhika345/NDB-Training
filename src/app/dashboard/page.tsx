"use client";

import { useEffect, useState } from "react";

export default function Dashboard() {
  const [loading, setLoading] =
    useState(true);

  useEffect(() => {
    const token =
      localStorage.getItem("token");

    if (!token) {
      window.location.href =
        "/login";
      return;
    }

    // eslint-disable-next-line react-hooks/set-state-in-effect
    setLoading(false);
  }, []);

  function logout() {
    localStorage.removeItem(
      "token"
    );

    window.location.href =
      "/login";
  }

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        Loading...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100">

      <nav className="bg-blue-900 text-white p-4 flex justify-between">
        <h1 className="font-bold text-xl">
          Secure Bank
        </h1>

        <button
          onClick={logout}
          className="bg-red-500 px-4 py-2 rounded"
        >
          Logout
        </button>
      </nav>

      <main className="p-10">

        <h1 className="text-3xl font-bold mb-6">
          Customer Dashboard
        </h1>

        <div className="grid md:grid-cols-3 gap-6">

          <div className="bg-white p-6 rounded shadow">
            <h3>Account Balance</h3>
            <p className="text-2xl font-bold">
              LKR 1,250,000
            </p>
          </div>

          <div className="bg-white p-6 rounded shadow">
            <h3>Transactions</h3>
            <p className="text-2xl font-bold">
              158
            </p>
          </div>

          <div className="bg-white p-6 rounded shadow">
            <h3>Loans</h3>
            <p className="text-2xl font-bold">
              2
            </p>
          </div>

        </div>

      </main>

    </div>
  );
}