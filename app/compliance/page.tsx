"use client";

export default function CompliancePage() {
  return (
    <main className="min-h-screen bg-[#F9FBFE] px-6 py-24">
      <div className="max-w-3xl mx-auto">

        <h1 className="text-4xl font-semibold text-[#0B1220] mb-6">
          Compliance
        </h1>

        <p className="text-gray-600 mb-10">
          Tipstiq is committed to operating in compliance with applicable laws,
          regulations, and industry standards.
        </p>

        <Section title="Regulatory Compliance">
          We adhere to relevant financial, digital payments, and data protection
          regulations in the regions where we operate.
        </Section>

        <Section title="Data Protection">
          Tipstiq aligns with global data protection standards, including GDPR
          principles where applicable.
        </Section>

        <Section title="Anti-Fraud & Abuse">
          We actively monitor platform activity to prevent fraud, abuse,
          impersonation, and illegal behavior.
        </Section>

        <Section title="Creator Verification">
          Creator verification processes help maintain trust, authenticity, and
          community safety across the platform.
        </Section>

        <Section title="Reporting Concerns">
          Users may report violations or compliance concerns through our support
          channels for timely review.
        </Section>

        <p className="mt-12 text-sm text-gray-500">
          Last updated: {new Date().getFullYear()}
        </p>
      </div>
    </main>
  );
}

function Section({ title, children }: any) {
  return (
    <div className="mb-8">
      <h2 className="text-xl font-semibold text-[#0B1220] mb-2">
        {title}
      </h2>
      <p className="text-gray-600 leading-relaxed">{children}</p>
    </div>
  );
}
