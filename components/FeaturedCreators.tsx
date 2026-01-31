"use client";

import Section from "./Section";
import FadeIn from "./FadeIn";
import Image from "next/image";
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
  
];

export default function FeaturedCreators() {
  return (
    <Section id="creators"className="bg-#F6F7F9 py-28">
      <div className="max-w-6xl mx-auto px-10">

        {/* ================= HEADER ================= */}
        <FadeIn>
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h2 className="text-3xl font-semibold text-[#1C1F24] mb-3">
              Featured Creators
            </h2>
            <p className="text-gray-600">
              Discover verified creators building sustainable careers through ethical tipping.
            </p>
          </div>
        </FadeIn>

        {/* ================= CARDS ================= */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">

          {creators.map((creator, index) => (
            <FadeIn key={creator.slug} delay={index * 40}>
              <Link
                href={`/creators/${creator.slug}`}
                className="group"
              >
                <div
                  className="
                    overflow-hidden
                    rounded-2xl
                    bg-white
                    border border-black/5
                    transition
                    hover:translate-y-[-4px]
                    hover:shadow-[0_20px_40px_rgba(0,0,0,0.15)]
                    flex flex-col
                  "
                >
                  {/* IMAGE */}
                  <div className="relative h-48 overflow-hidden">
                    <Image
                      src={creator.image}
                      alt={creator.name}
                      fill
                      className="
                        object-cover
                        grayscale
                        transition duration-300
                        group-hover:grayscale-0
                      "
                    />
                  </div>

                  {/* TEXT */}
                  <div className="p-4 text-center flex-1">
                    <h4 className="font-medium text-[#1C1F24]">
                      {creator.name}
                    </h4>

                    <p className="text-sm text-gray-600 mt-1">
                      {creator.role}
                    </p>
                  </div>

                  {/* TIPS BADGE */}
                  <div className="pb-4 flex justify-center">
                    <span
                      className="
                        px-4 py-1.5
                        rounded-full
                        text-xs font-medium
                        bg-[#EDF3FB]
                        text-[#4A6FA5]
                      "
                    >
                      {creator.tips}
                    </span>
                  </div>
                </div>
              </Link>
            </FadeIn>
          ))}

        </div>

        {/* ================= VIEW ALL ================= */}
        <FadeIn delay={120}>
          <div className="text-center mt-16">
            <Link
              href="/search"
              className="text-sm font-medium text-[#4A6FA5] hover:underline"
            >
              View All Creators →
            </Link>
          </div>
        </FadeIn>

      </div>
    </Section>
  );
}
