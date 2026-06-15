"use client";

import Navbar from "@/components/Navbar";
import Sidebar from "@/components/Sidebar";

export default function DocumentsPage() {
  return (
    <div className="min-h-screen bg-black text-white">

      <Navbar />

      <div className="flex">

        <Sidebar />

        <main className="flex-1 p-8">

          {/* Header */}

          <div className="mb-8">

            <h1 className="text-4xl font-bold">
              Documents
            </h1>

            <p className="text-zinc-400 mt-2">
              Manage and store your
              banking documents securely.
            </p>

          </div>

          {/* Statistics */}

          <div className="grid md:grid-cols-4 gap-6 mb-8">

            <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6">

              <p className="text-zinc-400 text-sm">
                Total Files
              </p>

              <h2 className="text-3xl font-bold mt-2">
                12
              </h2>

            </div>

            <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6">

              <p className="text-zinc-400 text-sm">
                PDFs
              </p>

              <h2 className="text-3xl font-bold mt-2">
                8
              </h2>

            </div>

            <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6">

              <p className="text-zinc-400 text-sm">
                Images
              </p>

              <h2 className="text-3xl font-bold mt-2">
                4
              </h2>

            </div>

            <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6">

              <p className="text-zinc-400 text-sm">
                Storage Used
              </p>

              <h2 className="text-3xl font-bold mt-2">
                25 MB
              </h2>

            </div>

          </div>

          {/* Upload Area */}

          <div
            className="
            bg-zinc-900
            border
            border-zinc-800
            rounded-2xl
            p-8
            mb-8
          "
          >

            <h2 className="text-xl font-semibold mb-6">
              Upload Documents
            </h2>

            <div
              className="
              border-2
              border-dashed
              border-zinc-700
              rounded-2xl
              p-10
              text-center
            "
            >

              <div className="text-5xl mb-4">
                📄
              </div>

              <p className="text-zinc-400 mb-4">
                Drag and drop files here
                or choose a file
              </p>

              <input
                type="file"
                className="mb-4"
              />

              <br />

              <button
                className="
                bg-red-600
                hover:bg-red-700
                px-6
                py-3
                rounded-xl
                transition
              "
              >
                Upload File
              </button>

            </div>

          </div>

          {/* Search */}

          <div className="mb-6">

            <input
              type="text"
              placeholder="Search documents..."
              className="
                w-full
                bg-zinc-900
                border
                border-zinc-800
                rounded-xl
                px-4
                py-3
                focus:outline-none
                focus:border-red-500
              "
            />

          </div>

          {/* Documents List */}

          <div
            className="
            bg-zinc-900
            border
            border-zinc-800
            rounded-2xl
            overflow-hidden
          "
          >

            <div className="p-6 border-b border-zinc-800">

              <h2 className="text-xl font-semibold">
                Uploaded Documents
              </h2>

            </div>

            <div className="divide-y divide-zinc-800">

              {/* Document 1 */}

              <div className="p-5 flex justify-between items-center hover:bg-zinc-800 transition">

                <div>

                  <h3 className="font-medium">
                    KYC_Document.pdf
                  </h3>

                  <p className="text-zinc-400 text-sm">
                    Uploaded:
                    2026-06-11
                  </p>

                </div>

                <div className="flex gap-3">

                  <button
                    className="
                    px-4
                    py-2
                    bg-zinc-700
                    rounded-lg
                  "
                  >
                    View
                  </button>

                  <button
                    className="
                    px-4
                    py-2
                    bg-blue-600
                    rounded-lg
                  "
                  >
                    Download
                  </button>

                  <button
                    className="
                    px-4
                    py-2
                    bg-red-600
                    rounded-lg
                  "
                  >
                    Delete
                  </button>

                </div>

              </div>

              {/* Document 2 */}

              <div className="p-5 flex justify-between items-center hover:bg-zinc-800 transition">

                <div>

                  <h3 className="font-medium">
                    Bank_Statement.pdf
                  </h3>

                  <p className="text-zinc-400 text-sm">
                    Uploaded:
                    2026-06-10
                  </p>

                </div>

                <div className="flex gap-3">

                  <button
                    className="
                    px-4
                    py-2
                    bg-zinc-700
                    rounded-lg
                  "
                  >
                    View
                  </button>

                  <button
                    className="
                    px-4
                    py-2
                    bg-blue-600
                    rounded-lg
                  "
                  >
                    Download
                  </button>

                  <button
                    className="
                    px-4
                    py-2
                    bg-red-600
                    rounded-lg
                  "
                  >
                    Delete
                  </button>

                </div>

              </div>

            </div>

          </div>

        </main>

      </div>

    </div>
  );
}