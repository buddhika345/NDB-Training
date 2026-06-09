import Navbar from "../components/Navbar";

export default function Home() {
  return (
    <>
      <Navbar />

      <main className="p-10">
        <h1 className="text-4xl font-bold">
          Secure Bank Training Portal
        </h1>

        <p className="mt-4 text-gray-600">
          Welcome to the Secure Bank Demo System
        </p>
      </main>
    </>
  );
}