"use client";

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-white px-6 py-24">
      <div className="max-w-3xl mx-auto">

        <h1 className="text-4xl font-semibold text-[#0B1220] text-center">
          Contact Us
        </h1>

        <p className="mt-6 text-lg text-gray-600 text-center">
          Have a question or need help? We’re here for you.
        </p>

        <form className="mt-16 space-y-6">

          <input
            type="text"
            placeholder="Your Name"
            className="w-full border rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#4A6FA5]/40"
          />

          <input
            type="email"
            placeholder="Email Address"
            className="w-full border rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#4A6FA5]/40"
          />

          <select
            className="w-full border rounded-lg px-4 py-3 text-gray-600 focus:outline-none focus:ring-2 focus:ring-[#4A6FA5]/40"
          >
            <option>Reason for Contact</option>
            <option>Account Support</option>
            <option>Creator Application</option>
            <option>Payments & Billing</option>
            <option>Report an Issue</option>
            <option>Other</option>
          </select>

          <textarea
            placeholder="Your Message"
            rows={5}
            className="w-full border rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#4A6FA5]/40"
          />

          <button
            type="submit"
            className="
              w-full py-3 rounded-lg
              bg-gradient-to-r from-[#5B82BD] via-[#4A6FA5] to-[#355C9A]
              text-white font-semibold
              shadow-md
              hover:brightness-[0.97]
              transition-all
            "
          >
            Send Message
          </button>
        </form>

        <p className="mt-10 text-sm text-gray-500 text-center">
          You can also reach us at{" "}
          <span className="text-[#4A6FA5] font-medium">
            support@tipstiq.com
          </span>
        </p>
      </div>
    </main>
  );
}
