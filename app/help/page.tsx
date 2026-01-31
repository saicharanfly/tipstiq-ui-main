"use client";

export default function HelpCenterPage() {
  return (
    <main className="min-h-screen bg-[#F9FBFE] px-6 py-24">
      <div className="max-w-4xl mx-auto">

        <h1 className="text-4xl font-semibold text-[#0B1220] text-center">
          Help Center
        </h1>

        <p className="mt-6 text-lg text-gray-600 text-center">
          Find answers, guides, and support for using Tipstiq.
        </p>

        <div className="mt-16 grid gap-8 md:grid-cols-2">

          <HelpCard
            title="Getting Started"
            desc="Learn how to create an account, join as a fan or creator, and get started quickly."
          />

          <HelpCard
            title="Account & Security"
            desc="Manage your account settings, passwords, and security preferences."
          />

          <HelpCard
            title="Payments & Tips"
            desc="Understand how tipping works, payment methods, and transaction history."
          />

          <HelpCard
            title="Creator Applications"
            desc="Learn about creator eligibility, verification, and approval process."
          />

          <HelpCard
            title="Troubleshooting"
            desc="Resolve common issues and get back on track fast."
          />

          <HelpCard
            title="Policies & Guidelines"
            desc="Review platform rules, community guidelines, and best practices."
          />

        </div>
      </div>
    </main>
  );
}

function HelpCard({ title, desc }: any) {
  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-md transition">
      <h3 className="text-lg font-semibold text-[#0B1220]">
        {title}
      </h3>
      <p className="mt-3 text-gray-600">{desc}</p>
    </div>
  );
}
