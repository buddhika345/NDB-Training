"use client";

import { useEffect, useState } from "react";
import Navbar from "@/components/Navbar";
import Sidebar from "@/components/Sidebar";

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

  const totalBalance =
    accounts.reduce(
      (sum, acc) =>
        sum + Number(acc.balance),
      0
    );

  if (loading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <p className="text-zinc-400">
          Loading Accounts...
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
              Accounts
            </h1>

            <p className="text-zinc-400 mt-2">
              Manage and monitor your
              banking accounts.
            </p>

          </div>

          {/* Summary Cards */}

          <div className="grid md:grid-cols-3 gap-6 mb-8">

            <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6">

              <p className="text-zinc-400 text-sm">
                Total Accounts
              </p>

              <h2 className="text-3xl font-bold mt-2">
                {accounts.length}
              </h2>

            </div>

            <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6">

              <p className="text-zinc-400 text-sm">
                Total Balance
              </p>

              <h2 className="text-3xl font-bold mt-2">
                LKR{" "}
                {totalBalance.toLocaleString()}
              </h2>

            </div>

            <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6">

              <p className="text-zinc-400 text-sm">
                Branches
              </p>

              <h2 className="text-3xl font-bold mt-2">
                {
                  new Set(
                    accounts.map(
                      (a) => a.branch
                    )
                  ).size
                }
              </h2>

            </div>

          </div>

          {/* Accounts Grid */}

          <div className="grid lg:grid-cols-2 gap-6">

            {accounts.map(
              (account) => (
                <div
                  key={account.id}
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

                  <div className="flex justify-between items-center mb-4">

                    <div>

                      <p className="text-zinc-400 text-sm">
                        Account Number
                      </p>

                      <h2 className="text-xl font-bold">
                        {
                          account.account_number
                        }
                      </h2>

                    </div>

                    <span
                      className="
                      bg-red-600
                      px-3
                      py-1
                      rounded-full
                      text-xs
                    "
                    >
                      {
                        account.account_type
                      }
                    </span>

                  </div>

                  <div className="space-y-3">

                    <div className="flex justify-between">

                      <span className="text-zinc-400">
                        Branch
                      </span>

                      <span>
                        {
                          account.branch
                        }
                      </span>

                    </div>

                    <div className="flex justify-between">

                      <span className="text-zinc-400">
                        Balance
                      </span>

                      <span className="font-bold text-green-500">
                        LKR{" "}
                        {Number(
                          account.balance
                        ).toLocaleString()}
                      </span>

                    </div>

                  </div>

                </div>
              )
            )}

          </div>

          {/* Recent Activity */}

          <div
            className="
            mt-8
            bg-zinc-900
            border
            border-zinc-800
            rounded-2xl
            p-6
          "
          >

            <h2 className="text-xl font-semibold mb-4">
              Recent Account Activity
            </h2>

            <div className="space-y-3">

              <div className="flex justify-between border-b border-zinc-800 pb-2">
                <span>
                  Savings Deposit
                </span>

                <span className="text-green-500">
                  + LKR 50,000
                </span>
              </div>

              <div className="flex justify-between border-b border-zinc-800 pb-2">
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

        </main>

      </div>

    </div>
  );
}