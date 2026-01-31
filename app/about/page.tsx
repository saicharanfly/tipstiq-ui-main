import Section from "@/components/Section";
import FadeIn from "@/components/FadeIn";
import Image from "next/image";
import { Globe } from "lucide-react";
import Link from "next/link";

const team = [
  {
    name: "Elon Musk",
    role: "Founder & CEO",
    image: "/images/rich.jpg",
    about:
      "Built Tipstiq to restore fairness in the creator economy after seeing creators lose control of their income.",
  },
  {
    name: "Mukesh Ambani",
    role: "Head of Product",
    image: "/images/mukesh.jpg",
    about:
      "Designs transparent, creator-first experiences that prioritize clarity, trust, and long-term value.",
  },
  {
    name: "Bill Gates",
    role: "Chief Technology Officer",
    image: "/images/gates.jpg",
    about:
      "Leads platform architecture with a focus on security, scalability, and ethical financial systems.",
  },
  {
    name: "Steve Jobs",
    role: "Head of Compliance",
    image: "/images/jobs.jpg",
    about:
      "Ensures Tipstiq meets global compliance standards while staying creator-friendly.",
  },
];

export default function AboutPage() {
  return (
    <>
     {/* ================= TEAM (HOVER REVEALS INFO CARD BELOW) ================= */}
<Section id="who-we-are" className="pt-24">
  <FadeIn>
    <div className="max-w-6xl mx-auto px-6">

      {/* SECTION HEADER */}
      <div className="mb-10 text-center">

        {/* PILL LABEL */}
        <div className="inline-flex items-center gap-2 px-8 py-4 rounded-full border border-blue-200 bg-[#4A6FA5] text-white text-sm font-medium">
          Who We Are
        </div>

        {/* MAIN TITLE */}
        <h2 className="mt-6 text-3xl md:text-4xl font-semibold text-[#0B1220]">
          Meet the People Behind Tipstiq
        </h2>

        {/* DIVIDER */}
        <div className="mt-4 w-16 h-[3px] mx-auto rounded-full bg-[#C9A24D]" />

      </div>

      {/* TEAM GRID */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-10">

        {team.map((member) => (
          <div
            key={member.name}
            className="group flex flex-col items-center"
          >
            {/* IMAGE CARD */}
            <div className="relative h-56 w-full rounded-2xl overflow-hidden transition-transform duration-300 group-hover:-translate-y-1">
              <Image
                src={member.image}
                alt={member.name}
                fill
                className="object-cover grayscale transition duration-500 group-hover:grayscale-0"
              />
            </div>

            {/* INFO CARD */}
            <div
              className="
                w-full
                mt-3
                bg-white
                border border-gray-200
                rounded-xl
                px-4 py-3
                text-center
                shadow-sm
                transition-all duration-300
                overflow-hidden
                max-h-[64px]
                group-hover:max-h-[160px]
              "
            >
              <div className="font-medium text-[#1C1F24]">
                {member.name}
              </div>

              <div className="text-sm text-gray-500 mb-2">
                {member.role}
              </div>

              <p
                className="
                  text-sm text-gray-600 leading-relaxed
                  opacity-0
                  transition-opacity duration-200
                  group-hover:opacity-100
                "
              >
                {member.about}
              </p>
            </div>
          </div>
        ))}

      </div>
    </div>
  </FadeIn>
</Section>


      
{/* ================= OUR STORY ================= */}
<Section id="our-story">
  <div className="max-w-5xl mx-auto px-6 text-left">

    {/* CENTERED ICON */}
    <FadeIn>
      <div className="flex justify-center mb-16">
        <div
          className="
    hidden sm:flex
    items-center gap-2.5
    px-10 py-5 rounded-full
    bg-[#4A6FA5] text-white
    text-sm font-medium
    hover:brightness-95 transition
  "
        >
          <Globe size={22} strokeWidth={1.8} />
          <span>Our Story</span>
        </div>
      </div>
    </FadeIn>

    <FadeIn delay={60}>
      <h1 className="text-4xl md:text-5xl font-semibold text-[#1C1F24] leading-tight mb-6">
        Redefining the Creator Economy
      </h1>
    </FadeIn>

    <FadeIn delay={120}>
      <p className="text-xl md:text-2xl text-gray-600 leading-relaxed mb-10 max-w-4xl">
        Tipstiq was created after watching countless creators build loyal
        audiences—only to lose control over their income, data, and future.
        Platforms promised opportunity, but delivered opacity, hidden fees,
        and one-sided rules.
      </p>
    </FadeIn>

    <FadeIn delay={180}>
      <p className="text-xl md:text-2xl text-gray-600 leading-relaxed mb-10 max-w-4xl">
        We believed creators deserved something better. A platform where
        transparency isn’t optional. Where earnings are visible, ownership
        is real, and trust is built into the system—not added as an afterthought.
      </p>
    </FadeIn>

    <FadeIn delay={240}>
      <p className="text-xl md:text-2xl text-gray-600 leading-relaxed max-w-4xl">
        Tipstiq exists to give creators long-term stability, ethical
        monetization, and a genuine voice in how the platform evolves.
        When creators thrive, communities grow stronger—and the entire
        ecosystem benefits.
      </p>
    </FadeIn>

  </div>
</Section>



      {/* ================= OUR MISSION ================= */}
<Section id="our-mission">
  <div className="max-w-5xl mx-auto px-6 text-left">

    <FadeIn>
      <h2 className="text-4xl md:text-5xl font-semibold text-[#1C1F24] leading-tight mb-6">
        Our Mission
      </h2>
    </FadeIn>

    <FadeIn delay={60}>
      <p className="text-xl md:text-2xl text-gray-600 leading-relaxed mb-10 max-w-4xl">
        We&apos;re building the financial infrastructure that creators deserve—one
        that prioritizes their success over platform profits. Traditional creator
        platforms take excessive cuts, hide their fee structures, and leave creators
        without real ownership of their income streams.
      </p>
    </FadeIn>

    <FadeIn delay={120}>
      <p className="text-xl md:text-2xl text-gray-600 leading-relaxed max-w-4xl">
        Tipstiq changes this by combining transparent tipping mechanics, long-term
        wealth building tools, and genuine community governance. Our mission is to
        remove hidden systems, eliminate unfair fees, and empower creators with tools
        that support sustainable, long-term growth.
      </p>
    </FadeIn>

  </div>
</Section>


      {/* ================= CTA ================= */}
<Section id="join-us"className="pb-32">
  <FadeIn>
    <div className="max-w-4xl mx-auto px-6 text-center">

      <h2 className="text-4xl md:text-5xl font-semibold text-[#1C1F24] mb-6">
        Ready to Join Our Mission?
      </h2>

      <p className="text-xl md:text-2xl text-gray-600 mb-12 leading-relaxed">
        Whether you&apos;re a creator looking for a better platform or a fan
        wanting to support ethically—we&apos;d love to have you.
      </p>

      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <Link
          href="/join"
          className="
            px-10 py-4
            rounded-xl
            bg-[#4A6FA5]
            text-white
            text-lg font-medium
            hover:brightness-95
            transition
          "
        >
          Join Tipstiq →
        </Link>

        <Link
          href="/contact"
          className="
            px-10 py-4
            rounded-xl
            border border-[#4A6FA5]/40
            text-[#4A6FA5]
            text-lg font-medium
            hover:bg-[#4A6FA5]/5
            transition
          "
        >
          Contact Us
        </Link>
      </div>

    </div>
  </FadeIn>
</Section>

    </>
  );
}
