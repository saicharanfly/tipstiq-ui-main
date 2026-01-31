"use client";

export default function PricingPage() {
  return (
    <main className="min-h-screen bg-white px-6 py-24">
      <div className="max-w-4xl mx-auto text-center">

        <h1 className="text-4xl md:text-5xl font-semibold text-[#0B1220]">
          Simple, Transparent Pricing
        </h1>

        <p className="mt-6 text-lg text-gray-600">
          No subscriptions. No hidden costs. Pay only when you support or earn.
        </p>

        <div className="mt-16 grid gap-8 md:grid-cols-2">

          <PriceCard
            title="For Fans"
            price="Free"
            points={[
              "Create an account for free",
              "Tip creators anytime",
              "No monthly fees",
            ]}
          />

          <PriceCard
            title="For Creators"
            price="Low Platform Fee"
            points={[
              "Earn from fan support",
              "Transparent fees",
              "Fast payouts",
            ]}
          />

        </div>
      </div>
    </main>
  );
}

function PriceCard({ title, price, points }: any) {
  return (
    <div className="border rounded-2xl p-8">
      <h3 className="text-xl font-semibold text-[#0B1220]">{title}</h3>
      <p className="mt-4 text-3xl font-bold text-[#4A6FA5]">{price}</p>
      <ul className="mt-6 space-y-2 text-gray-600">
        {points.map((p: string) => (
          <li key={p}>• {p}</li>
        ))}
      </ul>
    </div>
  );
}
