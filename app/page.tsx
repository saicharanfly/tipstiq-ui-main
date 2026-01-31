"use client";

import Hero from "@/components/Hero";
import TwoLane from "@/components/TwoLane";
import TrustLayer from "@/components/TrustLayer";
import DaoGovernance from "@/components/DAOGovernance";
import FeaturedCreators from "@/components/FeaturedCreators";
import CTA from "@/components/CTA";
import useSnapScroll from "@/hooks/useSnapScroll";

export default function Home() {
  useSnapScroll();

  return (
    <main className="bg-[#F6F7F9]">
      <Hero />
      <TwoLane />
      <TrustLayer />
      <FeaturedCreators />
      <DaoGovernance />
      <CTA />
    </main>
  );
}
