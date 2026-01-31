"use client";

import Section from "./Section";
import FadeIn from "./FadeIn";
import Link from "next/link";
import {
  Users,
  Heart,
  Wallet,
  Search,
  Sparkles,
  TrendingUp,
  ShieldCheck,
  Settings,
} from "lucide-react";
import { ReactNode } from "react";

/* ----------------------------------------
   ICON MAP
---------------------------------------- */
function Icon({ name }: { name: string }) {
  const icons: Record<string, ReactNode> = {
    users: <Users size={18} />,
    heart: <Heart size={16} />,
    wallet: <Wallet size={16} />,
    search: <Search size={16} />,
    sparkles: <Sparkles size={18} />,
    trend: <TrendingUp size={16} />,
    shield: <ShieldCheck size={16} />,
    settings: <Settings size={16} />,
  };

  return icons[name];
}

/* ----------------------------------------
   MAIN COMPONENT
---------------------------------------- */
export default function TwoLane() {
  return (
    <Section id="cards" className="bg-#F6F7F9 py-28">
      
      {/* ================= SECTION HEADER ================= */}
      <FadeIn>
        <div className="max-w-3xl mx-auto text-center mb-20 px-6">
          <h2 className="text-3xl md:text-4xl font-semibold text-[#1C1F24] mb-4">
            Built for Both Sides
          </h2>

          <p className="text-gray-600 leading-relaxed text-base md:text-lg">
            Whether you're a fan supporting creators or a creator building your
            community, Tipstiq is designed with your needs in mind.
          </p>
        </div>
      </FadeIn>

      {/* CONTENT */}
      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-8">

        {/* FOR FANS */}
        <FadeIn>
          <LaneCard
            tone="blue"
            icon="users"
            title="For Fans"
            description="Support the creators you love with transparent, ethical tipping."
            features={[
              {
                icon: "heart",
                title: "Support Directly",
                desc: "Tip your favorite creators instantly with zero hidden fees",
              },
              {
                icon: "wallet",
                title: "Simple Wallet",
                desc: "Easy balance tracking with clear history",
              },
              {
                icon: "search",
                title: "Discover Creators",
                desc: "Find and follow verified creators",
              },
            ]}
            cta={{
              label: "Start as Fan →",
              href: "/join/fan",
            }}
          />
        </FadeIn>

        {/* FOR CREATORS */}
        <FadeIn delay={60}>
          <LaneCard
            tone="gold"
            icon="sparkles"
            title="For Creators"
            description="Build your audience and grow sustainable income with full transparency."
            features={[
              {
                icon: "trend",
                title: "Grow Earnings",
                desc: "Transparent, long-term revenue mechanics",
              },
              {
                icon: "shield",
                title: "Verified Status",
                desc: "Stand out with trust badges and verification",
              },
              {
                icon: "settings",
                title: "Full Control",
                desc: "Manage earnings, cash-outs, and community",
              },
            ]}
            cta={{
              label: "Apply as Creator →",
              href: "/join/creator",
            }}
          />
        </FadeIn>

      </div>
    </Section>
  );
}

/* ----------------------------------------
   CARD COMPONENT
---------------------------------------- */
function LaneCard({
  tone,
  icon,
  title,
  description,
  features,
  cta,
}: any) {
  const isGold = tone === "gold";

  return (
    <div
      className={`
        relative overflow-hidden
        rounded-3xl
        p-8 flex flex-col min-h-[560px]
        border shadow-sm
        ${
          isGold
            ? "bg-[#FFFDF7] border-[#EFE6C8]"
            : "bg-[#F9FBFE] border-[#E3ECF7]"
        }
      `}
    >
      {/* SOFT HALO */}
      <div
        className={`
          absolute -top-28 -right-28
          w-[320px] h-[320px]
          rounded-full blur-3xl opacity-60
          ${isGold ? "bg-[#F4E8C6]" : "bg-[#E8F0FA]"}
        `}
      />

      {/* ICON */}
      <div
        className={`
          relative z-10
          w-12 h-12 rounded-2xl
          flex items-center justify-center mb-6
          ${
            isGold
              ? "bg-[#F6EDD3] text-[#C9A24D]"
              : "bg-[#EDF3FB] text-[#4A6FA5]"
          }
        `}
      >
        <Icon name={icon} />
      </div>

      {/* TITLE */}
      <h3 className="relative z-10 text-2xl font-semibold mb-2 text-[#1C1F24]">
        {title}
      </h3>

      {/* DESCRIPTION */}
      <p className="relative z-10 text-gray-600 mb-8 leading-relaxed">
        {description}
      </p>

      {/* FEATURES */}
      <div className="relative z-10 space-y-6 mb-10">
        {features.map((f: any) => (
          <div key={f.title} className="flex gap-4">
            <div
              className={`
                w-9 h-9 rounded-xl
                flex items-center justify-center
                ${
                  isGold
                    ? "bg-[#F6EDD3] text-[#C9A24D]"
                    : "bg-[#EDF3FB] text-[#4A6FA5]"
                }
              `}
            >
              <Icon name={f.icon} />
            </div>

            <div>
              <div className="font-medium text-[#1C1F24]">
                {f.title}
              </div>
              <div className="text-sm text-gray-500 leading-relaxed">
                {f.desc}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* CTA */}
      <Link
        href={cta.href}
        className={`
          relative z-10 mt-auto
          text-center px-6 py-3 rounded-2xl font-medium transition
          ${
            isGold
              ? "bg-[#C9A24D] text-white hover:brightness-[0.97]"
              : "border-2 border-[#4A6FA5] text-[#4A6FA5] hover:bg-[#4A6FA5]/5"
          }
        `}
      >
        {cta.label}
      </Link>
    </div>
  );
}
