"use client";
import WorldAudienceMap from "@/components/WorldAudienceMap";
import CreatorDashboardHeader from "@/components/CreatorDashboardHeader";
import ClickableCard from "@/components/ClickableCard";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  LineChart,
  Line,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ReferenceLine,
  AreaChart,
} from "recharts";

/* ================= DATA ================= */

const historyData = [
  { d: "Sat", v: 20 },
  { d: "Sun", v: 45 },
  { d: "Mon", v: 25 },
  { d: "Tue", v: 55 },
  { d: "Wed", v: 40 },
  { d: "Thu", v: 90 },
  { d: "Fri", v: 80 },
];

const ctrData = [
  { d: "Mon", v: 32 },
  { d: "Tue", v: 45 },
  { d: "Wed", v: 28 },
  { d: "Thu", v: 52 },
  { d: "Fri", v: 48 },
  { d: "Sat", v: 60 },
  { d: "Sun", v: 55 },
];

const growthData = [
  { m: "Jan", v: 20 },
  { m: "Feb", v: 26 },
  { m: "Mar", v: 24 },
  { m: "Apr", v: 32 },
  { m: "May", v: 30 },
  { m: "Jun", v: 38 },
  { m: "Jul", v: 35 },
];

/* ================= PAGE ================= */

export default function CreatorDashboard() {
  return (
    <>
      <CreatorDashboardHeader />

      <main className="bg-[#F1F5F9] px-6 py-6">
        <div className="max-w-[1400px] mx-auto space-y-6">

          {/* TOP STATS */}
          <section className="grid grid-cols-1 lg:grid-cols-[260px_1fr_1fr] gap-6">

            <div className="flex flex-col gap-6">
              <ClickableCard href="/creator/reports">
                <FollowersCard />
              </ClickableCard>

              <ClickableCard href="/creator/content">
                <LikesCard />
              </ClickableCard>
            </div>

            <ClickableCard href="/creator/earnings">
              <CTRCard />
            </ClickableCard>

            <ClickableCard href="/creator/reports">
              <AudienceGrowthCard />
            </ClickableCard>
          </section>

          {/* ================= MIDDLE GRID ================= */}
          <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">

            <ClickableCard href="/creator/reports" className="lg:col-span-2">
              <Card>
                <div className="flex items-center justify-between mb-4">
                  <h3 className="card-title">Audience Location</h3>
                  <button className="text-xs px-3 py-1.5 rounded-lg border border-gray-200 text-gray-600 hover:bg-gray-50">
                    Export Report ⬇
                  </button>
                </div>

                <div className="flex gap-6 h-[260px]">
                  <div className="flex-[2] flex items-center justify-center">
                    <WorldAudienceMap />
                  </div>

                  <div className="flex-[1]">
                    <p className="text-sm font-medium text-gray-600 mb-3">
                      Top Countries
                    </p>

                    <CountryRow name="Russia" percent={50} flag="rus" />
                    <CountryRow name="Canada" percent={20} flag="🇨🇦" />
                    <CountryRow name="Ukraine" percent={20} flag="🇺🇦" />
                    <CountryRow name="Spain" percent={10} flag="🇪🇸" />
                    <CountryRow name="United Kingdom" percent={10} flag="🇬🇧" />
                  </div>
                </div>
              </Card>
            </ClickableCard>

            <div className="flex flex-col gap-6">
              <ClickableCard href="/creator/reports">
                <SentimentCard />
              </ClickableCard>

              <ClickableCard href="/creator/reports">
                <TotalCustomersCard />
              </ClickableCard>
            </div>
          </section>

          {/* ================= BOTTOM GRID ================= */}
          <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">

            <div className="flex flex-col gap-6">
              <ClickableCard href="/creator/content">
                <TotalViewsCard />
              </ClickableCard>

              <ClickableCard href="/creator/content">
                <PartnershipsCard />
              </ClickableCard>
            </div>

            <ClickableCard href="/creator/reports">
              <AudienceHistoryCard />
            </ClickableCard>

            <ClickableCard href="/creator/earnings">
            <TotalEarningsCard/>

            </ClickableCard>
          </section>

          {/* ================= RECENT POSTS ================= */}
          <ClickableCard href="/creator/content">
            <RecentPostsPerformanceCard />
          </ClickableCard>

        </div>
      </main>
    </>
  );
}


