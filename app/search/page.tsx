"use client";

import { useState } from "react";
import Section from "@/components/Section";
import FadeIn from "@/components/FadeIn";
import Image from "next/image";
import { Search } from "lucide-react";
import Link from "next/link";

const creators = [
  {
    name: "Mr. Beast",
    slug: "mr-beast",
    role: "Entertainment Creator",
    tips: "2,340 TIPS",
    image: "/creators/mrbeast.jpg",
  },
  {
    name: "Maya Chen",
    slug: "maya-chen",
    role: "Digital Artist",
    tips: "5,120 TIPS",
    image: "/creators/emma.jpg",
  },
  {
    name: "Jordan Blake",
    slug: "jordan-blake",
    role: "Podcaster",
    tips: "3,890 TIPS",
    image: "/creators/mkphd.jpg",
  },
  {
    name: "IShowSpeed",
    slug: "ishowspeed",
    role: "Live Streamer",
    tips: "1,780 TIPS",
    image: "/creators/speed.jpg",
  },
  {
    name: "Elon Musk",
    slug: "elon-musk",
    role: "Tech Entrepreneur",
    tips: "1,780 TIPS",
    image: "/images/rich.jpg",
  },
  {
    name: "Mukesh Ambani",
    slug: "mukesh-ambani",
    role: "Business Leader",
    tips: "1,780 TIPS",
    image: "/images/mukesh.jpg",
  },
  {
    name: "Bill Gates",
    slug: "bill-gates",
    role: "Philanthropist",
    tips: "1,780 TIPS",
    image: "/images/gates.jpg",
  },
  {
    name: "Steve Jobs",
    slug: "steve-jobs",
    role: "Visionary Innovator",
    tips: "1,780 TIPS",
    image: "/images/jobs.jpg",
  },
];

export default function SearchPage() {
  const [query, setQuery] = useState("");

  const filteredCreators = creators.filter((creator) =>
    creator.name.toLowerCase().includes(query.toLowerCase()) ||
    creator.role.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <>
      {/* ================= SEARCH HERO ================= */}
      <Section className="pt-24 pb-16">
        <div className="max-w-4xl mx-auto px-6 text-center">

          <FadeIn>
            <div
              className="
                inline-flex items-center gap-2
                px-4 py-2
                rounded-full
                bg-[#4A6FA5]/10
                border border-[#4A6FA5]/20
                text-[#4A6FA5]
                text-sm font-medium
                mb-8
              "
            >
              Discover Creators You Like
            </div>
          </FadeIn>

          <FadeIn delay={40}>
            <h1 className="text-4xl md:text-5xl font-semibold text-[#1C1F24] mb-4">
              Discover Creators
            </h1>
          </FadeIn>

          <FadeIn delay={80}>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto mb-10">
              Explore verified creators building sustainable careers through
              ethical tipping. No algorithms. No manipulation. Just creators
              worth supporting.
            </p>
          </FadeIn>

          {/* SEARCH BAR */}
          <FadeIn delay={120}>
            <div className="relative max-w-xl mx-auto">
              <Search
                size={18}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
              />
              <input
                type="text"
                placeholder="Search by name or category…"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="
                  w-full
                  pl-12 pr-4 py-3
                  rounded-2xl
                  border border-gray-300
                  focus:outline-none
                  focus:ring-2 focus:ring-[#4A6FA5]/30
                  text-gray-700
                "
              />
            </div>
          </FadeIn>

        </div>
      </Section>

      {/* ================= RESULTS ================= */}
      <Section className="bg-[#F9FBFE] py-24">
        <div className="max-w-6xl mx-auto px-6">

          <FadeIn>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">

              {filteredCreators.map((creator, index) => (
                <FadeIn key={creator.slug} delay={index * 40}>
                  <Link
                    href={`/creators/${creator.slug}`}
                    className="h-full block"
                  >
                    <div
                      className="
                        rounded-2xl
                        bg-white
                        border border-black/5
                        overflow-hidden
                        flex flex-col
                        h-full
                        transition
                        hover:translate-y-[-4px]
                        hover:shadow-[0_18px_40px_rgba(0,0,0,0.12)]
                        cursor-pointer
                      "
                    >
                      {/* IMAGE */}
                      <div className="relative h-48">
                        <Image
                          src={creator.image}
                          alt={creator.name}
                          fill
                          className="
                            object-cover
                            grayscale
                            transition duration-300
                            hover:grayscale-0
                          "
                        />
                      </div>

                      {/* CONTENT */}
                      <div className="p-5 text-center flex flex-col flex-1">
                        <h4 className="font-semibold text-[#1C1F24]">
                          {creator.name}
                        </h4>

                        <p className="text-sm text-gray-500 mt-1">
                          {creator.role}
                        </p>

                        {/* TIPS */}
                        <div className="mt-auto pt-4 flex justify-center">
                          <span
                            className="
                              px-4 py-1.5
                              rounded-full
                              bg-[#4A6FA5]/10
                              text-[#4A6FA5]
                              text-sm font-medium
                            "
                          >
                            {creator.tips}
                          </span>
                        </div>
                      </div>
                    </div>
                  </Link>
                </FadeIn>
              ))}

            </div>
          </FadeIn>

          {/* EMPTY STATE */}
          {filteredCreators.length === 0 && (
            <div className="text-center text-gray-500 mt-16">
              No creators match your search.
            </div>
          )}

        </div>
      </Section>
    </>
  );
}
