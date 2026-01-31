"use client";

export default function FAQPage() {
  return (
    <main className="min-h-screen bg-[#F9FBFE] px-6 py-24">
      <div className="max-w-3xl mx-auto">

        <h1 className="text-4xl font-semibold text-[#0B1220] text-center">
          Frequently Asked Questions
        </h1>

        <div className="mt-16 space-y-8">

          <FAQ
            q="Is Tipstiq free to use?"
            a="Yes. Fans can join and support creators without any subscription fees."
          />

          <FAQ
            q="How do creators earn money?"
            a="Creators earn directly from fan tips with transparent platform fees."
          />

          <FAQ
            q="Are creators verified?"
            a="Yes. Tipstiq verifies creators to ensure authenticity and trust."
          />

          <FAQ
            q="Can I switch roles later?"
            a="Absolutely. You can be both a fan and a creator on Tipstiq."
          />

        </div>
      </div>
    </main>
  );
}

function FAQ({ q, a }: any) {
  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm">
      <h3 className="font-semibold text-[#0B1220]">{q}</h3>
      <p className="mt-3 text-gray-600">{a}</p>
    </div>
  );
}
