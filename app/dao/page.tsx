"use client";
import {
  CheckSquare,
  FileText,
  Wallet,
  Shield
} from "lucide-react";
import { Clock, CheckCircle } from "lucide-react";
import { ArrowRight } from "lucide-react";

import Section from "@/components/Section";
import FadeIn from "@/components/FadeIn";
import { ShieldCheck } from "lucide-react";
import Link from "next/link";

export default function DAOPage() {
  return (
    <main className="bg-#F6F7F9">

      {/* ================= HERO ================= */}
      <Section id="dao-hero" className="pt-32 pb-24">
        <FadeIn>
          <div className="max-w-4xl mx-auto px-6 text-center">

            {/* PILL */}
            <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-[#4A6FA5]/10 text-[#4A6FA5] text-sm font-medium mb-8">
              <ShieldCheck size={16} strokeWidth={1.8} />
              Decentralized Governance
            </div>

            {/* TITLE */}
            <h1 className="text-4xl md:text-5xl font-semibold text-[#1C1F24] leading-tight mb-6">
              Your Platform, Your Rules
            </h1>

            {/* SUBTEXT */}
            <p className="text-lg text-gray-600 leading-relaxed max-w-3xl mx-auto">
              Tipstiq is governed by its community through a Decentralized
              Autonomous Organization (DAO). Token holders vote on fees,
              features, and the platform&apos;s future direction.
            </p>

          </div>
        </FadeIn>
      </Section>

      {/* ================= WHAT IS DAO ================= */}
      <Section id="what-is-dao" className="pt-12 pb-32">
        <FadeIn>
          <div className="max-w-4xl mx-auto px-6 text-left">

            <h2 className="text-2xl font-semibold text-[#1C1F24] mb-4">
              What is a DAO?
            </h2>

            <p className="text-lg text-gray-600 leading-relaxed mb-6">
              A Decentralized Autonomous Organization is a community-led entity
              with no central authority. Decisions are made through proposals
              and voting by token holders, with rules enforced automatically
              through smart contracts.
            </p>

            <p className="text-lg text-gray-600 leading-relaxed">
              Unlike traditional companies where executives make decisions
              behind closed doors, Tipstiq&apos;s DAO ensures that major platform
              decisions are transparent, democratic, and aligned with
              community interests.
            </p>

          </div>
        </FadeIn>
      </Section>
      {/* ================= HOW GOVERNANCE WORKS ================= */}
<Section id="governance" className="pt-24 pb-32">
  <FadeIn>
    <div className="max-w-6xl mx-auto px-6 text-center">

      {/* HEADING */}
      <h2 className="text-3xl md:text-4xl font-semibold text-[#1C1F24] mb-4">
        How Governance Works
      </h2>

      <p className="text-lg text-gray-600 max-w-3xl mx-auto mb-16">
        Our governance model balances democratic participation with protection
        against manipulation.
      </p>
      {/* CARDS */}
<div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 text-center">

  {/* CARD 1 */}
  <div className="rounded-2xl bg-white border border-gray-200 p-6">
    <div className="flex justify-center mb-4">
      <div className="w-11 h-11 rounded-xl bg-[#EDF3FB] flex items-center justify-center text-[#4A6FA5]">
        <CheckSquare size={20} strokeWidth={1.8} />
      </div>
    </div>
    <h3 className="font-semibold text-[#1C1F24] mb-2">
      Democratic Voting
    </h3>
    <p className="text-sm text-gray-600 leading-relaxed">
      One token, one vote. Every TIP$ token holder has an equal voice
      in platform governance.
    </p>
  </div>

  {/* CARD 2 */}
  <div className="rounded-2xl bg-white border border-gray-200 p-6">
    <div className="flex justify-center mb-4">
      <div className="w-11 h-11 rounded-xl bg-[#EDF3FB] flex items-center justify-center text-[#4A6FA5]">
        <FileText size={20} strokeWidth={1.8} />
      </div>
    </div>
    <h3 className="font-semibold text-[#1C1F24] mb-2">
      Open Proposals
    </h3>
    <p className="text-sm text-gray-600 leading-relaxed">
      Anyone can submit proposals for platform improvements,
      fee changes, or new features.
    </p>
  </div>

  {/* CARD 3 */}
  <div className="rounded-2xl bg-white border border-gray-200 p-6">
    <div className="flex justify-center mb-4">
      <div className="w-11 h-11 rounded-xl bg-[#EDF3FB] flex items-center justify-center text-[#4A6FA5]">
        <Wallet size={20} strokeWidth={1.8} />
      </div>
    </div>
    <h3 className="font-semibold text-[#1C1F24] mb-2">
      Treasury Governance
    </h3>
    <p className="text-sm text-gray-600 leading-relaxed">
      Community votes control how treasury funds are allocated
      and spent.
    </p>
  </div>

  {/* CARD 4 */}
  <div className="rounded-2xl bg-white border border-gray-200 p-6">
    <div className="flex justify-center mb-4">
      <div className="w-11 h-11 rounded-xl bg-[#EDF3FB] flex items-center justify-center text-[#4A6FA5]">
        <Shield size={20} strokeWidth={1.8} />
      </div>
    </div>
    <h3 className="font-semibold text-[#1C1F24] mb-2">
      Veto Protection
    </h3>
    <p className="text-sm text-gray-600 leading-relaxed">
      Critical decisions require supermajority approval to
      prevent hostile takeovers.
    </p>
  </div>

</div>

    </div>
  </FadeIn>
</Section>
{/* ================= VOTING PROCESS ================= */}
<Section id="voting-process" className="pt-24 pb-32">
  <FadeIn>
    <div className="max-w-6xl mx-auto px-6 text-center">

      {/* HEADING */}
      <h2 className="text-3xl md:text-4xl font-semibold text-[#1C1F24] mb-4">
        The Voting Process
      </h2>

      <p className="text-lg text-gray-600 max-w-3xl mx-auto mb-16">
        From idea to implementation—how proposals become reality.
      </p>

      {/* STEPS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 text-left">

        {/* STEP 1 */}
        <div className="rounded-2xl bg-white border border-gray-200 p-6">
          <div className="w-9 h-9 rounded-full bg-[#4A6FA5] text-white flex items-center justify-center font-medium mb-4">
            1
          </div>
          <h3 className="font-semibold text-[#1C1F24] mb-2">
            Proposal Submission
          </h3>
          <p className="text-sm text-gray-600 leading-relaxed mb-4">
            Any token holder with 1,000+ TIP$ can submit a governance proposal.
          </p>
          <div className="flex items-center gap-2 text-sm text-gray-500">
            <Clock size={14} />
            Immediate
          </div>
        </div>

        {/* STEP 2 */}
        <div className="rounded-2xl bg-white border border-gray-200 p-6">
          <div className="w-9 h-9 rounded-full bg-[#4A6FA5] text-white flex items-center justify-center font-medium mb-4">
            2
          </div>
          <h3 className="font-semibold text-[#1C1F24] mb-2">
            Community Discussion
          </h3>
          <p className="text-sm text-gray-600 leading-relaxed mb-4">
            7-day discussion period for community feedback and proposal refinement.
          </p>
          <div className="flex items-center gap-2 text-sm text-gray-500">
            <Clock size={14} />
            7 days
          </div>
        </div>

        {/* STEP 3 */}
        <div className="rounded-2xl bg-white border border-gray-200 p-6">
          <div className="w-9 h-9 rounded-full bg-[#4A6FA5] text-white flex items-center justify-center font-medium mb-4">
            3
          </div>
          <h3 className="font-semibold text-[#1C1F24] mb-2">
            Voting Period
          </h3>
          <p className="text-sm text-gray-600 leading-relaxed mb-4">
            Token holders cast their votes. Each TIP$ token equals one vote.
          </p>
          <div className="flex items-center gap-2 text-sm text-gray-500 mt-auto pt-5">
            <Clock size={14} />
            5 days
          </div>
        </div>

        {/* STEP 4 */}
        <div className="rounded-2xl bg-white border border-gray-200 p-6">
          <div className="w-9 h-9 rounded-full bg-[#4A6FA5] text-white flex items-center justify-center font-medium mb-4">
            4
          </div>
          <h3 className="font-semibold text-[#1C1F24] mb-2">
            Execution
          </h3>
          <p className="text-sm text-gray-600 leading-relaxed mb-4">
            If approved, the proposal is implemented by the development team.
          </p>
          <div className="flex items-center gap-2 text-sm text-gray-500">
            <CheckCircle size={14} />
            Varies
          </div>
        </div>

      </div>
    </div>
  </FadeIn>
</Section>
{/* ================= ACTIVE PROPOSALS ================= */}
<Section id="active-proposals" className="pt-24 pb-32">
  <FadeIn>
    <div className="max-w-6xl mx-auto px-6">

      {/* HEADER */}
      <div className="flex items-center justify-between mb-10">
        <div>
          <h2 className="text-3xl font-semibold text-[#1C1F24] mb-2">
            Active Proposals
          </h2>
          <p className="text-gray-600">
            Current governance proposals open for discussion or voting.
          </p>
        </div>

        <button
          className="
            hidden sm:flex items-center gap-2
            px-4 py-2 rounded-lg
            border border-gray-300
            text-sm text-gray-700
            hover:bg-gray-50
          "
        >
          View All Proposals
          <ArrowRight size={14} />
        </button>
      </div>

      {/* PROPOSALS LIST */}
      <div className="space-y-6">

        {/* PROPOSAL 1 */}
        <div className="rounded-2xl bg-white border border-gray-200 p-6">
          <div className="grid md:grid-cols-[1fr_260px] gap-8 items-center">

            {/* LEFT */}
            <div>
              <div className="text-sm text-[#4A6FA5] font-medium mb-2">
                TIP-042 · Voting Active
              </div>

              <h3 className="text-lg font-semibold text-[#1C1F24] mb-2">
                Reduce Platform Fee to 2.5%
              </h3>

              <p className="text-gray-600 text-sm">
                Proposal to lower the platform fee from 3% to 2.5% to make
                Tipstiq more competitive.
              </p>
            </div>

            {/* RIGHT */}
            <div className="space-y-4">
              <VoteBar label="Yes" value={68} color="bg-green-500" />
              <VoteBar label="No" value={32} color="bg-red-400" />

              <div className="text-sm text-gray-500">
                Ends in 3 days
              </div>
            </div>

          </div>
        </div>

        {/* PROPOSAL 2 */}
        <div className="rounded-2xl bg-white border border-gray-200 p-6">
          <div className="grid md:grid-cols-[1fr_260px] gap-8 items-center">

            <div>
              <div className="text-sm text-gray-400 font-medium mb-2">
                TIP-041 · Discussion
              </div>

              <h3 className="text-lg font-semibold text-[#1C1F24] mb-2">
                Add Multi-Currency Support
              </h3>

              <p className="text-gray-600 text-sm">
                Enable creators to receive tips in multiple fiat currencies
                with automatic conversion.
              </p>
            </div>

            <div className="text-sm text-gray-500">
              Voting begins after discussion period ends in 5 days.
            </div>

          </div>
        </div>

        {/* PROPOSAL 3 */}
        <div className="rounded-2xl bg-white border border-gray-200 p-6">
          <div className="grid md:grid-cols-[1fr_260px] gap-8 items-center">

            <div>
              <div className="text-sm text-green-600 font-medium mb-2">
                TIP-040 · Approved
              </div>

              <h3 className="text-lg font-semibold text-[#1C1F24] mb-2">
                Creator Verification Badge Redesign
              </h3>

              <p className="text-gray-600 text-sm">
                New verification badge design with tiered levels based on
                creator history.
              </p>
            </div>

            <div className="space-y-4">
              <VoteBar label="Yes" value={62} color="bg-green-500" />
              <VoteBar label="No" value={38} color="bg-red-400" />

              <div className="text-sm text-gray-500">
                Implemented
              </div>
            </div>

          </div>
        </div>

      </div>
    </div>
  </FadeIn>
</Section>
{/* ================= COMMUNITY TREASURY ================= */}
<Section  id="treasury" className="pt-24 pb-32">
  <FadeIn>
    <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-16 items-start">

      {/* LEFT SIDE */}
      <div>
        <h2 className="text-3xl font-semibold text-[#1C1F24] mb-4">
          Community Treasury
        </h2>

        <p className="text-lg text-gray-600 leading-relaxed mb-8 max-w-lg">
          The Tipstiq treasury is funded by platform fees and governed entirely
          by the community. Token holders vote on how funds are allocated
          across different initiatives.
        </p>

        {/* TREASURY CARD */}
        <div className="rounded-2xl bg-white border border-gray-200 p-6 max-w-md">
          <div className="flex items-center justify-between mb-4">
            <span className="text-sm text-gray-500">
              Total Treasury Value
            </span>
            <span className="text-sm text-green-600">
              +12.4% this quarter
            </span>
          </div>

          <div className="text-3xl font-semibold text-[#1C1F24] mb-6">
            $847,320
          </div>

          <Link
            href="#"
            className="
              inline-flex items-center gap-2
              px-5 py-3 rounded-xl
              bg-[#4A6FA5]
              text-white text-sm font-medium
              hover:brightness-95 transition
            "
          >
            View Treasury Dashboard →
          </Link>
        </div>
      </div>

      {/* RIGHT SIDE */}
      <div>
        <h3 className="text-lg font-medium text-[#1C1F24] mb-6">
          Current Allocation
        </h3>

        <div className="space-y-6">
          <AllocationBar label="Creator Rewards" value={40} color="bg-[#C9A24D]" />
          <AllocationBar label="Development" value={25} color="bg-[#4A6FA5]" />
          <AllocationBar label="Marketing" value={15} color="bg-[#6B8E23]" />
          <AllocationBar label="Operations" value={12} color="bg-[#9CA3AF]" />
          <AllocationBar label="Reserve" value={8} color="bg-[#CBD5E1]" />
        </div>
      </div>

    </div>
  </FadeIn>
</Section>
 {/* ================= JOIN THE GOVERNANCE ================= */}
<Section id="join-governance" className="pt-24 pb-32">
  <FadeIn>
    <div className="max-w-3xl mx-auto px-6 text-center">

      {/* HEADING */}
      <h2 className="text-3xl md:text-4xl font-semibold text-[#1C1F24] mb-4">
        Join the Governance
      </h2>

      {/* SUBTEXT */}
      <p className="text-lg text-gray-600 leading-relaxed mb-10">
        Ready to have your voice heard? Join Tipstiq and start participating
        in platform governance today.
      </p>

      {/* CTAs */}
      <div className="flex flex-col sm:flex-row gap-4 justify-center">

        {/* PRIMARY */}
        <a
          href="/join"
          className="
            inline-flex items-center justify-center gap-2
            px-8 py-3 rounded-xl
            bg-[#4A6FA5]
            text-white font-medium
            hover:brightness-95
            transition
          "
        >
          Get TIP$ Tokens →
        </a>

        {/* SECONDARY */}
        <a
          href="/dao"
          className="
            inline-flex items-center justify-center
            px-8 py-3 rounded-xl
            border border-gray-300
            text-gray-700 font-medium
            hover:bg-gray-50
            transition
          "
        >
          Read Governance Docs
        </a>

      </div>

    </div>
  </FadeIn>
</Section>

    </main>
  );
  function AllocationBar({
  label,
  value,
  color,
}: {
  label: string;
  value: number;
  color: string;
}) {
  return (
    <div>
      <div className="flex justify-between text-sm mb-1">
        <span className="text-gray-700">{label}</span>
        <span className="text-gray-500">{value}%</span>
      </div>

      <div className="h-2 rounded bg-gray-100">
        <div
          className={`h-2 rounded ${color}`}
          style={{ width: `${value}%` }}
        />
      </div>
    </div>
  );
}

  function VoteBar({
  label,
  value,
  color,
}: {
  label: string;
  value: number;
  color: string;
}) {
  return (
    <div>
      <div className="flex justify-between text-sm mb-1">
        <span>{label}</span>
        <span>{value}%</span>
      </div>
      <div className="h-2 rounded bg-gray-100">
        <div
          className={`h-2 rounded ${color}`}
          style={{ width: `${value}%` }}
        />
      </div>
    </div>
  );
}

}