/* ================= SHARED CARD ================= */

function Card({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <div
      className={`bg-white rounded-2xl p-5 border border-black/5
      shadow-[0_8px_24px_rgba(15,23,42,0.04)]
      transition-all duration-200
      hover:shadow-[0_12px_32px_rgba(15,23,42,0.08)]
      hover:-translate-y-[1px]
      ${className}`}
    >
      {children}
    </div>
  );
}

function AudienceHistoryCard() {
  return (
    <div className="bg-white rounded-2xl p-5 shadow-[0_8px_24px_rgba(15,23,42,0.06)]">
      
      {/* HEADER */}
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-medium text-[#0F172A]">
          Audience Views
        </h3>

        <div className="text-xs px-3 py-1 rounded-lg border border-gray-200 text-gray-600">
          Stream
        </div>
      </div>

      {/* CHART */}
      <div className="h-44">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart
            data={historyData}
            margin={{ top: 20, right: 20, left: 0, bottom: 0 }}
          >
            {/* X AXIS */}
            <XAxis
              dataKey="d"
              axisLine={false}
              tickLine={false}
              tick={{ fontSize: 11, fill: "#9CA3AF" }}
            />

            {/* Y AXIS */}
            <YAxis
              axisLine={false}
              tickLine={false}
              tick={{ fontSize: 11, fill: "#9CA3AF" }}
              tickFormatter={(v) => `${v}%`}
              domain={[0, 100]}
              ticks={[0, 20, 40, 60, 80, 100]}
            />

            {/* GRADIENT */}
            <defs>
              <linearGradient id="audienceFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#C9A24D" stopOpacity={0.35} />
                <stop offset="100%" stopColor="#C9A24D" stopOpacity={0.05} />
              </linearGradient>
            </defs>

            {/* TOOLTIP (VALUE PILL) */}
            <Tooltip
              cursor={false}
              content={({ active }) =>
                active ? (
                  <div className="bg-#C9A24D text-white text-xs px-3 py-1.5 rounded-md shadow">
                    $2400
                  </div>
                ) : null
              }
            />

            {/* AREA */}
            <Area
              type="monotone"
              dataKey="v"
              stroke="#C9A24D"
              strokeWidth={2.5}
              fill="url(#audienceFill)"
              dot={false}
              activeDot={{
                r: 5,
                fill: "#C9A24D",
                stroke: "#fff",
                strokeWidth: 2,
              }}
            />

            {/* VERTICAL DASHED LINE (TUE) */}
            <ReferenceLine
              x="Tue"
              stroke="#CBD5E1"
              strokeDasharray="4 4"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
/* ================= STATS ================= */
function TotalViewsCard() {
  return (
    <div className="bg-white rounded-2xl p-4 shadow-[0_8px_24px_rgba(15,23,42,0.06)]">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs font-medium text-gray-500">Total Views</p>
          <p className="text-lg font-semibold text-[#0F172A]">2,475</p>
        </div>

        <div className="w-9 h-9 rounded-lg bg-blue-500 flex items-center justify-center text-white text-sm">
          👁
        </div>
      </div>

      <div className="flex justify-between text-xs text-gray-400 mt-3">
        <span>0%</span>
        <span>62%</span>
      </div>

      <div className="h-1.5 bg-gray-100 rounded-full mt-1">
        <div className="h-1.5 bg-blue-500 rounded-full w-[62%]" />
      </div>
    </div>
  );
}
function RecentPostsPerformanceCard() {
  return (
    <div className="bg-white rounded-2xl p-5 shadow-[0_8px_24px_rgba(15,23,42,0.06)]">
      
      {/* HEADER */}
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-medium text-[#0F172A]">
          Recent Posts Performance
        </h3>

        <button className="text-xs px-3 py-1.5 rounded-lg border border-gray-200 text-gray-600 hover:bg-gray-50">
          Sort by ⌄
        </button>
      </div>

      {/* TABLE */}
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-gray-400 text-xs border-b">
              <th className="text-left py-2 font-medium">Post Name</th>
              <th className="text-left py-2 font-medium">Created</th>
              <th className="text-left py-2 font-medium">Quality</th>
              <th className="text-left py-2 font-medium">Potential Reach</th>
              <th className="text-left py-2 font-medium">Actual Reach</th>
              <th className="text-left py-2 font-medium">Action</th>
            </tr>
          </thead>

          <tbody className="divide-y">
            <PostRow
              name="Amazing t-shirt"
              date="16 Dec 2025"
              stars={5}
              potential="25,000 – 40,000"
              actual="35,890"
            />

            <PostRow
              name="Smart hoodie"
              date="15 Dec 2025"
              stars={4}
              potential="15,000 – 32,000"
              actual="28,330"
            />

            <PostRow
              name="iPhone Tricks"
              date="13 Dec 2025"
              stars={3}
              potential="9,000 – 16,000"
              actual="12,560"
            />
          </tbody>
        </table>
      </div>
    </div>
  );
}
function PostRow({ name, date, stars, potential, actual }: any) {
  return (
    <tr className="text-sm">
      
      {/* POST NAME */}
      <td className="py-3 flex items-center gap-2">
        <div className="w-7 h-7 rounded-md bg-gray-100 flex items-center justify-center">
          🛍️
        </div>
        <span className="font-medium text-[#0F172A]">{name}</span>
      </td>

      {/* DATE */}
      <td className="py-3 text-gray-500">{date}</td>

      {/* STARS */}
      <td className="py-3">
        <div className="flex gap-0.5">
          {[1, 2, 3, 4, 5].map((i) => (
            <span
              key={i}
              className={`text-sm ${
                i <= stars ? "text-yellow-400" : "text-gray-300"
              }`}
            >
              ★
            </span>
          ))}
        </div>
      </td>

      {/* POTENTIAL */}
      <td className="py-3 text-gray-500">{potential}</td>

      {/* ACTUAL */}
      <td className="py-3 font-medium text-[#0F172A]">{actual}</td>

      {/* ACTION */}
      <td className="py-3">
        <div className="flex gap-2">
          <button className="text-xs px-3 py-1 rounded-lg bg-green-100 text-green-600 font-medium">
            Edit
          </button>
          <button className="text-xs px-3 py-1 rounded-lg bg-red-100 text-red-600 font-medium">
            Delete
          </button>
        </div>
      </td>
    </tr>
  );
}

function PartnershipsCard() {
  return (
    <div className="bg-white rounded-2xl p-4 shadow-[0_8px_24px_rgba(15,23,42,0.06)]">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs font-medium text-gray-500">Partnerships</p>
          <p className="text-lg font-semibold text-[#0F172A]">18</p>
        </div>

        <div className="w-9 h-9 rounded-lg bg-yellow-400 flex items-center justify-center text-white text-sm">
          🤝
        </div>
      </div>

      <div className="flex justify-between text-xs text-gray-400 mt-3">
        <span>0%</span>
        <span>80%</span>
      </div>

      <div className="h-1.5 bg-gray-100 rounded-full mt-1">
        <div className="h-1.5 bg-yellow-400 rounded-full w-[80%]" />
      </div>
    </div>
  );
}

function LikesCard() {
  return (
    <div className="bg-white rounded-2xl px-5 py-4 shadow-[0_8px_24px_rgba(15,23,42,0.06)]">
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 rounded-lg bg-[#FFF1ED] flex items-center justify-center">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#FF6A3D" strokeWidth="2">
            <path d="M20.8 12.6c.1-.5.2-1 .2-1.6 0-1.1-.9-2-2-2h-5.4l.9-4.3.1-.5c0-.4-.2-.8-.4-1.1L13 2 6.6 8.4C6.2 8.8 6 9.3 6 9.8V19c0 1.1.9 2 2 2h7c.8 0 1.5-.5 1.8-1.2l3-7.2z"/>
          </svg>
        </div>
        <p className="text-sm font-medium text-gray-500">Likes</p>
      </div>

      <div className="flex items-center gap-2 mt-3">
        <p className="text-[26px] font-semibold text-[#0F172A]">66,816</p>
        <span className="text-xs bg-green-100 text-green-600 px-2 py-0.5 rounded-full font-medium">
          +32%
        </span>
      </div>
    </div>
  );
}


function CTRCard() {
  return (
    <div className="bg-white rounded-2xl p-5 shadow-[0_8px_24px_rgba(15,23,42,0.06)]">
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium text-gray-500">
          Click-through rate (CTR)
        </p>
        
      </div>

     <div className="flex items-center gap-2 mt-3">
        <p className="text-[26px] font-semibold text-[#0F172A]">2,816</p>
        <span className="text-xs bg-green-100 text-green-600 px-2 py-0.5 rounded-full font-medium">
          +25%
        </span>
      </div>

      <div className="mt-4 h-30">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={ctrData}>
            <XAxis dataKey="d" hide />
            <Tooltip cursor={false} />
            <Bar dataKey="v" fill="#FF9F43" radius={[6, 6, 6, 6]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <p className="text-xs text-gray-400 mt-1">Last 7 days</p>
    </div>
  );
}

function FollowersCard() {
  return (
    <div className="bg-white rounded-2xl p-5 shadow-[0_8px_24px_rgba(15,23,42,0.06)]">
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 rounded-lg bg-[#EEF3FF] flex items-center justify-center">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#3B6EDC" strokeWidth="2">
            <circle cx="12" cy="7" r="4" />
            <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
          </svg>
        </div>
        <p className="text-sm font-medium text-gray-500">Followers</p>
      </div>

      <div className="flex items-center gap-2 mt-3">
        <p className="text-[26px] font-semibold text-[#0F172A]">128,420</p>
        <span className="text-xs bg-green-100 text-green-600 px-2 py-0.5 rounded-full font-medium">
          +25%
        </span>
      </div>
    </div>
  );
}

function AudienceGrowthCard() {
  return (
    <div
      className="
        relative overflow-hidden
        rounded-2xl p-5
        bg-gradient-to-b from-[#FFF8E6] to-white
        shadow-[0_10px_30px_rgba(201,162,77,0.25)]
      "
    >
      {/* HEADER */}
      <div className="flex items-center justify-between relative z-10">
        <p className="text-sm font-medium text-[#9E7C2F]">
          Audience Growth
        </p>

        <div className="flex items-center gap-2 text-[11px]">
          <span className="text-gray-400">Today</span>
          <span className="text-gray-400">This Week</span>
          <span className="bg-[#E9FF4F] text-[#0F172A] px-2 py-0.5 rounded-full font-medium">
            This Year
          </span>
        </div>
      </div>

      {/* CHART */}
      <div className="mt-6 h-40 relative z-10">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart
            data={growthData}
            margin={{ top: 10, right: 10, left: 10, bottom: 0 }}
          >
            {/* X AXIS */}
            <XAxis
              dataKey="m"
              axisLine={false}
              tickLine={false}
              tick={{ fontSize: 11, fill: "#CBD5E1" }}
              padding={{ left: 20, right: 20 }}
            />

            {/* Y AXIS */}
            <YAxis
              axisLine={false}
              tickLine={false}
              tick={{ fontSize: 11, fill: "#CBD5E1" }}
              tickFormatter={(v) => `${v}k`}
              domain={[0, 80]}
              ticks={[20, 40, 60, 80]}
            />

            {/* DYNAMIC TOOLTIP */}
            <Tooltip
              cursor={false}
              content={({ active, payload }) => {
                if (active && payload && payload.length) {
                  return (
                    <div className="bg-[#0F172A] text-white text-xs px-2 py-1 rounded-md shadow">
                      {payload[0].value}k
                    </div>
                  );
                }
                return null;
              }}
            />

            {/* GOLD GRADIENT */}
            <defs>
              <linearGradient id="goldFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#C9A24D" stopOpacity={0.35} />
                <stop offset="100%" stopColor="#C9A24D" stopOpacity={0.05} />
              </linearGradient>
            </defs>

            {/* AREA */}
            <Area
              type="monotone"
              dataKey="v"
              fill="url(#goldFill)"
              stroke="none"
            />

            {/* GOLD LINE */}
            <Line
              type="monotone"
              dataKey="v"
              stroke="#C9A24D"
              strokeWidth={3}
              dot={false}
              activeDot={{
                r: 5,
                fill: "#C9A24D",
                stroke: "#FFF",
                strokeWidth: 2,
              }}
            />

            {/* FOCUS LINE (MAR) */}
            <ReferenceLine
              x="Mar"
              stroke="#E5D7A3"
              strokeDasharray="4 4"
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* SOFT GOLD GLOW */}
      <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-[#C9A24D]/20 rounded-full blur-3xl" />
    </div>
  );
}
function SentimentCard() {
  return (
    <div className="bg-white rounded-2xl p-5 shadow-[0_8px_24px_rgba(15,23,42,0.06)]">
      
      {/* HEADER */}
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-medium text-[#0F172A]">
          Sentiment Analysis
        </h3>
        <span className="text-gray-400 text-lg leading-none">⋮</span>
      </div>

      {/* GAUGE */}
      <div className="relative mt-5 flex justify-center">
        <svg width="220" height="120" viewBox="0 0 220 120">
          <defs>
            <linearGradient id="sentimentGradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#F87171" />
              <stop offset="50%" stopColor="#FACC15" />
              <stop offset="100%" stopColor="#22C55E" />
            </linearGradient>
          </defs>

          {/* background arc */}
          <path
            d="M20 110 A90 90 0 0 1 200 110"
            fill="none"
            stroke="#E5E7EB"
            strokeWidth="14"
            strokeLinecap="round"
          />

          {/* active arc */}
          <path
            d="M20 110 A90 90 0 0 1 200 110"
            fill="none"
            stroke="url(#sentimentGradient)"
            strokeWidth="14"
            strokeDasharray="282"
            strokeDashoffset="40"
            strokeLinecap="round"
          />
        </svg>

        {/* SCORE */}
        <div className="absolute bottom-6 text-center">
          <p className="text-[34px] font-semibold text-[#0F172A]">
            4.85
          </p>
          <span className="inline-block mt-1 text-xs px-3 py-1 rounded-full bg-green-100 text-green-600 font-medium">
            Positive
          </span>
        </div>
      </div>
    </div>
  );
}
import { useRouter } from "next/navigation";

function TotalEarningsCard() {
  const router = useRouter();

  return (
    <Card>
      <h3 className="text-sm font-medium text-[#0F172A] mb-14">
        Total Earnings
      </h3>

      <p className="text-[30px] font-semibold">
        ₹1,28,420
      </p>

      <p className="text-xs text-gray-500 mt-1">
        Available for withdrawal
      </p>

      <button
        onClick={() => router.push("/creator/earnings/cashout")}
        className="mt-8  w-full py-2.5 rounded-lg bg-[#5B7DBA] text-white text-sm font-medium"
      >
      Cash-out
      </button>
    </Card>
  );
}


function TotalCustomersCard() {
  return (
    <div className="bg-white rounded-2xl p-5 shadow-[0_8px_24px_rgba(15,23,42,0.06)]">
      
      {/* HEADER */}
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-medium text-[#0F172A]">
          Total Visitors
        </h3>
        <span className="text-gray-400 text-lg leading-none">⋮</span>
      </div>

      {/* VALUE */}
      <div className="flex items-center gap-2 mt-4">
        <p className="text-[28px] font-semibold text-[#0F172A]">
          2,420
        </p>
        <span className="text-xs px-2 py-0.5 rounded-full bg-green-100 text-green-600 font-medium">
          +25%
        </span>
      </div>

      {/* AVATARS */}
      <div className="mt-4 flex items-center justify-between">
        <div className="flex -space-x-2">
          {[
            "/creators/emma.jpg",
            "/creators/mkphd.jpg",
            "/creators/speed.jpg",
            "/images/jobs.jpg",
          ].map((src, i) => (
            <img
              key={i}
              src={src}
              className="w-8 h-8 rounded-full border-2 border-white object-cover"
              alt=""
            />
          ))}
        </div>

        <button className="text-xs text-blue-600 hover:underline">
          Show All →
        </button>
      </div>
    </div>
  );
}


function CountryRow({ name, percent, flag }: any) {
  return (
    <div className="mb-3">
      <div className="flex items-center justify-between text-sm mb-1">
        <div className="flex items-center gap-2">
          <span>{flag}</span>
          <span>{name}</span>
        </div>
        <span className="text-gray-500">{percent}%</span>
      </div>

      <div className="h-1.5 bg-gray-100 rounded-full">
        <div
          className="h-1.5 bg-[#5B7DBA] rounded-full"
          style={{ width: `${percent}%` }}
        />
      </div>
    </div>
  );
}

// ================= EXPORT DASHBOARD CARDS =================

export {
  FollowersCard,
  LikesCard,
  CTRCard,
  AudienceGrowthCard,
  AudienceHistoryCard,
  SentimentCard,
  TotalCustomersCard,
  TotalViewsCard,
  PartnershipsCard,
  RecentPostsPerformanceCard,
  TotalEarningsCard,
};
