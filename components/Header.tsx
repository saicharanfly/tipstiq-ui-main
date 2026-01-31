"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useRef } from "react";

/* ---------- MENUS ---------- */

const aboutMenu = [
  { label: "Who we are", hash: "who-we-are" },
  { label: "Our story", hash: "our-story" },
  { label: "Our Mission", hash: "our-mission" },
  { label: "Join Us", hash: "join-us" },
];

const daoMenu = [
  { label: "What is DAO?", hash: "dao-hero" },
  { label: "Governance Model", hash: "governance" },
  { label: "Voting Process", hash: "voting-process" },
  { label: "Active Proposals", hash: "active-proposals" },
  { label: "Community Treasury", hash: "treasury" },
  { label: "Join Governance", hash: "join-governance" },
];

const ethicsMenu = [
  { label: "Our Ethics", hash: "ethics-hero" },
  { label: "Our Principles", hash: "principles" },
  { label: "Commitments", hash: "commitments" },
  { label: "Red Lines", hash: "red-lines" },
  { label: "Accountability", hash: "accountability" },
];

/* ---------- DESKTOP MEGA MENU (UNCHANGED) ---------- */


function MegaMenu({
  label,
  basePath,
  items,
  active,
}: {
  label: string;
  basePath: string;
  items: { label: string; hash: string }[];
  active: boolean;
}) {
  const [open, setOpen] = useState(false);
  const timer = useRef<NodeJS.Timeout | null>(null);

  const openMenu = () => {
    if (timer.current) clearTimeout(timer.current);
    setOpen(true);
  };

  const closeMenu = () => {
    timer.current = setTimeout(() => setOpen(false), 150);
  };

  return (
    <div
      className="relative"
      onMouseEnter={openMenu}
      onMouseLeave={closeMenu}
    >
      <Link
        href={basePath}
        className={
          active
            ? "text-[#C9A24D] font-medium"
            : "text-gray-500 hover:text-[#C9A24D]"
        }
      >
        {label}
      </Link>

      {open && (
        <div
            className="
              absolute top-8 left-1/2 -translate-x-1/2
              w-64 bg-white
              rounded-xl
              shadow-[0_10px_30px_rgba(0,0,0,0.08)]
              py-4 z-50
            "
          >

          {items.map((item) => (
            <Link
              key={item.hash}
              href={`${basePath}#${item.hash}`}
              className="block px-6 py-2.5 text-sm text-gray-700 hover:bg-gray-50 hover:text-[#C9A24D]"
            >
              {item.label}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

/* ---------- HEADER ---------- */

export default function Header() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeMobile, setActiveMobile] = useState<
    "about" | "dao" | "ethics" | null
  >(null);

  const toggleMobile = (key: "about" | "dao" | "ethics") =>
    setActiveMobile(activeMobile === key ? null : key);

  return (
   <header className="fixed top-0 left-0 right-0 z-50 bg-white border-b border-gray-200">

      {/* TOP BAR */}
      <div className="flex items-center justify-between px-4 sm:px-8 py-3">
        {/* BRAND */}
        <Link href="/" className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-md bg-gradient-to-br from-[#FFF6DB] via-[#F4E8C6] to-[#EAD89B] flex items-center justify-center text-sm font-semibold">
            T
          </div>
          <span className="text-lg font-semibold text-[#1C1F24]">
            Tipstiq
          </span>
        </Link>

        {/* DESKTOP NAV (UNCHANGED) */}
        <nav className="hidden md:flex gap-7 text-sm items-center">
          <MegaMenu
            label="About"
            basePath="/about"
            items={aboutMenu}
            active={pathname.startsWith("/about")}
          />
          <MegaMenu
            label="DAO"
            basePath="/dao"
            items={daoMenu}
            active={pathname.startsWith("/dao")}
          />
          <MegaMenu
            label="Ethics"
            basePath="/ethics"
            items={ethicsMenu}
            active={pathname.startsWith("/ethics")}
          />
          <Link href="/search" className="text-gray-500 hover:text-[#C9A24D]">
            Search
          </Link>
          <Link href="/partners" className="text-gray-500 hover:text-[#C9A24D]">
            Partners
          </Link>
        </nav>

        {/* ACTIONS */}
        <div className="flex items-center gap-3">
          {/* MOBILE ONLY ACTIONS */}
          <div className="flex items-center gap-2 md:hidden">
            <Link
              href="/signin"
              className="text-xs px-3 py-1.5 rounded-full border"
            >
              Sign In
            </Link>
            <Link
              href="/join"
              className="text-xs px-3 py-1.5 rounded-full bg-[#4A6FA5] text-white"
            >
              Join
            </Link>
          </div>

          {/* HAMBURGER */}
          <button
            onClick={() => setMobileOpen(true)}
            className="md:hidden p-2 border rounded-md"
          >
            ☰
          </button>

          {/* DESKTOP ACTIONS (UNCHANGED) */}
          <Link
  href="/signin"
  className="
    hidden sm:inline-block
    px-5 py-2 rounded-full text-sm font-medium
    border border-[#C9A24D]
    text-[#C9A24D]
    hover:bg-[#C9A24D]/10
    transition
  "
>
  Sign In
</Link>

<Link
  href="/join"
  className="
    hidden sm:flex
    items-center gap-2.5
    px-5 py-2 rounded-full
    bg-[#4A6FA5] text-white
    text-sm font-medium
    hover:brightness-95 transition
  "
>
  Join Tipstiq
  <span className="w-6 h-6 flex items-center justify-center rounded-full bg-white/90 text-xs font-semibold text-[#1C1F24]">
    T
  </span>
</Link>

        </div>
      </div>

      {/* ---------- MOBILE MENU (NEW, ISOLATED) ---------- */}
      {mobileOpen && (
  <div className="fixed inset-0 z-50 md:hidden">
    {/* BACKDROP */}
    <div
      className="absolute inset-0 bg-black/40"
      onClick={() => setMobileOpen(false)}
    />

    {/* DRAWER (AUTO HEIGHT) */}
    <div
      className="
        absolute top-0 right-0
        w-80
        bg-white
        shadow-2xl
        rounded-b-xl
        max-h-[90vh]
        overflow-y-auto
      "
    >
      {/* HEADER */}
      <div className="flex justify-between items-center px-4 py-4 border-b">
        <span className="text-lg font-semibold">Menu</span>
        <button
          onClick={() => setMobileOpen(false)}
          className="text-2xl text-gray-500"
        >
          ×
        </button>
      </div>

      {/* CONTENT */}
      <div className="px-6 py-3">
        <MobileSection
          title="About"
          active={activeMobile === "about"}
          onClick={() => toggleMobile("about")}
          items={aboutMenu}
          basePath="/about"
          close={() => setMobileOpen(false)}
        />

        <MobileSection
          title="DAO"
          active={activeMobile === "dao"}
          onClick={() => toggleMobile("dao")}
          items={daoMenu}
          basePath="/dao"
          close={() => setMobileOpen(false)}
        />

        <MobileSection
          title="Ethics"
          active={activeMobile === "ethics"}
          onClick={() => toggleMobile("ethics")}
          items={ethicsMenu}
          basePath="/ethics"
          close={() => setMobileOpen(false)}
        />

        <Link
          href="/search"
          onClick={() => setMobileOpen(false)}
          className="block text-base font-medium py-1"
        >
          Search
        </Link>

        <Link
          href="/partners"
          onClick={() => setMobileOpen(false)}
          className="block text-base font-medium py-1"
        >
          Partners
        </Link>
      </div>
    </div>
  </div>
)}

    </header>
  );
}

/* ---------- MOBILE SECTION ---------- */
function MobileSection({
  title,
  active,
  onClick,
  items,
  basePath,
  close,
}: {
  title: string;
  active: boolean;
  onClick: () => void;
  items: { label: string; hash: string }[];
  basePath: string;
  close: () => void;
}) {
  return (
    <>
      <button
        onClick={onClick}
        className={`
          w-full text-left
          text-base font-medium
          py-1
          transition
          ${
            active
              ? `
                bg-gradient-to-br
                from-[#FFF6DB]
                via-[#F4E8C6]
                to-[#EAD89B]
                text-[#1C1F24]
                border-b border-[#EAD89B]
              `
              : "text-[#1C1F24]"
          }
        `}
      >
        {title}
      </button>

      {active &&
        items.map((item) => (
          <Link
            key={item.hash}
            href={`${basePath}#${item.hash}`}
            onClick={close}
            className="block text-sm text-gray-700 pl-3 py-0.5"
          >
            {item.label}
          </Link>
        ))}
    </>
  );
}
