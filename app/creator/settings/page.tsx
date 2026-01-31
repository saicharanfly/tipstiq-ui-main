"use client";

import CreatorDashboardHeader from "@/components/CreatorDashboardHeader";

export default function CreatorSettingsPage() {
  return (
    <>
      <CreatorDashboardHeader />

      <main className="bg-[#F1F5F9] px-6 py-6 min-h-[calc(100vh-56px)]">
        <div className="max-w-[900px] mx-auto space-y-6">

          {/* PAGE TITLE */}
          <div>
            <h1 className="text-xl font-semibold text-[#0F172A]">
              Settings
            </h1>
            <p className="text-sm text-gray-500">
              Manage your account, privacy, and notifications
            </p>
          </div>

          {/* ================= ACCOUNT ================= */}
          <Section title="Account">
            <SettingRow
              title="Username"
              description="Displayed on your public profile"
              action={<input className="input" placeholder="mrbeast" />}
            />

            <SettingRow
              title="Email Address"
              description="Used for notifications and payouts"
              action={<input className="input" placeholder="creator@email.com" />}
            />

            <SettingRow
              title="Change Password"
              description="Update your account password"
              action={
                <button className="btn-secondary">
                  Update
                </button>
              }
            />
          </Section>

          {/* ================= NOTIFICATIONS ================= */}
          <Section title="Notifications">
            <ToggleRow title="Email Notifications" />
            <ToggleRow title="Payout Alerts" />
            <ToggleRow title="New Partnership Requests" />
          </Section>

          {/* ================= PRIVACY ================= */}
          <Section title="Privacy">
            <ToggleRow title="Show earnings publicly" />
            <ToggleRow title="Allow profile search" />
          </Section>

          {/* ================= PAYOUTS ================= */}
          <Section title="Payouts">
            <SettingRow
              title="Payment Method"
              description="Bank / UPI / Wallet"
              action={
                <button className="btn-secondary">
                  Manage
                </button>
              }
            />

            <SettingRow
              title="Tax Information"
              description="Required for payouts"
              action={
                <button className="btn-secondary">
                  Update
                </button>
              }
            />
          </Section>

          {/* ================= DANGER ================= */}
          <Section title="Danger Zone">
            <button className="w-full text-left px-4 py-3 rounded-lg bg-red-50 text-red-600 text-sm font-medium hover:bg-red-100">
              Delete Account
            </button>
          </Section>

        </div>
      </main>
    </>
  );
}
function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="bg-white rounded-2xl p-5 shadow-[0_8px_24px_rgba(15,23,42,0.06)] space-y-4">
      <h3 className="text-sm font-medium text-[#0F172A]">
        {title}
      </h3>
      {children}
    </div>
  );
}

function SettingRow({
  title,
  description,
  action,
}: {
  title: string;
  description: string;
  action: React.ReactNode;
}) {
  return (
    <div className="flex items-center justify-between gap-4">
      <div>
        <p className="text-sm font-medium text-[#0F172A]">
          {title}
        </p>
        <p className="text-xs text-gray-500">
          {description}
        </p>
      </div>
      {action}
    </div>
  );
}

function ToggleRow({ title }: { title: string }) {
  return (
    <div className="flex items-center justify-between">
      <p className="text-sm font-medium text-[#0F172A]">
        {title}
      </p>

      <label className="relative inline-flex items-center cursor-pointer">
        <input type="checkbox" className="sr-only peer" />
        <div className="w-10 h-5 bg-gray-200 rounded-full peer peer-checked:bg-[#3B6EDC] transition">
          <div className="absolute top-0.5 left-0.5 w-4 h-4 bg-white rounded-full transition peer-checked:translate-x-5" />
        </div>
      </label>
    </div>
  );
}
