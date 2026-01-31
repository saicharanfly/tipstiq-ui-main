"use client";

import Section from "@/components/Section";
import FadeIn from "@/components/FadeIn";
import Link from "next/link";

export default function TransparencyPage() {
  return (
    <main className="bg-[#F6F7F9]">

      {/* ================= HERO ================= */}
      <Section>
        <FadeIn>
          <div className="max-w-4xl mx-auto px-6 text-center">
            <div className="inline-flex px-6 py-3 rounded-full bg-[#4A6FA5] text-white text-sm font-medium mb-6">
              Transparency
            </div>

            <h1 className="text-4xl md:text-6xl font-semibold text-[#0B1220] mb-6">
              Radical Transparency.
              <br /> Real Accountability.
            </h1>

            <p className="text-xl md:text-2xl text-gray-600 leading-relaxed">
              We believe trust is earned through clarity. Tipstiq is built on open
              systems, visible economics, and community-first accountability.
            </p>
          </div>
        </FadeIn>
      </Section>

      {/* ================= PLATFORM ECONOMICS ================= */}
      <Section>
        <FadeIn>
          <div className="max-w-5xl mx-auto px-6">
            <h2 className="text-3xl md:text-5xl font-semibold text-[#1C1F24] mb-10">
              Platform Economics
            </h2>

            <p className="text-xl md:text-2xl text-gray-600 leading-relaxed mb-8">
              Unlike traditional platforms, Tipstiq does not hide its fee structure.
              Every transaction is transparent, predictable, and creator-first.
            </p>

            <ul className="space-y-6 text-lg text-gray-700">
              <li>• No hidden platform fees</li>
              <li>• Clear creator earnings breakdown</li>
              <li>• Publicly documented platform cuts</li>
              <li>• No algorithmic revenue suppression</li>
            </ul>
          </div>
        </FadeIn>
      </Section>

      {/* ================= DATA & GOVERNANCE ================= */}
      <Section>
        <FadeIn>
          <div className="max-w-5xl mx-auto px-6">
            <h2 className="text-3xl md:text-5xl font-semibold text-[#1C1F24] mb-10">
              Data & Governance
            </h2>

            <p className="text-xl md:text-2xl text-gray-600 leading-relaxed mb-8">
              Creators retain ownership of their data. Governance decisions are
              community-driven and auditable.
            </p>

            <ul className="space-y-6 text-lg text-gray-700">
              <li>• No selling of creator data</li>
              <li>• Open governance proposals</li>
              <li>• Public DAO voting records</li>
              <li>• Community-reviewed platform changes</li>
            </ul>
          </div>
        </FadeIn>
      </Section>

      {/* ================= REPORTS ================= */}
      <Section>
        <FadeIn>
          <div className="max-w-4xl mx-auto px-6 text-center">
            <h2 className="text-3xl md:text-5xl font-semibold text-[#1C1F24] mb-8">
              Transparency Reports
            </h2>

            <p className="text-xl md:text-2xl text-gray-600 mb-12 leading-relaxed">
              We publish regular reports detailing platform revenue, governance
              decisions, and ecosystem health.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/reports/financial"
                className="px-8 py-4 rounded-xl bg-[#4A6FA5] text-white text-lg font-medium hover:brightness-95 transition"
              >
                Financial Reports →
              </Link>

              <Link
                href="/reports/governance"
                className="px-8 py-4 rounded-xl border border-[#4A6FA5]/40 text-[#4A6FA5] text-lg font-medium hover:bg-[#4A6FA5]/5 transition"
              >
                Governance Reports
              </Link>
            </div>
          </div>
        </FadeIn>
      </Section>

      {/* ================= CTA ================= */}
      <Section>
        <FadeIn>
          <div className="max-w-4xl mx-auto px-6 text-center">
            <h2 className="text-4xl md:text-5xl font-semibold text-[#1C1F24] mb-6">
              Trust Should Be Verifiable
            </h2>

            <p className="text-xl md:text-2xl text-gray-600 mb-10">
              Transparency isn’t a feature — it’s a foundation. Join a platform
              built on openness and accountability.
            </p>

            <Link
              href="/join"
              className="inline-flex px-10 py-4 rounded-xl bg-[#4A6FA5] text-white text-lg font-medium hover:brightness-95 transition"
            >
              Join Tipstiq →
            </Link>
          </div>
        </FadeIn>
      </Section>

    </main>
  );
}
