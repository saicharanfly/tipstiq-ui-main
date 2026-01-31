import Section from "./Section";
import FadeIn from "./FadeIn";

const stats = [
  {
    value: "$2.4M+",
    label: "Tips Processed",
  },
  {
    value: "1,200+",
    label: "Active Creators",
  },
  {
    value: "0%",
    label: "Hidden Fees",
    highlight: true,
  },
];

export default function StatsStrip() {
  return (
    <Section>
      <FadeIn>
        <div
          className="
            max-w-4xl mx-auto
            px-6
            grid grid-cols-3
            text-center
            divide-x divide-gray-200
          "
        >
          {stats.map((stat) => (
            <div key={stat.label} className="px-4">
              <div
                className={`
                  text-3xl font-semibold
                  ${
                    stat.highlight
                      ? "text-[#C9A24D]"
                      : "text-[#1C1F24]"
                  }
                `}
              >
                {stat.value}
              </div>

              <div className="mt-2 text-sm text-gray-500">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </FadeIn>
    </Section>
  );
}
