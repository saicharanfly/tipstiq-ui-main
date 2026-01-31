"use client";

export default function StatusPage() {
  return (
    <main className="min-h-screen bg-[#F9FBFE] px-6 py-24">
      <div className="max-w-3xl mx-auto text-center">

        <h1 className="text-4xl font-semibold text-[#0B1220]">
          System Status
        </h1>

        <p className="mt-6 text-lg text-gray-600">
          Current operational status of Tipstiq services.
        </p>

        <div className="mt-16 space-y-6">

          <StatusItem
            name="Website & Dashboard"
            status="Operational"
            color="green"
          />

          <StatusItem
            name="Payments & Tipping"
            status="Operational"
            color="green"
          />

          <StatusItem
            name="Creator Applications"
            status="Operational"
            color="green"
          />

          <StatusItem
            name="Notifications"
            status="Operational"
            color="green"
          />

        </div>

        <p className="mt-12 text-sm text-gray-500">
          Last updated: {new Date().toLocaleString()}
        </p>
      </div>
    </main>
  );
}

function StatusItem({ name, status, color }: any) {
  return (
    <div className="bg-white rounded-2xl p-5 shadow-sm flex items-center justify-between">
      <span className="font-medium text-[#0B1220]">{name}</span>
      <span
        className={`text-sm font-semibold ${
          color === "green" ? "text-green-600" : "text-red-600"
        }`}
      >
        {status}
      </span>
    </div>
  );
}
