"use client";

import { useEffect, useState } from "react";

interface Account {
  id: number;
  account_number: string;
  account_type: string;
  balance: string;
  branch: string;
}

export default function AccountsPage() {
  const [accounts, setAccounts] =
    useState<Account[]>([]);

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

    // eslint-disable-next-line react-hooks/immutability
    fetchAccounts();
  }, []);

  async function fetchAccounts() {
    try {
      const response =
        await fetch("/api/accounts");

      const data =
        await response.json();

      setAccounts(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  }

  if (loading) {
    return (
      <div className="p-10">
        Loading...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 p-10">

      <h1 className="text-3xl font-bold mb-6">
        Accounts
      </h1>

      <div className="grid md:grid-cols-2 gap-6">

        {accounts.map(
          (account) => (
            <div
              key={account.id}
              className="bg-white p-6 rounded shadow"
            >
              <h2 className="text-xl font-bold">
                {
                  account.account_number
                }
              </h2>

              <p>
                Type:{" "}
                {
                  account.account_type
                }
              </p>

              <p>
                Branch:{" "}
                {
                  account.branch
                }
              </p>

              <p className="text-2xl font-bold mt-2">
                LKR{" "}
                {
                  account.balance
                }
              </p>
            </div>
          )
        )}

      </div>

    </div>
  );
}