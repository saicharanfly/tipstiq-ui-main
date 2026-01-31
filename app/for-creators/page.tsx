"use client";

export default function ForCreatorsPage() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-[#FFF6DB] via-[#F4E8C6] to-[#EAD89B] px-6 py-24">
      <div className="max-w-4xl mx-auto text-center">

        <h1 className="text-4xl md:text-5xl font-semibold text-[#0B1220]">
          Built for Creators
        </h1>

        <p className="mt-6 text-lg text-gray-700 leading-relaxed">
          Tipstiq helps creators build sustainable income while staying fully
          connected to their community.
        </p>

        <div className="mt-16 grid gap-10 md:grid-cols-2 text-left">

          <CreatorFeature
            title="Fair Earnings"
            desc="Keep more of what you earn with transparent, creator-friendly fees."
          />

          <CreatorFeature
            title="Verified Status"
            desc="Stand out with creator verification and trust badges."
          />

          <CreatorFeature
            title="Audience Insights"
            desc="Understand who supports you and grow deeper relationships."
          />

          <CreatorFeature
            title="Full Control"
            desc="Manage payouts, tips, and your creator presence from one dashboard."
          />

        </div>
      </div>
    </main>
  );
}

function CreatorFeature({ title, desc }: any) {
  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm">
      <h3 className="text-lg font-semibold text-[#0B1220]">{title}</h3>
      <p className="mt-3 text-gray-600">{desc}</p>
    </div>
  );
}
