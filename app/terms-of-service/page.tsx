"use client";

export default function TermsOfServicePage() {
  return (
    <main className="min-h-screen bg-white px-6 py-24">
      <div className="max-w-3xl mx-auto">

        <h1 className="text-4xl font-semibold text-[#0B1220] mb-6">
          Terms of Service
        </h1>

        <p className="text-gray-600 mb-10">
          By accessing or using Tipstiq, you agree to comply with the following
          terms and conditions.
        </p>

        <Section title="Eligibility">
          You must be at least 18 years old to create an account or use Tipstiq.
        </Section>

        <Section title="User Responsibilities">
          You agree to provide accurate information, comply with applicable
          laws, and use the platform in a respectful and lawful manner.
        </Section>

        <Section title="Creator Responsibilities">
          Creators are responsible for the content they publish and must adhere
          to Tipstiq’s creator guidelines and verification policies.
        </Section>

        <Section title="Payments & Fees">
          Tipstiq facilitates payments between fans and creators. Platform fees,
          if applicable, are transparently disclosed.
        </Section>

        <Section title="Termination">
          We reserve the right to suspend or terminate accounts that violate
          these terms or compromise platform integrity.
        </Section>

        <Section title="Limitation of Liability">
          Tipstiq is not liable for indirect, incidental, or consequential
          damages arising from platform use.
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
