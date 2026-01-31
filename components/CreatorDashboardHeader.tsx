"use client";

import Image from "next/image";
import { Search, Bell, X } from "lucide-react";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";

const TABS = [
  { label: "Dashboard", path: "/dashboard/creator" },
  { label: "Content", path: "/creator/content" },
  { label: "Earnings", path: "/creator/earnings" },
  { label: "Reports", path: "/creator/reports" },
];

export default function CreatorDashboardHeader() {
  const pathname = usePathname();
  const router = useRouter();

  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);

  const inputRef = useRef<HTMLInputElement>(null);
  const notificationRef = useRef<HTMLDivElement>(null);
  const profileRef = useRef<HTMLDivElement>(null);

  /* ================= HELPERS ================= */

  function handleLogout() {
    setShowProfileMenu(false);
    router.push("/");
  }

  function handleSearchSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!query.trim()) return;

    router.push(`/creator/search?q=${encodeURIComponent(query)}`);
    setSearchOpen(false);
    setQuery("");
  }

  /* ================= EFFECTS ================= */

  // Autofocus search
  useEffect(() => {
    if (searchOpen) inputRef.current?.focus();
  }, [searchOpen]);

  // Close search on route change
  useEffect(() => {
    setSearchOpen(false);
    setQuery("");
  }, [pathname]);

  // Close dropdowns on outside click
  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (
        notificationRef.current &&
        !notificationRef.current.contains(e.target as Node)
      ) {
        setShowNotifications(false);
      }

      if (
        profileRef.current &&
        !profileRef.current.contains(e.target as Node)
      ) {
        setShowProfileMenu(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () =>
      document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <header className="relative h-14 bg-white border-b border-black/5 px-6 flex items-center">

      {/* ================= LEFT ================= */}
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 rounded-md bg-gradient-to-br from-[#FFF6DB] via-[#F4E8C6] to-[#EAD89B] flex items-center justify-center text-sm font-semibold text-[#0B1220]">
          T
        </div>
        <span className="font-semibold text-[15px] text-[#0B1220]">
          Tipstiq
        </span>
      </div>

      {/* ================= CENTER NAV ================= */}
      {!searchOpen && (
        <nav className="absolute left-1/2 -translate-x-1/2 flex items-center bg-[#F1F3F6] rounded-full p-1">
          {TABS.map((tab) => {
            const isActive =
              pathname === tab.path ||
              pathname.startsWith(tab.path + "/");

            return (
              <button
                key={tab.label}
                onClick={() => router.push(tab.path)}
                className={`
                  px-4 py-1.5 rounded-full text-sm font-medium transition
                  ${
                    isActive
                      ? "bg-[#3B6EDC] text-white shadow"
                      : "text-gray-600 hover:text-[#3B6EDC]"
                  }
                `}
              >
                {tab.label}
              </button>
            );
          })}
        </nav>
      )}

      {/* ================= SEARCH BAR ================= */}
      {searchOpen && (
        <form
          onSubmit={handleSearchSubmit}
          className="absolute left-1/2 -translate-x-1/2 w-[420px]"
        >
          <div className="flex items-center bg-[#F1F3F6] rounded-full px-4 py-1.5">
            <Search size={16} className="text-gray-400 mr-2" />
            <input
              ref={inputRef}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search posts, earnings, reports…"
              className="flex-1 bg-transparent text-sm outline-none"
              onKeyDown={(e) => {
                if (e.key === "Escape") setSearchOpen(false);
              }}
            />
            <button
              type="button"
              onClick={() => setSearchOpen(false)}
              className="ml-2"
            >
              <X size={16} className="text-gray-400" />
            </button>
          </div>
        </form>
      )}

      {/* ================= RIGHT ================= */}
      <div className="ml-auto flex items-center gap-3">

        {/* SEARCH ICON */}
        {!searchOpen && (
          <button
            onClick={() => setSearchOpen(true)}
            className="w-8 h-8 flex items-center justify-center rounded-full bg-[#F1F3F6] hover:bg-gray-200"
          >
            <Search size={16} />
          </button>
        )}

        {/* NOTIFICATIONS */}
        <div className="relative" ref={notificationRef}>
          <button
            onClick={() => setShowNotifications((v) => !v)}
            className="relative w-8 h-8 flex items-center justify-center rounded-full bg-[#F1F3F6] hover:bg-gray-200"
          >
            <Bell size={16} />
            <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full" />
          </button>

          {showNotifications && (
  <div className="
    absolute right-0 mt-2 w-80
    bg-white rounded-2xl
    shadow-[0_20px_40px_rgba(15,23,42,0.15)]
    border border-blue-100
    z-50 overflow-hidden
  ">

    {/* HEADER */}
    <div className="flex items-center justify-between px-4 py-3 bg-blue-50">
      <p className="text-sm font-medium text-[#0F172A]">
        Notifications
      </p>
      <button className="text-xs text-blue-600 hover:underline">
        Mark all as read
      </button>
    </div>

    {/* LIST */}
    <ul className="max-h-72 overflow-y-auto">
      {[
        {
          text: "Your payout request was approved",
          time: "2 min ago",
          icon: "💸",
          bg: "bg-green-50",
          border: "border-green-200",
          dot: "bg-green-500",
        },
        {
          text: "New brand partnership request",
          time: "1 hour ago",
          icon: "🤝",
          bg: "bg-blue-50",
          border: "border-blue-200",
          dot: "bg-blue-500",
        },
        {
          text: "Your post reached 25k views",
          time: "Yesterday",
          icon: "📈",
          bg: "bg-purple-50",
          border: "border-purple-200",
          dot: "bg-purple-500",
        },
      ].map((item, i) => (
        <li
          key={i}
          className={`
            mx-3 my-2 p-3
            rounded-xl border
            ${item.bg} ${item.border}
            flex gap-3 items-start
            cursor-pointer
            hover:brightness-95
            transition
          `}
        >
          {/* ICON */}
          <div className="w-9 h-9 rounded-full bg-white flex items-center justify-center text-sm shadow-sm">
            {item.icon}
          </div>

          {/* CONTENT */}
          <div className="flex-1">
            <p className="text-sm font-medium text-[#0F172A]">
              {item.text}
            </p>
            <p className="text-xs text-gray-500 mt-0.5">
              {item.time}
            </p>
          </div>

          {/* STATUS DOT */}
          <span
            className={`w-2.5 h-2.5 rounded-full mt-2 ${item.dot}`}
          />
        </li>
      ))}
    </ul>

    {/* FOOTER */}
    <div className="px-4 py-2 bg-blue-50 text-center">
      <button
        onClick={() => {
          setShowNotifications(false);
          router.push("/creator/notifications");
        }}
        className="text-xs font-medium text-blue-600 hover:underline"
      >
        View all notifications →
      </button>
    </div>
  </div>
)}

        </div>

        {/* PROFILE DROPDOWN */}
        <div className="relative" ref={profileRef}>
          <button
  onClick={() => setShowProfileMenu((v) => !v)}
  className="
    w-8 h-8 rounded-full overflow-hidden
    flex items-center justify-center
    bg-[#F1F3F6]
  "
>
  <Image
    src="/creators/mrbeast.jpg"
    alt="Creator profile"
    width={32}
    height={32}
    className="object-cover"
  />
</button>


          {showProfileMenu && (
            <div className="absolute right-0 mt-2 w-44 bg-white rounded-xl shadow-lg border border-black/5 z-50">
              <ul className="py-1 text-sm">
                <li
                  onClick={() => {
                    setShowProfileMenu(false);
                    router.push("/creator/profile");
                  }}
                  className="px-4 py-2 hover:bg-gray-50 cursor-pointer"
                >
                  Profile
                </li>

                <li
                  onClick={() => {
                    setShowProfileMenu(false);
                    router.push("/creator/settings");
                  }}
                  className="px-4 py-2 hover:bg-gray-50 cursor-pointer"
                >
                  Settings
                </li>

                <li
                  onClick={handleLogout}
                  className="px-4 py-2 hover:bg-red-50 text-red-600 cursor-pointer"
                >
                  Logout
                </li>
              </ul>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
