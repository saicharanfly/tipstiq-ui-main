"use client";

export default function PrivacyPolicyPage() {
  return (
    <main className="min-h-screen bg-[#F9FBFE] px-6 py-24">
      <div className="max-w-3xl mx-auto">

        <h1 className="text-4xl font-semibold text-[#0B1220] mb-6">
          Privacy Policy
        </h1>

        <p className="text-gray-600 mb-10">
          At Tipstiq, we respect your privacy and are committed to protecting
          your personal information.
        </p>

        <Section title="Information We Collect">
          We may collect personal information such as your name, email address,
          payment details, and usage data when you use our platform.
        </Section>

        <Section title="How We Use Your Information">
          Your information is used to operate, improve, and secure Tipstiq,
          process transactions, verify creators, and provide customer support.
        </Section>

        <Section title="Data Security">
          We implement industry-standard security measures to protect your data
          from unauthorized access, disclosure, or misuse.
        </Section>

        <Section title="Third-Party Services">
          Tipstiq may use trusted third-party services for payments, analytics,
          and infrastructure. These providers only access data necessary to
          perform their services.
        </Section>

        <Section title="Your Rights">
          You have the right to access, update, or delete your personal data.
          You may contact us at any time regarding your privacy concerns.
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
