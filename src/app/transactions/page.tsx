/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { useEffect, useState } from "react";
import Navbar from "@/components/Navbar";
import Sidebar from "@/components/Sidebar";

export default function TransactionsPage() {

  const [transactions,
    setTransactions] =
    useState<any[]>([]);

  useEffect(() => {

    fetch("/api/transactions")
      .then((res) =>
        res.json()
      )
      .then((data) =>
        setTransactions(data)
      );

  }, []);

  return (
    <div>

      <Navbar />

      <div className="flex">

        <Sidebar />

        <main className="p-10 flex-1">

          <h1 className="text-3xl font-bold mb-6">
            Transactions
          </h1>

          <table className="w-full bg-white shadow">

            <thead>
              <tr>
                <th>ID</th>
                <th>Type</th>
                <th>Amount</th>
                <th>Description</th>
              </tr>
            </thead>

            <tbody>

              {transactions.map(
                (t) => (
                  <tr key={t.id}>

                    <td>{t.id}</td>

                    <td>
                      {t.transaction_type}
                    </td>

                    <td>
                      LKR {t.amount}
                    </td>

                    <td>
                      {t.description}
                    </td>

                  </tr>
                )
              )}

            </tbody>

          </table>

        </main>

      </div>

    </div>
  );
}