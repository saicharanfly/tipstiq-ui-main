"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

export default function PartnersPage() {
  const [activeTab, setActiveTab] = useState<
    "team" | "customer" | "community" | null
  >(null);

  return (
    <main className="min-h-screen bg-#F6F7F9">
      {/* ================= HERO ================= */}
      <section className="max-w-6xl mx-auto px-6 py-28">
        <div className="grid md:grid-cols-2 gap-20 items-center">

          {/* LEFT CONTENT */}
          <div>
            {/* TOP LINKS */}
            <div className="flex gap-6 mb-6 text-xs tracking-[0.25em] font-medium">
              {/* TEAM */}
              <Link
                href="/about"
                onClick={() => setActiveTab("team")}
                className="text-gray-500 hover:text-[#C9A24D] transition"
              >
                TEAM
              </Link>

              {/* CUSTOMER */}
              <a
                href="#customers"
                onClick={() => setActiveTab("customer")}
                className={`
                  transition
                  ${
                    activeTab === "customer"
                      ? "text-[#C9A24D]"
                      : "text-gray-500 hover:text-[#C9A24D]"
                  }
                `}
              >
                CUSTOMER
              </a>

              {/* COMMUNITY */}
              <button
                onClick={() => setActiveTab("community")}
                className={`
                  transition
                  ${
                    activeTab === "community"
                      ? "text-[#C9A24D]"
                      : "text-gray-500 hover:text-[#C9A24D]"
                  }
                `}
              >
                COMMUNITY
              </button>
            </div>

            <h1 className="text-4xl md:text-5xl font-semibold text-[#1C1F24] leading-tight mb-6">
              We Work With the <br /> Best Partners
            </h1>

            <p className="text-gray-600 max-w-md leading-relaxed mb-10">
              While we are at the forefront of ethical creator finance, we
              collaborate with partners who believe in transparency,
              sustainability, and long-term value creation.
            </p>

            {/* READ MORE */}
            <Link
              href="/about"
             className="
            px-10 py-4
            rounded-xl
            bg-[#4A6FA5]
            text-white
            text-lg font-medium
            hover:brightness-95
            transition
          "
            >
              READ MORE
            </Link>
          </div>

          {/* RIGHT LOGOS */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-x-12 gap-y-14 items-center justify-items-center">
            {[
              "/logos/partner1.jpg",
              "/logos/partner2.jpg",
              "/logos/partner3.jpg",
              "/logos/partner4.jpg",
              "/logos/partner5.jpg",
              "/logos/partner6.png",
            ].map((logo, index) => (
              <div
                key={index}
                className={`
                  transition-all duration-300
                  ${
                    activeTab === "community"
                      ? "opacity-100"
                      : "opacity-70 hover:opacity-100"
                  }
                `}
              >
                <Image
                  src={logo}
                  alt="Partner logo"
                  width={120}
                  height={60}
                  className={`
                    object-contain transition-all duration-300
                    ${
                      activeTab === "community"
                        ? "grayscale-0"
                        : "grayscale hover:grayscale-0"
                    }
                  `}
                />
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* ================= CUSTOMERS SECTION ================= */}
      <section
        id="customers"
        className="bg-#F6F7F9 py-32 scroll-mt-28"
      >
        <div className="max-w-5xl mx-auto px-6">

          {/* HEADER */}
          <div className="text-center mb-16">
            <p className="text-xs tracking-[0.25em] text-gray-500 mb-4">
              OUR CUSTOMERS
            </p>

            <h2 className="text-4xl md:text-5xl font-semibold text-[#1C1F24] mb-6">
              Trusted by Creators, Platforms, and Institutions
            </h2>

            <p className="text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Tipstiq works with forward-thinking creators, fintech platforms,
              and digital communities that value transparency, ethical
              monetization, and long-term sustainability.
            </p>
          </div>

          {/* CONTENT */}
          <div className="grid md:grid-cols-2 gap-16 items-start">

            {/* LEFT */}
            <div>
              <p className="text-lg text-gray-600 leading-relaxed mb-6">
                Our customers range from independent creators building their
                first communities to established platforms serving millions
                of users. What unites them is a shared belief that creator
                economics should be fair, transparent, and community-driven.
              </p>

              <p className="text-lg text-gray-600 leading-relaxed">
                We proudly support teams and creators working alongside
                industry-leading infrastructure providers such as{" "}
                <span className="font-medium text-[#1C1F24]">
                  Stripe, PayPal, AWS, Polygon, Cloudflare, and Notion
                </span>
                . These partnerships allow us to deliver secure payments,
                scalable systems, and reliable global access.
              </p>
            </div>

            {/* RIGHT */}
            <div className="rounded-2xl bg-white border border-gray-200 p-8">
              <h3 className="text-lg font-semibold text-[#1C1F24] mb-4">
                Who We Serve
              </h3>

              <ul className="space-y-3 text-gray-600 text-sm">
                <li>• Independent creators & digital artists</li>
                <li>• Media platforms & content networks</li>
                <li>• Creator-focused fintech products</li>
                <li>• Web3 communities & DAOs</li>
                <li>• Global fan-driven communities</li>
              </ul>
            </div>

          </div>
        </div>
      </section>
    </main>
  );
}
