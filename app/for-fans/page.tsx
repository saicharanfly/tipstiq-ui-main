"use client";

export default function ForFansPage() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-[#F9FBFE] via-[#E8F0FA] to-[#DDE9F7] px-6 py-24">
      <div className="max-w-4xl mx-auto text-center">

        <h1 className="text-4xl md:text-5xl font-semibold text-[#0B1220]">
          Built for Fans
        </h1>

        <p className="mt-6 text-lg text-gray-600 leading-relaxed">
          Support creators you love in a simple, transparent, and meaningful way.
        </p>

        <div className="mt-16 grid gap-10 md:grid-cols-2 text-left">

          <FanFeature
            title="Support with Confidence"
            desc="Know exactly where your support goes and who it reaches."
          />

          <FanFeature
            title="Discover Creators"
            desc="Find verified creators across categories you care about."
          />

          <FanFeature
            title="Simple Wallet"
            desc="Track your tips, balances, and activity effortlessly."
          />

          <FanFeature
            title="Ethical by Design"
            desc="No dark patterns, no hidden fees — just honest support."
          />

        </div>
      </div>
    </main>
  );
}

function FanFeature({ title, desc }: any) {
  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm">
      <h3 className="text-lg font-semibold text-[#0B1220]">{title}</h3>
      <p className="mt-3 text-gray-600">{desc}</p>
    </div>
  );
}
