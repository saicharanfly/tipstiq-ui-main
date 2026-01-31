"use client";

const ledgerData = [
  {
    id: "TXN-98231",
    date: "18 Jan 2026",
    amount: "₹12,000",
    method: "UPI",
    status: "Approved",
  },
  {
    id: "TXN-98217",
    date: "12 Jan 2026",
    amount: "₹8,500",
    method: "Bank Transfer",
    status: "Pending",
  },
  {
    id: "TXN-98188",
    date: "05 Jan 2026",
    amount: "₹15,200",
    method: "UPI",
    status: "Rejected",
  },
];

export default function CashoutLedger() {
  return (
    <section className="bg-white rounded-2xl p-5 shadow-[0_8px_24px_rgba(15,23,42,0.06)]">
      {/* HEADER */}
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-medium text-[#0F172A]">
          Cash-out History
        </h3>

        <div className="flex gap-3">
          <button className="text-xs text-blue-600 hover:underline">
            Export CSV
          </button>
          <button className="text-xs text-blue-600 hover:underline">
            Export PDF
          </button>
        </div>
      </div>

      {/* FILTERS */}
      <div className="flex gap-3 mb-4">
        <select className="border rounded-lg px-3 py-1.5 text-sm">
          <option>Status</option>
          <option>Approved</option>
          <option>Pending</option>
          <option>Rejected</option>
        </select>

        <select className="border rounded-lg px-3 py-1.5 text-sm">
          <option>Method</option>
          <option>UPI</option>
          <option>Bank Transfer</option>
        </select>
      </div>

      {/* TABLE */}
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-gray-400 text-xs border-b">
              <th className="text-left py-2">Date</th>
              <th className="text-left py-2">Reference</th>
              <th className="text-left py-2">Method</th>
              <th className="text-left py-2">Amount</th>
              <th className="text-left py-2">Status</th>
            </tr>
          </thead>

          <tbody className="divide-y">
            {ledgerData.map((item) => (
              <tr
                key={item.id}
                className="hover:bg-gray-50 cursor-pointer transition"
                onClick={() =>
                  alert(`Transaction details: ${item.id}`)
                }
              >
                <td className="py-3 text-gray-500">
                  {item.date}
                </td>
                <td className="py-3 font-medium text-[#0F172A]">
                  {item.id}
                </td>
                <td className="py-3 text-gray-500">
                  {item.method}
                </td>
                <td className="py-3 font-medium">
                  {item.amount}
                </td>
                <td className="py-3">
                  <StatusBadge status={item.status} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* LOAD MORE */}
      <button className="mt-4 text-sm text-blue-600 hover:underline">
        Load more
      </button>
    </section>
  );
}

/* ================= BADGE ================= */

function StatusBadge({ status }: { status: string }) {
  const styles: Record<string, string> = {
    Approved: "bg-green-100 text-green-600",
    Pending: "bg-yellow-100 text-yellow-700",
    Rejected: "bg-red-100 text-red-600",
  };

  return (
    <span
      className={`px-3 py-1 rounded-full text-xs font-medium ${styles[status]}`}
    >
      {status}
    </span>
  );
}
