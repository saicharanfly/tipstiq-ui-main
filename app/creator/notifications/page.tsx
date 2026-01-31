"use client";

import CreatorDashboardHeader from "@/components/CreatorDashboardHeader";

const notifications = [
  {
    id: 1,
    title: "Payout Approved",
    message: "Your cash-out request of ₹12,000 has been approved.",
    time: "2 minutes ago",
    type: "success",
    icon: "💸",
  },
  {
    id: 2,
    title: "New Partnership Request",
    message: "A brand has sent you a new partnership request.",
    time: "1 hour ago",
    type: "info",
    icon: "🤝",
  },
  {
    id: 3,
    title: "Post Performance Update",
    message: "Your post crossed 25,000 views.",
    time: "Yesterday",
    type: "stats",
    icon: "📈",
  },
  {
    id: 4,
    title: "Payout Pending",
    message: "Your payout request of ₹8,500 is under review.",
    time: "3 days ago",
    type: "warning",
    icon: "⏳",
  },
];

export default function NotificationsPage() {
  return (
    <>
      <CreatorDashboardHeader />

      <main className="bg-[#F1F5F9] px-6 py-6 min-h-[calc(100vh-56px)]">
        <div className="max-w-[900px] mx-auto space-y-6">

          {/* PAGE HEADER */}
          <div>
            <h1 className="text-xl font-semibold text-[#0F172A]">
              Notifications
            </h1>
            <p className="text-sm text-gray-500">
              Stay updated with your account activity
            </p>
          </div>

          {/* ACTION BAR */}
          <div className="flex justify-end">
            <button className="text-sm text-blue-600 hover:underline">
              Mark all as read
            </button>
          </div>

          {/* NOTIFICATIONS LIST */}
          <section className="space-y-3">
            {notifications.map((n) => (
              <NotificationCard key={n.id} data={n} />
            ))}
          </section>

        </div>
      </main>
    </>
  );
}

/* ================= COMPONENT ================= */

function NotificationCard({ data }: any) {
  const colorMap: Record<string, string> = {
    success: "border-green-200 bg-green-50",
    info: "border-blue-200 bg-blue-50",
    stats: "border-purple-200 bg-purple-50",
    warning: "border-yellow-200 bg-yellow-50",
  };

  return (
    <div
      className={`
        flex gap-4 items-start
        p-4 rounded-2xl border
        ${colorMap[data.type]}
        hover:brightness-95 transition
      `}
    >
      {/* ICON */}
      <div className="w-10 h-10 rounded-full bg-white shadow-sm flex items-center justify-center text-lg">
        {data.icon}
      </div>

      {/* CONTENT */}
      <div className="flex-1">
        <p className="text-sm font-medium text-[#0F172A]">
          {data.title}
        </p>
        <p className="text-sm text-gray-600 mt-0.5">
          {data.message}
        </p>
        <p className="text-xs text-gray-400 mt-1">
          {data.time}
        </p>
      </div>

      {/* STATUS DOT */}
      <span className="w-2.5 h-2.5 rounded-full bg-blue-600 mt-2" />
    </div>
  );
}
