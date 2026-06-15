"use client";

import { useEffect, useState } from "react";
import Navbar from "@/components/Navbar";
import Sidebar from "@/components/Sidebar";

interface Transaction {
  id: number;
  transaction_type: string;
  amount: number;
  description: string;
  created_at?: string;
}

export default function TransactionsPage() {
  const [transactions, setTransactions] =
    useState<Transaction[]>([]);

  const [loading, setLoading] =
    useState(true);

  const [search, setSearch] =
    useState("");

  useEffect(() => {
    // eslint-disable-next-line react-hooks/immutability
    fetchTransactions();
  }, []);

  async function fetchTransactions() {
    try {
      const response =
        await fetch(
          "/api/transactions"
        );

      const data =
        await response.json();

      setTransactions(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  }

  const filteredTransactions =
    transactions.filter((t) =>
      t.description
        ?.toLowerCase()
        .includes(
          search.toLowerCase()
        )
    );

  const totalCredits =
    transactions
      .filter(
        (t) =>
          t.transaction_type ===
          "Credit"
      )
      .reduce(
        (sum, t) =>
          sum + Number(t.amount),
        0
      );

  const totalDebits =
    transactions
      .filter(
        (t) =>
          t.transaction_type ===
          "Debit"
      )
      .reduce(
        (sum, t) =>
          sum + Number(t.amount),
        0
      );

  if (loading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <p className="text-zinc-400">
          Loading Transactions...
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black text-white">

      <Navbar />

      <div className="flex">

        <Sidebar />

        <main className="flex-1 p-8">

          {/* Header */}

          <div className="mb-8">

            <h1 className="text-4xl font-bold">
              Transactions
            </h1>

            <p className="text-zinc-400 mt-2">
              Review your banking
              activities and transfers.
            </p>

          </div>

          {/* Summary Cards */}

          <div className="grid md:grid-cols-3 gap-6 mb-8">

            <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6">

              <p className="text-zinc-400 text-sm">
                Total Transactions
              </p>

              <h2 className="text-3xl font-bold mt-2">
                {transactions.length}
              </h2>

            </div>

            <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6">

              <p className="text-zinc-400 text-sm">
                Credits
              </p>

              <h2 className="text-3xl font-bold text-green-500 mt-2">
                LKR{" "}
                {totalCredits.toLocaleString()}
              </h2>

            </div>

            <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6">

              <p className="text-zinc-400 text-sm">
                Debits
              </p>

              <h2 className="text-3xl font-bold text-red-500 mt-2">
                LKR{" "}
                {totalDebits.toLocaleString()}
              </h2>

            </div>

          </div>

          {/* Search */}

          <div className="mb-6">

            <input
              type="text"
              placeholder="Search transactions..."
              value={search}
              onChange={(e) =>
                setSearch(
                  e.target.value
                )
              }
              className="
                w-full
                bg-zinc-900
                border
                border-zinc-800
                rounded-xl
                px-4
                py-3
                text-white
                focus:outline-none
                focus:border-red-500
              "
            />

          </div>

          {/* Table */}

          <div
            className="
            bg-zinc-900
            border
            border-zinc-800
            rounded-2xl
            overflow-hidden
          "
          >

            <table className="w-full">

              <thead>

                <tr className="border-b border-zinc-800">

                  <th className="text-left p-4">
                    ID
                  </th>

                  <th className="text-left p-4">
                    Type
                  </th>

                  <th className="text-left p-4">
                    Amount
                  </th>

                  <th className="text-left p-4">
                    Description
                  </th>

                </tr>

              </thead>

              <tbody>

                {filteredTransactions.map(
                  (t) => (
                    <tr
                      key={t.id}
                      className="
                      border-b
                      border-zinc-800
                      hover:bg-zinc-800
                      transition
                    "
                    >

                      <td className="p-4">
                        #{t.id}
                      </td>

                      <td className="p-4">

                        <span
                          className={
                            t.transaction_type ===
                            "Credit"
                              ? "text-green-500 font-semibold"
                              : "text-red-500 font-semibold"
                          }
                        >
                          {
                            t.transaction_type
                          }
                        </span>

                      </td>

                      <td className="p-4 font-semibold">
                        LKR{" "}
                        {Number(
                          t.amount
                        ).toLocaleString()}
                      </td>

                      <td className="p-4 text-zinc-300">
                        {
                          t.description
                        }
                      </td>

                    </tr>
                  )
                )}

              </tbody>

            </table>

          </div>

        </main>

      </div>

    </div>
  );
}