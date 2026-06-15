"use client";

import Navbar from "@/components/Navbar";
import Slider from "react-slick";
import { motion } from "framer-motion";
import Image from "next/image";
export default function Home() {
  const settings = {
    dots: true,
    infinite: true,
    autoplay: true,
    autoplaySpeed: 4000,
    speed: 800,
    arrows: false,
  };

  return (
    <div className="min-h-screen bg-black text-white">

      <Navbar />

      {/* Hero */}

      <section className="px-6 md:px-10 py-20 text-center">

        <motion.h1
          initial={{
            opacity: 0,
            y: 40,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: 1,
          }}
          className="
          text-5xl
          md:text-7xl
          font-bold
          mb-6
        "
        >
          Bank Smarter.
          <span className="text-red-500">
            {" "}Live Better.
          </span>
        </motion.h1>

        <motion.p
          initial={{
            opacity: 0,
          }}
          animate={{
            opacity: 1,
          }}
          transition={{
            delay: 0.5,
          }}
          className="
          max-w-3xl
          mx-auto
          text-zinc-400
          text-lg
          md:text-xl
        "
        >
          Experience modern digital
          banking with secure accounts,
          instant transfers, smart
          financial services and
          AI-powered customer support.
        </motion.p>

        <motion.div
          initial={{
            opacity: 0,
          }}
          animate={{
            opacity: 1,
          }}
          transition={{
            delay: 1,
          }}
          className="
          mt-10
          flex
          justify-center
          gap-4
          flex-wrap
        "
        >

          <a
            href="/register"
            className="
            bg-red-600
            hover:bg-red-700
            px-8
            py-4
            rounded-xl
            transition
          "
          >
            Open Account
          </a>

          <a
            href="/login"
            className="
            border
            border-zinc-700
            px-8
            py-4
            rounded-xl
          "
          >
            Login
          </a>

        </motion.div>

      </section>

      {/* Image Carousel */}

      <section className="px-6 md:px-10 mb-24">

        <div
          className="
          overflow-hidden
          rounded-3xl
          border
          border-zinc-800
        "
        >

<Slider {...settings}>

  <div>
    <Image
      src="/images/img01.png"
      alt="Banking"
      width={1600}
      height={500}
      className="w-full h-[500px] object-cover"
    />
  </div>

  <div>
    <Image
      src="/images/img02.png"
      alt="Banking"
      width={1600}
      height={500}
      className="w-full h-[500px] object-cover"
    />
  </div>

  <div>
    <Image
      src="/images/img03.png"
      alt="Banking"
      width={1600}
      height={500}
      className="w-full h-[500px] object-cover"
    />
  </div>

</Slider>

        </div>

      </section>

      {/* Banking Services */}

      <section
        id="features"
        className="px-6 md:px-10 mb-24"
      >

        <h2 className="text-4xl font-bold mb-10 text-center">
          Our Banking Services
        </h2>

        <div className="grid md:grid-cols-4 gap-6">

          <div className="bg-zinc-900 p-6 rounded-2xl border border-zinc-800">
            <h3 className="font-bold text-xl mb-3">
              Personal Banking
            </h3>

            <p className="text-zinc-400">
              Savings accounts,
              current accounts,
              online banking and
              debit cards.
            </p>
          </div>

          <div className="bg-zinc-900 p-6 rounded-2xl border border-zinc-800">
            <h3 className="font-bold text-xl mb-3">
              Business Banking
            </h3>

            <p className="text-zinc-400">
              SME solutions,
              business accounts
              and corporate banking.
            </p>
          </div>

          <div className="bg-zinc-900 p-6 rounded-2xl border border-zinc-800">
            <h3 className="font-bold text-xl mb-3">
              Loans & Finance
            </h3>

            <p className="text-zinc-400">
              Personal loans,
              vehicle loans and
              home financing.
            </p>
          </div>

          <div className="bg-zinc-900 p-6 rounded-2xl border border-zinc-800">
            <h3 className="font-bold text-xl mb-3">
              AI Assistant
            </h3>

            <p className="text-zinc-400">
              Smart support
              available anytime.
            </p>
          </div>

        </div>

      </section>

      {/* Statistics */}

      <section className="px-6 md:px-10 mb-24">

        <div className="grid md:grid-cols-3 gap-6">

          <div className="bg-zinc-900 rounded-2xl p-10 text-center">

            <h2 className="text-5xl font-bold text-red-500">
              1M+
            </h2>

            <p className="mt-4">
              Customers
            </p>

          </div>

          <div className="bg-zinc-900 rounded-2xl p-10 text-center">

            <h2 className="text-5xl font-bold text-red-500">
              250+
            </h2>

            <p className="mt-4">
              Branches
            </p>

          </div>

          <div className="bg-zinc-900 rounded-2xl p-10 text-center">

            <h2 className="text-5xl font-bold text-red-500">
              24/7
            </h2>

            <p className="mt-4">
              Digital Banking
            </p>

          </div>

        </div>

      </section>

      {/* Featured Products */}

      <section className="px-6 md:px-10 mb-24">

        <h2 className="text-4xl font-bold mb-10 text-center">
          Featured Products
        </h2>

        <div className="grid md:grid-cols-4 gap-6">

          {[
            "Savings Account",
            "Credit Card",
            "Fixed Deposit",
            "Personal Loan",
          ].map((item) => (

            <div
              key={item}
              className="
              bg-zinc-900
              border
              border-zinc-800
              rounded-2xl
              p-6
            "
            >

              <h3 className="font-bold text-xl mb-3">
                {item}
              </h3>

              <p className="text-zinc-400">
                Designed to help you
                manage your finances.
              </p>

            </div>

          ))}

        </div>

      </section>

      {/* Footer */}

      <footer className="border-t border-zinc-800 py-12">

        <div className="max-w-7xl mx-auto px-6 md:px-10">

          <div className="grid md:grid-cols-4 gap-8">

            <div>

              <h3 className="font-bold text-xl mb-4">
                NDB Secure Bank
              </h3>

              <p className="text-zinc-400">
                Modern digital banking
                solutions for individuals
                and businesses.
              </p>

            </div>

            <div>

              <h4 className="font-semibold mb-3">
                Banking
              </h4>

              <ul className="space-y-2 text-zinc-400">
                <li>Savings</li>
                <li>Current Accounts</li>
                <li>Cards</li>
              </ul>

            </div>

            <div>

              <h4 className="font-semibold mb-3">
                Loans
              </h4>

              <ul className="space-y-2 text-zinc-400">
                <li>Personal Loans</li>
                <li>Vehicle Loans</li>
                <li>Home Loans</li>
              </ul>

            </div>

            <div>

              <h4 className="font-semibold mb-3">
                Support
              </h4>

              <ul className="space-y-2 text-zinc-400">
                <li>Help Center</li>
                <li>AI Assistant</li>
                <li>Contact Us</li>
              </ul>

            </div>

          </div>

          <div className="mt-10 border-t border-zinc-800 pt-6 text-center text-zinc-500">
            © 2026 NDB Secure Bank. All Rights Reserved.
          </div>

        </div>

      </footer>

    </div>
  );
}