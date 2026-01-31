"use client";

import Section from "@/components/Section";
import FadeIn from "@/components/FadeIn";
import { ShieldCheck } from "lucide-react";
import { Heart, Check } from "lucide-react";
import { Eye, Scale, Lock} from "lucide-react";
import { FileCheck, Users, TrendingUp } from "lucide-react";
import { X, AlertTriangle } from "lucide-react";
import Link from "next/link";

export default function EthicsPage() {
  return (
    <main className="bg-#F6F7F9">

      {/* ================= HERO ================= */}
      <Section id="ethics-hero" className="pt-32 pb-20">
        <FadeIn>
          <div className="max-w-4xl mx-auto px-6 text-center">

            {/* PILL */}
            <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-[#4A6FA5]/10 text-[#4A6FA5] text-sm font-medium mb-8">
              <ShieldCheck size={16} strokeWidth={1.8} />
              Our Ethics Framework
            </div>

            {/* TITLE */}
            <h1 className="text-4xl md:text-5xl font-semibold text-[#1C1F24] leading-tight mb-6">
              Ethics Aren&apos;t Optional
            </h1>

            {/* SUBTEXT */}
            <p className="text-lg text-gray-600 leading-relaxed max-w-3xl mx-auto">
              In an industry rife with exploitation and hidden agendas, we
              choose a different path. Our ethical framework isn&apos;t marketing
              — it&apos;s the foundation of everything we build.
            </p>

          </div>
        </FadeIn>
      </Section>

      {/* ================= BODY CONTENT ================= */}
      <Section className="pt-8 pb-32">
        <FadeIn>
          <div className="max-w-4xl mx-auto px-6 text-left space-y-8">

            <p className="text-lg text-gray-600 leading-relaxed">
              The creator economy is broken. Platforms promise to help creators
              succeed, then build business models designed to extract maximum
              value while giving back as little as possible. Opaque fee
              structures, algorithmic manipulation, and sudden policy changes
              leave creators feeling like passengers in their own careers.
            </p>

            <p className="text-lg text-gray-600 leading-relaxed">
              <span className="font-medium text-[#1C1F24]">
                Tipstiq exists to fix this.
              </span>{" "}
              We&apos;ve built our platform from day one with an ethics-first
              approach. Not because it&apos;s trendy, but because it&apos;s the
              only way to build something that genuinely serves creators for
              the long term.
            </p>

          </div>
        </FadeIn>
      </Section>
      {/* ================= OUR ETHICAL PRINCIPLES ================= */}
<Section id="principles" className="pt-24 pb-32">
  <FadeIn>
    <div className="max-w-6xl mx-auto px-6">

      {/* SECTION HEADER */}
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-4xl font-semibold text-[#1C1F24] mb-4">
          Our Ethical Principles
        </h2>
        <p className="text-lg text-gray-600 max-w-3xl mx-auto">
          These aren&apos;t aspirations—they&apos;re binding commitments built
          into our platform architecture.
        </p>
      </div>

      {/* PRINCIPLE CARD */}
      <div className="rounded-3xl bg-white border border-gray-200 p-8 md:p-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">

          {/* LEFT */}
          <div>
            <div className="w-12 h-12 rounded-2xl bg-[#EDF3FB] flex items-center justify-center text-[#4A6FA5] mb-6">
              <Heart size={22} strokeWidth={1.8} />
            </div>

            <h3 className="text-2xl font-semibold text-[#1C1F24] mb-4">
              Creator-First Philosophy
            </h3>

            <p className="text-lg text-gray-600 leading-relaxed max-w-md">
              Every feature, policy, and decision starts with one question:
              does this benefit our creators?
            </p>
          </div>

          {/* RIGHT */}
          <div className="rounded-2xl bg-[#F9FBFE] border border-[#E3ECF7] p-6 md:p-8">
            <h4 className="font-medium text-[#1C1F24] mb-4">
              What this means in practice:
            </h4>

            <ul className="space-y-4">
              <li className="flex gap-3">
                <span className="w-6 h-6 rounded-full bg-[#EDF3FB] flex items-center justify-center text-[#4A6FA5] flex-shrink-0">
                  <Check size={14} strokeWidth={2.5} />
                </span>
                <span className="text-gray-600">
                  Creator earnings are never held hostage to platform metrics
                </span>
              </li>

              <li className="flex gap-3">
                <span className="w-6 h-6 rounded-full bg-[#EDF3FB] flex items-center justify-center text-[#4A6FA5] flex-shrink-0">
                  <Check size={14} strokeWidth={2.5} />
                </span>
                <span className="text-gray-600">
                  No algorithmic suppression based on content preferences
                </span>
              </li>

              <li className="flex gap-3">
                <span className="w-6 h-6 rounded-full bg-[#EDF3FB] flex items-center justify-center text-[#4A6FA5] flex-shrink-0">
                  <Check size={14} strokeWidth={2.5} />
                </span>
                <span className="text-gray-600">
                  Transparent revenue sharing with no hidden platform takes
                </span>
              </li>

              <li className="flex gap-3">
                <span className="w-6 h-6 rounded-full bg-[#EDF3FB] flex items-center justify-center text-[#4A6FA5] flex-shrink-0">
                  <Check size={14} strokeWidth={2.5} />
                </span>
                <span className="text-gray-600">
                  Creator data belongs to creators—we never sell it
                </span>
              </li>
            </ul>
          </div>

        </div>
      </div>
      {/* ================= ETHICAL PRINCIPLE: RADICAL TRANSPARENCY ================= */}
<div className="rounded-3xl bg-white border border-gray-200 p-8 md:p-12 mt-12">
  <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">

    {/* LEFT */}
    <div>
      <div className="w-12 h-12 rounded-2xl bg-[#EDF3FB] flex items-center justify-center text-[#4A6FA5] mb-6">
        <Eye size={22} strokeWidth={1.8} />
      </div>

      <h3 className="text-2xl font-semibold text-[#1C1F24] mb-4">
        Radical Transparency
      </h3>

      <p className="text-lg text-gray-600 leading-relaxed max-w-md">
        We believe sunlight is the best disinfectant. Everything we do
        is visible to our community.
      </p>
    </div>

    {/* RIGHT */}
    <div className="rounded-2xl bg-[#F9FBFE] border border-[#E3ECF7] p-6 md:p-8">
      <h4 className="font-medium text-[#1C1F24] mb-4">
        What this means in practice:
      </h4>

      <ul className="space-y-4">
        {[
          "Public treasury dashboard showing all platform funds",
          "Open fee structure—no surprise charges ever",
          "Quarterly transparency reports published publicly",
          "Real-time audit logs accessible to all stakeholders",
        ].map((item) => (
          <li key={item} className="flex gap-3">
            <span className="w-6 h-6 rounded-full bg-[#EDF3FB] flex items-center justify-center text-[#4A6FA5] flex-shrink-0">
              <Check size={14} strokeWidth={2.5} />
            </span>
            <span className="text-gray-600">{item}</span>
          </li>
        ))}
      </ul>
    </div>

  </div>
</div>

{/* ================= ETHICAL PRINCIPLE: FAIR VALUE EXCHANGE ================= */}
<div className="rounded-3xl bg-white border border-gray-200 p-8 md:p-12 mt-12">
  <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">

    {/* LEFT */}
    <div>
      <div className="w-12 h-12 rounded-2xl bg-[#EDF3FB] flex items-center justify-center text-[#4A6FA5] mb-6">
        <Scale size={22} strokeWidth={1.8} />
      </div>

      <h3 className="text-2xl font-semibold text-[#1C1F24] mb-4">
        Fair Value Exchange
      </h3>

      <p className="text-lg text-gray-600 leading-relaxed max-w-md">
        When a fan tips a creator, the creator receives fair value.
        Period.
      </p>
    </div>

    {/* RIGHT */}
    <div className="rounded-2xl bg-[#F9FBFE] border border-[#E3ECF7] p-6 md:p-8">
      <h4 className="font-medium text-[#1C1F24] mb-4">
        What this means in practice:
      </h4>

      <ul className="space-y-4">
        {[
          "Industry-low platform fees clearly disclosed upfront",
          "No predatory conversion rates or hidden spreads",
          "Creators choose their own cash-out timing",
          "No minimum holding periods or arbitrary restrictions",
        ].map((item) => (
          <li key={item} className="flex gap-3">
            <span className="w-6 h-6 rounded-full bg-[#EDF3FB] flex items-center justify-center text-[#4A6FA5] flex-shrink-0">
              <Check size={14} strokeWidth={2.5} />
            </span>
            <span className="text-gray-600">{item}</span>
          </li>
        ))}
      </ul>
    </div>

  </div>
</div>

{/* ================= ETHICAL PRINCIPLE: PRIVACY & SECURITY ================= */}
<div className="rounded-3xl bg-white border border-gray-200 p-8 md:p-12 mt-12">
  <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">

    {/* LEFT */}
    <div>
      <div className="w-12 h-12 rounded-2xl bg-[#EDF3FB] flex items-center justify-center text-[#4A6FA5] mb-6">
        <Lock size={22} strokeWidth={1.8} />
      </div>

      <h3 className="text-2xl font-semibold text-[#1C1F24] mb-4">
        Privacy & Security
      </h3>

      <p className="text-lg text-gray-600 leading-relaxed max-w-md">
        Your financial data and personal information are protected
        with institutional-grade security.
      </p>
    </div>

    {/* RIGHT */}
    <div className="rounded-2xl bg-[#F9FBFE] border border-[#E3ECF7] p-6 md:p-8">
      <h4 className="font-medium text-[#1C1F24] mb-4">
        What this means in practice:
      </h4>

      <ul className="space-y-4">
        {[
          "End-to-end encryption for all transactions",
          "Zero-knowledge architecture where possible",
          "Regular third-party security audits",
          "GDPR and CCPA compliant data practices",
        ].map((item) => (
          <li key={item} className="flex gap-3">
            <span className="w-6 h-6 rounded-full bg-[#EDF3FB] flex items-center justify-center text-[#4A6FA5] flex-shrink-0">
              <Check size={14} strokeWidth={2.5} />
            </span>
            <span className="text-gray-600">{item}</span>
          </li>
        ))}
      </ul>
    </div>

  </div>
</div>

    </div>
  </FadeIn>
</Section>
    {/* ================= OUR COMMITMENTS ================= */}
<Section id="commitments" className="pt-24 pb-32">
  <FadeIn>
    <div className="max-w-6xl mx-auto px-6">

      {/* HEADER */}
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-4xl font-semibold text-[#1C1F24] mb-4">
          Our Commitments
        </h2>
        <p className="text-lg text-gray-600 max-w-3xl mx-auto">
          Beyond principles, these are the concrete commitments we make to our
          community.
        </p>
      </div>

      {/* CARDS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">

        {/* COMMITMENT 1 */}
        <div className="rounded-2xl bg-white border border-[#E3ECF7] p-6 text-center">
  <div className="flex justify-center mb-5">
    <div className="w-11 h-11 rounded-xl bg-[#EDF3FB] flex items-center justify-center text-[#4A6FA5]">
              <FileCheck size={20} strokeWidth={1.8} />
            </div>
          </div>

          <h3 className="font-semibold text-[#1C1F24] mb-2">
            Regulatory Compliance
          </h3>

          <p className="text-sm text-gray-600 leading-relaxed">
            We work with regulators, not around them. Our compliance-first
            approach ensures long-term platform stability.
          </p>
        </div>

        {/* COMMITMENT 2 */}
        <div className="rounded-2xl bg-white border border-[#E3ECF7] p-6 text-center">
  <div className="flex justify-center mb-5">
    <div className="w-11 h-11 rounded-xl bg-[#EDF3FB] flex items-center justify-center text-[#4A6FA5]">
              <Users size={20} strokeWidth={1.8} />
            </div>
          </div>

          <h3 className="font-semibold text-[#1C1F24] mb-2">
            Community Governance
          </h3>

          <p className="text-sm text-gray-600 leading-relaxed">
            Major platform decisions are made by our community through
            transparent DAO voting mechanisms.
          </p>
        </div>

        {/* COMMITMENT 3 */}
        <div className="rounded-2xl bg-white border border-[#E3ECF7] p-6 text-center">
  <div className="flex justify-center mb-5">
    <div className="w-11 h-11 rounded-xl bg-[#EDF3FB] flex items-center justify-center text-[#4A6FA5]">
              <TrendingUp size={20} strokeWidth={1.8} />
            </div>
          </div>

          <h3 className="font-semibold text-[#1C1F24] mb-2">
            Sustainable Economics
          </h3>

          <p className="text-sm text-gray-600 leading-relaxed">
            Our business model is designed for longevity—not short-term gains
            at creator expense.
          </p>
        </div>

      </div>
    </div>
  </FadeIn>
</Section>
{/* ================= OUR RED LINES ================= */}
<Section id="red-lines" className="pt-24 pb-32 ">
  <FadeIn>
    <div className="max-w-4xl mx-auto px-6">

      {/* HEADER */}
      <div className="text-center mb-14">

        {/* PILL */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full 
                        bg-red-50 border border-red-100 
                        text-red-600 text-sm font-medium mb-6">
          <AlertTriangle size={14} strokeWidth={1.8} />
          Our Red Lines
        </div>

        <h2 className="text-3xl md:text-4xl font-semibold text-[#1C1F24] mb-4">
          What We Will Never Do
        </h2>

        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          Some lines should never be crossed. These are non-negotiable boundaries.
        </p>
      </div>

      {/* CARD */}
      <div className="rounded-3xl bg-white border border-[#E3ECF7] p-8 md:p-10">
        <ul className="space-y-6">

          {[
            "Predatory lending or credit products",
            "Gambling mechanics or speculative features",
            "Selling user data to third parties",
            "Algorithmic manipulation of creator earnings",
            "Hidden fees or surprise charges",
            "Arbitrary account suspensions without due process",
          ].map((item) => (
            <li key={item} className="flex items-start gap-4">

              {/* ICON */}
              <span className="w-7 h-7 rounded-full 
                               bg-red-50 
                               flex items-center justify-center 
                               text-red-400 
                               flex-shrink-0 mt-0.5">
                <X size={14} strokeWidth={2} />
              </span>

              <span className="text-gray-700 text-base leading-relaxed">
                {item}
              </span>
            </li>
          ))}

        </ul>
      </div>

    </div>
  </FadeIn>
</Section>
{/* ================= HOLD US ACCOUNTABLE ================= */}
<Section id="accountability" className="pt-24 pb-32 ">
  <FadeIn>
    <div className="max-w-3xl mx-auto px-6 text-center">

      {/* HEADING */}
      <h2 className="text-3xl md:text-4xl font-semibold text-[#1C1F24] mb-5">
        Hold Us Accountable
      </h2>

      {/* DESCRIPTION */}
      <p className="text-lg text-gray-600 leading-relaxed max-w-2xl mx-auto mb-10">
        We believe in accountability. If you ever see us falling short of these
        commitments, we want to know. Our ethics board reviews all community
        feedback.
      </p>

      {/* ACTIONS */}
      <div className="flex flex-col sm:flex-row gap-4 justify-center">

        {/* PRIMARY */}
         <a
          href="/contact"
          className="
            inline-flex items-center justify-center
            px-7 py-3.5
            rounded-xl
            bg-[#4A6FA5]
            text-white font-semibold
            shadow-[0_6px_18px_rgba(74,111,165,0.35)]
            transition
            hover:brightness-95
            active:scale-[0.98]
          "
         >
          Report a Concern →
        </a>


        {/* SECONDARY */}
      <Link
  href="/transparency"
  className="
    inline-flex items-center justify-center
    px-6 py-3 rounded-xl
    border border-gray-300
    text-gray-700
    font-medium
    transition
    hover:bg-gray-50
  "
>
  View Transparency Reports
</Link>

      </div>
    </div>
  </FadeIn>
</Section>


    </main>
  );
}
