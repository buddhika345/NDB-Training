"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import Sidebar from "@/components/Sidebar";

export default function ProfilePage() {
  const [fullName, setFullName] = useState("Test User");
  const [email, setEmail] = useState("test@gmail.com");
  const [phone, setPhone] = useState("+94 77 123 4567");
  const [isUpdating, setIsUpdating] = useState(false);

  const updateProfile = async () => {
    setIsUpdating(true);
    try {
      await fetch("/api/profile/update-email", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, fullName, phone }),
      });
      alert("Profile updated successfully!");
    } catch (error) {
      alert("Failed to update profile. Please try again.");
    } finally {
      setIsUpdating(false);
    }
  };

  return (
    <div className="min-h-screen bg-black text-white">

      <Navbar />

      <div className="flex">

        <Sidebar />

        <main className="flex-1 p-8">

          {/* Header */}
          <div className="mb-8">
            <h1 className="text-4xl font-bold">Profile</h1>
            <p className="text-zinc-400 mt-2">
              Manage your personal information and account security.
            </p>
          </div>

          {/* Top Grid */}
          <div className="grid lg:grid-cols-3 gap-6 mb-8">

            {/* Avatar Card */}
            <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 flex flex-col items-center">
              <div className="w-24 h-24 rounded-full bg-red-600 flex items-center justify-center text-3xl font-bold">
                {fullName.charAt(0).toUpperCase()}
              </div>
              <h2 className="mt-4 text-xl font-bold">{fullName}</h2>
              <p className="text-zinc-400">Premium Customer</p>
            </div>

            {/* Personal Info */}
            <div className="lg:col-span-2 bg-zinc-900 border border-zinc-800 rounded-2xl p-6">
              <h2 className="text-xl font-semibold mb-6">Personal Information</h2>

              <div className="grid md:grid-cols-2 gap-6">

                <div>
                  <label className="text-zinc-400 text-sm">Full Name</label>
                  <input
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="mt-2 w-full bg-zinc-800 border border-zinc-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-red-600 transition"
                  />
                </div>

                <div>
                  <label className="text-zinc-400 text-sm">Email</label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="mt-2 w-full bg-zinc-800 border border-zinc-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-red-600 transition"
                  />
                </div>

                <div>
                  <label className="text-zinc-400 text-sm">Phone Number</label>
                  <input
                    type="text"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="mt-2 w-full bg-zinc-800 border border-zinc-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-red-600 transition"
                  />
                </div>

                <div>
                  <label className="text-zinc-400 text-sm">Customer ID</label>
                  <input
                    type="text"
                    defaultValue="1001"
                    className="mt-2 w-full bg-zinc-800 border border-zinc-700 rounded-lg px-4 py-3 text-zinc-500 cursor-not-allowed"
                    disabled
                  />
                </div>

              </div>

              <button
                onClick={updateProfile}
                disabled={isUpdating}
                className="mt-6 bg-red-600 hover:bg-red-700 disabled:opacity-50 disabled:cursor-not-allowed px-5 py-3 rounded-xl font-medium transition"
              >
                {isUpdating ? "Updating..." : "Update Profile"}
              </button>

            </div>

          </div>

          {/* Security Section */}
          <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 mb-8">
            <h2 className="text-xl font-semibold mb-6">Security Status</h2>
            <div className="grid md:grid-cols-3 gap-6">
              <div>
                <p className="text-zinc-400 text-sm">MFA Status</p>
                <p className="text-green-500 font-bold mt-2">Enabled</p>
              </div>
              <div>
                <p className="text-zinc-400 text-sm">Last Login</p>
                <p className="font-bold mt-2">Today 10:45 AM</p>
              </div>
              <div>
                <p className="text-zinc-400 text-sm">Account Status</p>
                <p className="text-green-500 font-bold mt-2">Active</p>
              </div>
            </div>
          </div>

          {/* Documents Section */}
          <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6">
            <h2 className="text-xl font-semibold mb-6">Documents</h2>

            <div className="border-2 border-dashed border-zinc-700 rounded-xl p-8 text-center">
              <p className="text-zinc-400 mb-4">Upload PDF documents</p>
              <input type="file" accept=".pdf" className="mb-4" />
              <br />
              <button className="bg-red-600 hover:bg-red-700 px-5 py-2 rounded-lg transition">
                Upload File
              </button>
            </div>

            <div className="mt-6">
              <h3 className="font-semibold mb-4">Uploaded Documents</h3>
              <div className="space-y-3">
                <div className="bg-zinc-800 rounded-lg p-4 flex justify-between items-center">
                  <span>KYC_Document.pdf</span>
                  <button className="text-red-500 hover:text-red-400 transition">Delete</button>
                </div>
                <div className="bg-zinc-800 rounded-lg p-4 flex justify-between items-center">
                  <span>Bank_Statement.pdf</span>
                  <button className="text-red-500 hover:text-red-400 transition">Delete</button>
                </div>
              </div>
            </div>

          </div>

        </main>

      </div>

    </div>
  );
}