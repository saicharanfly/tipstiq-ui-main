"use client";

import Section from "./Section";
import FadeIn from "./FadeIn";
import {
  Users,
  Scale,
  Wallet,
  FileText,
} from "lucide-react";

export default function DaoGovernance() {
  return (
    <Section id="dao-gov"className="bg-#F6F7F9 py-28">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-start">

        {/* ================= LEFT CONTENT ================= */}
        <FadeIn>
          <div>
            {/* BADGE */}
            <div className="inline-flex px-4 py-2 rounded-full bg-[#EEF2F7] text-sm text-gray-600 mb-6">
              Governance
            </div>

            {/* TITLE */}
            <h2 className="text-3xl md:text-4xl font-semibold text-[#1C1F24] mb-6">
              Decentralized Governance <br /> Through DAO
            </h2>

            {/* DESCRIPTION */}
            <p className="text-gray-600 leading-relaxed max-w-xl mb-10">
              Tipstiq operates with a Decentralized Autonomous Organization (DAO)
              structure, giving our community real power in shaping the platform’s
              future. No hidden agendas—just transparent, collective decision-making.
            </p>

            {/* FEATURES */}
            <div className="grid sm:grid-cols-2 gap-6">
              <Feature
                icon={<Users size={18} />}
                title="Community Voting"
                desc="Token holders vote on platform decisions and treasury allocations."
              />
              <Feature
                icon={<Scale size={18} />}
                title="Equal Voice"
                desc="Every stakeholder has a say in the platform’s future direction."
              />
              <Feature
                icon={<Wallet size={18} />}
                title="Treasury Control"
                desc="Transparent, community-managed funds with full visibility."
              />
              <Feature
                icon={<FileText size={18} />}
                title="Open Proposals"
                desc="Anyone can submit proposals for platform improvements."
              />
            </div>
          </div>
        </FadeIn>

        {/* ================= RIGHT CARD ================= */}
        <FadeIn delay={80}>
          <div className="bg-white border border-[#E6ECF3] rounded-3xl p-8 shadow-sm">

            {/* CARD HEADER */}
            <div className="flex items-center justify-between mb-6">
              <span className="text-sm text-gray-500">Active Proposal</span>
              <span className="px-3 py-1 rounded-full bg-green-100 text-green-700 text-xs">
                Voting Open
              </span>
            </div>

            {/* PROPOSAL TITLE */}
            <h3 className="font-semibold text-[#1C1F24] mb-2">
              Reduce Platform Fee to 2.5%
            </h3>

            <p className="text-sm text-gray-600 mb-6">
              Proposal to lower platform fees to make Tipstiq more accessible
              for creators.
            </p>

            {/* VOTING BARS */}
            <VoteRow label="Yes" value={68} color="bg-green-500" />
            <VoteRow label="No" value={32} color="bg-red-400" />

            {/* FOOTER */}
            <div className="flex items-center justify-between mt-6 text-sm text-gray-500">
              <span>Ends in 3 days</span>
              <span>1,234 votes cast</span>
            </div>
          </div>
        </FadeIn>

      </div>
    </Section>
  );
}

/* ----------------------------------------
   FEATURE ITEM
---------------------------------------- */
function Feature({
  icon,
  title,
  desc,
}: {
  icon: React.ReactNode;
  title: string;
  desc: string;
}) {
  return (
    <div className="flex gap-4">
      <div className="w-9 h-9 rounded-xl bg-[#EDF3FB] text-[#4A6FA5] flex items-center justify-center">
        {icon}
      </div>
      <div>
        <div className="font-medium text-[#1C1F24] mb-1">
          {title}
        </div>
        <div className="text-sm text-gray-500 leading-relaxed">
          {desc}
        </div>
      </div>
    </div>
  );
}

/* ----------------------------------------
   VOTE ROW
---------------------------------------- */
function VoteRow({
  label,
  value,
  color,
}: {
  label: string;
  value: number;
  color: string;
}) {
  return (
    <div className="mb-4">
      <div className="flex justify-between text-sm text-gray-600 mb-1">
        <span>{label}</span>
        <span>{value}%</span>
      </div>
      <div className="w-full h-2 rounded-full bg-gray-100 overflow-hidden">
        <div
          className={`h-full ${color}`}
          style={{ width: `${value}%` }}
        />
      </div>
    </div>
  );
}
