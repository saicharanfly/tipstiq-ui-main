"use client";

import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-[#F9FBFE] border-t border-black/5">
      {/* MAIN FOOTER */}
      <div className="max-w-7xl mx-auto px-8 pt-20 pb-1">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-12">
          {/* ================= BRAND ================= */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-md bg-gradient-to-br from-[#FFF6DB] via-[#F4E8C6] to-[#EAD89B] flex items-center justify-center text-sm font-semibold">
                T
              </div>
              <span className="font-semibold text-[#1C1F24]">Tipstiq</span>
            </div>

            <p className="text-sm text-gray-600 leading-relaxed max-w-xs">
              The ethical tipping platform for creators and their audiences.
            </p>
          </div>

          {/* ================= PLATFORM ================= */}
          <FooterColumn
            title="Platform"
            links={[
              { label: "For Creators", href: "/for-creators" },
              { label: "For Fans", href: "/for-fans" },
              { label: "Pricing", href: "/pricing" },
              { label: "FAQ", href: "/faq" },
            ]}
          />

          {/* ================= COMPANY ================= */}
          <FooterColumn
            title="Company"
            links={[
              { label: "About", href: "/about" },
              { label: "Ethics", href: "/ethics" },
              { label: "DAO Governance", href: "/dao" },
              { label: "Partners", href: "/partners" },
            ]}
          />

          {/* ================= LEGAL ================= */}
          <FooterColumn
            title="Legal"
            links={[
              { label: "Privacy Policy", href: "/privacy-policy" },
              { label: "Terms of Service", href: "/terms-of-service" },
              { label: "Compliance", href: "/compliance" },
            ]}
          />

          {/* ================= SUPPORT ================= */}
          <FooterColumn
            title="Support"
            links={[
              { label: "Help Center", href: "/help" },
              { label: "Contact", href: "/contact" },
              { label: "Status", href: "/status" },
            ]}
          />
        </div>

        {/* ================= BOTTOM BAR ================= */}
        <div className="mt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-gray-500">
          <span>
            © {new Date().getFullYear()} Tipstiq. All rights reserved.
          </span>

          <div className="flex gap-4">
            <Link href="#" className="hover:text-gray-700">
              X
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

/* ----------------------------------------
   FOOTER COLUMN
---------------------------------------- */
function FooterColumn({
  title,
  links,
}: {
  title: string;
  links: { label: string; href: string }[];
}) {
  return (
    <div>
      <h4 className="font-medium text-[#1C1F24] mb-4">
        {title}
      </h4>

      <ul className="space-y-3">
        {links.map((link) => (
          <li key={link.label}>
            <Link
              href={link.href}
              className="text-sm text-gray-600 hover:text-[#1C1F24]"
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
