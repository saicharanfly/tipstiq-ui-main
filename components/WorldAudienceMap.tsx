"use client";

import { useEffect, useRef } from "react";

/* ================= TARGET COUNTRIES (ISO-2) ================= */
const TARGET_COUNTRIES = ["US", "CA", "GB", "UA", "AU"];

export default function WorldAudienceMap() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let mounted = true;

    fetch("/maps/world.svg")
      .then((res) => res.text())
      .then((svgText) => {
        if (!mounted || !ref.current) return;

        ref.current.innerHTML = svgText;

        const svg = ref.current.querySelector("svg");
        if (!svg) return;

        /* ---------- SVG SETUP ---------- */
        svg.setAttribute("class", "w-full h-full");
        svg.setAttribute("preserveAspectRatio", "xMidYMid meet");

        if (!svg.getAttribute("viewBox")) {
          const w = svg.getAttribute("width") || "1000";
          const h = svg.getAttribute("height") || "500";
          svg.setAttribute("viewBox", `0 0 ${w} ${h}`);
        }

        /* ---------- SELECT ALL SHAPES ---------- */
        const shapes = svg.querySelectorAll(
          "path, polygon, polyline, g"
        );

        shapes.forEach((el) => {
          // reset base appearance
          el.setAttribute("fill", "#E5E7EB");
          el.setAttribute("stroke", "#FFFFFF");
          el.setAttribute("stroke-width", "0.5");

          /* ---------- READ IDENTIFIERS ---------- */
          const raw = [
            el.getAttribute("id"),
            el.getAttribute("name"),
            el.getAttribute("title"),
            el.getAttribute("aria-label"),
            el.getAttribute("class"),
          ]
            .filter(Boolean)
            .join(" ")
            .toUpperCase();

          /* ---------- MATCH ISO CODES ---------- */
          if (TARGET_COUNTRIES.some((code) => raw.includes(code))) {
            el.setAttribute("fill", "#3B6EDC");
          }
        });
      })
      .catch((err) => {
        console.error("❌ Failed to load world map:", err);
      });

    return () => {
      mounted = false;
    };
  }, []);

  return (
    <div
      ref={ref}
      className="w-full h-full [&_svg]:max-h-full [&_svg]:max-w-full"
    />
  );
}
