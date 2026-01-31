"use client";

import Section from "./Section";
import FadeIn from "./FadeIn";
import {
  ShieldCheck,
  Eye,
  Scale,
  FileCheck,
} from "lucide-react";

export default function TrustLayer() {
  return (
    <Section id="trust" className="bg-#F6F7F9 py-28">

      {/* ================= HEADER ================= */}
      <FadeIn>
        <div className="max-w-3xl mx-auto text-center mb-20 px-6">
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-[#EEF2F7] text-sm text-gray-600 mb-6">
            Our Foundation
          </div>

          <h2 className="text-3xl md:text-4xl font-semibold text-[#1C1F24] mb-4">
            Built on Trust & Integrity
          </h2>

          <p className="text-gray-600 leading-relaxed">
            Tipstiq isn&apos;t just another platform—it&apos;s a commitment to ethical
            practices, transparent operations, and creator-first governance.
          </p>
        </div>
      </FadeIn>

      {/* ================= TRUST CARDS ================= */}
      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-4 gap-6 mb-20">

        <TrustCard
          icon={<ShieldCheck size={22} />}
          title="Ethics First"
          desc="Every decision prioritizes creator wellbeing and fair value exchange."
        />

        <TrustCard
          icon={<Eye size={22} />}
          title="Full Transparency"
          desc="Open treasury, clear fees, and visible governance for complete trust."
        />

        <TrustCard
          icon={<Scale size={22} />}
          title="DAO Governance"
          desc="Community-driven decisions with voting rights for token holders."
        />

        <TrustCard
          icon={<FileCheck size={22} />}
          title="Compliance Ready"
          desc="Built-in KYC/AML processes and regulatory-aligned operations."
        />

      </div>

      {/* ================= METRICS ================= */}
      <FadeIn delay={80}>
        <div className="max-w-6xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-10 text-center">

          <Metric value="0%" label="Hidden Fees" />
          <Metric value="100%" label="Open Treasury" />
          <Metric value="24/7" label="Audit Logging" />
          <Metric value="KYC" label="Verified Creators" />

        </div>
      </FadeIn>

    </Section>
  );
}

/* ----------------------------------------
   TRUST CARD
---------------------------------------- */
function TrustCard({
  icon,
  title,
  desc,
}: {
  icon: React.ReactNode;
  title: string;
  desc: string;
}) {
  return (
    <FadeIn>
      <div className="bg-white border border-[#EFE6C8] rounded-3xl p-8 text-center">

        <div className="w-12 h-12 mx-auto mb-6 rounded-2xl bg-[#EDF3FB] text-[#4A6FA5] flex items-center justify-center">
          {icon}
        </div>

        <h3 className="font-semibold text-[#1C1F24] mb-2">
          {title}
        </h3>

        <p className="text-sm text-gray-600 leading-relaxed">
          {desc}
        </p>
      </div>
    </FadeIn>
  );
}

/* ----------------------------------------
   METRIC
---------------------------------------- */
function Metric({
  value,
  label,
}: {
  value: string;
  label: string;
}) {
  return (
    <div>
      <div className="text-3xl font-semibold text-[#1C1F24] mb-1">
        {value}
      </div>
      <div className="text-sm text-gray-500">
        {label}
      </div>
    </div>
  );
}
