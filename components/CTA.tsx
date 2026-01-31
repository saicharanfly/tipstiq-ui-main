"use client";

import Section from "./Section";
import FadeIn from "./FadeIn";
import Link from "next/link";

export default function CTA() {
  return (
    <Section id="ctacc" className="bg-#F6F7F9 py-28">
      <FadeIn>
        <div className="max-w-6xl mx-auto px-6">

          {/* CTA CARD */}
          <div
            className="
              relative overflow-hidden
              rounded-3xl
              px-10 py-20
              text-center
              bg-[#4A6FA5]
            "
          >
            {/* SOFT OVERLAY */}
            <div className="absolute inset-0 bg-black/5 pointer-events-none" />

            {/* CONTENT */}
            <div className="relative z-10 max-w-3xl mx-auto">

              <h2 className="text-3xl md:text-4xl font-semibold text-white mb-6">
                Ready to Join the Future of <br />
                Creator Support?
              </h2>

              <p className="text-white/80 leading-relaxed mb-10">
                Whether you&apos;re a creator looking to build sustainable income
                or a fan wanting to support ethically—Tipstiq is your platform.
              </p>

              {/* BUTTONS */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center">

                {/* PRIMARY */}
                <Link
                  href="/join"
                  className="
                    px-8 py-3
                    rounded-xl
                    bg-[#C9A24D]
                    text-white
                    font-medium
                    hover:brightness-95
                    transition
                  "
                >
                  Join Tipstiq →
                </Link>

                {/* SECONDARY */}
                <Link
                  href="/about"
                  className="
                    px-8 py-3
                    rounded-xl
                    border border-white/40
                    text-white
                    font-medium
                    hover:bg-white/10
                    transition
                  "
                >
                  Learn More
                </Link>

              </div>
            </div>
          </div>

        </div>
      </FadeIn>
    </Section>
  );
}
