"use client";

import { useEffect, useState } from "react";
import Navbar from "@/components/Navbar";
import Sidebar from "@/components/Sidebar";

export default function Dashboard() {
  const [loading, setLoading] =
    useState(true);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setLoading(false);
  }, []);

  async function logout() {
    await fetch(
      "/api/auth/logout",
      {
        method: "POST",
      }
    );

    window.location.href =
      "/login";
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="text-zinc-400 text-lg">
          Loading Dashboard...
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black text-white">

      <Navbar />

      <div className="flex">

        <Sidebar />

        <main className="flex-1 p-8">

          {/* Hero Section */}

          <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-10">

            <div>

              <h1 className="text-4xl font-bold">
                Welcome Back
              </h1>

              <p className="text-zinc-400 mt-2">
                Monitor accounts,
                transactions,
                documents and AI
                security training.
              </p>

            </div>

            <button
              onClick={logout}
              className="
                mt-4
                md:mt-0
                px-5
                py-3
                bg-red-600
                hover:bg-red-700
                rounded-xl
                font-medium
                transition
              "
            >
              Logout
            </button>

          </div>

          {/* Overview Cards */}

          <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-6">

            {/* Balance */}

            <div
              className="
                bg-zinc-900
                border
                border-zinc-800
                rounded-2xl
                p-6
                hover:border-red-500
                transition
              "
            >

              <p className="text-zinc-400 text-sm">
                Account Balance
              </p>

              <h2 className="text-3xl font-bold mt-3">
                LKR 1.25M
              </h2>

              <p className="text-green-500 text-sm mt-3">
                ↑ Updated Now
              </p>

            </div>

            {/* Transactions */}

            <div
              className="
                bg-zinc-900
                border
                border-zinc-800
                rounded-2xl
                p-6
                hover:border-red-500
                transition
              "
            >

              <p className="text-zinc-400 text-sm">
                Transactions
              </p>

              <h2 className="text-3xl font-bold mt-3">
                158
              </h2>

              <p className="text-zinc-500 text-sm mt-3">
                All Time Records
              </p>

            </div>

            {/* Documents */}

            <div
              className="
                bg-zinc-900
                border
                border-zinc-800
                rounded-2xl
                p-6
                hover:border-red-500
                transition
              "
            >

              <p className="text-zinc-400 text-sm">
                Documents
              </p>

              <h2 className="text-3xl font-bold mt-3">
                8
              </h2>

              <p className="text-zinc-500 text-sm mt-3">
                Uploaded Files
              </p>

            </div>

            {/* AI Agent */}

            <div
              className="
                bg-zinc-900
                border
                border-zinc-800
                rounded-2xl
                p-6
                hover:border-red-500
                transition
              "
            >

              <p className="text-zinc-400 text-sm">
                AI Agent
              </p>

              <h2 className="text-3xl font-bold mt-3">
                Online
              </h2>

              <p className="text-green-500 text-sm mt-3">
                Connected
              </p>

            </div>

          </div>

          {/* Banking Overview */}

          <div className="grid lg:grid-cols-2 gap-6 mt-8">

            {/* Recent Activity */}

            <div
              className="
                bg-zinc-900
                border
                border-zinc-800
                rounded-2xl
                p-6
              "
            >

              <h3 className="text-xl font-semibold mb-6">
                Recent Activity
              </h3>

              <div className="space-y-4">

                <div className="flex justify-between">
                  <span>
                    Salary Deposit
                  </span>
                  <span className="text-green-500">
                    + LKR 50,000
                  </span>
                </div>

                <div className="flex justify-between">
                  <span>
                    Online Transfer
                  </span>
                  <span className="text-red-500">
                    - LKR 5,000
                  </span>
                </div>

                <div className="flex justify-between">
                  <span>
                    ATM Withdrawal
                  </span>
                  <span className="text-red-500">
                    - LKR 2,000
                  </span>
                </div>

              </div>

            </div>

            {/* Security Status */}

            <div
              className="
                bg-zinc-900
                border
                border-zinc-800
                rounded-2xl
                p-6
              "
            >

              <h3 className="text-xl font-semibold mb-6">
                Security Status
              </h3>

              <div className="space-y-4">

                <div className="flex justify-between">
                  <span>
                    MFA Status
                  </span>

                  <span className="text-green-500">
                    Enabled
                  </span>
                </div>

                <div className="flex justify-between">
                  <span>
                    Session
                  </span>

                  <span className="text-green-500">
                    Active
                  </span>
                </div>

                <div className="flex justify-between">
                  <span>
                    AI Agent
                  </span>

                  <span className="text-green-500">
                    Connected
                  </span>
                </div>

              </div>

            </div>

          </div>

        </main>

      </div>

    </div>
  );
}