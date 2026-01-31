import Section from "@/components/Section";
import Image from "next/image";

const creators = [
  {
    slug: "mr-beast",
    name: "Mr. Beast",
    role: "Entertainment Creator",
    category: "Entertainment",
    image: "/creators/mrbeast.jpg",
    focus: "High-impact content and large-scale community engagement",
    audience: "Global fanbase",
  },
  {
    slug: "maya-chen",
    name: "Maya Chen",
    role: "Digital Artist",
    category: "Art & Design",
    image: "/creators/emma.jpg",
    focus: "Digital illustration and creative storytelling",
    audience: "Art lovers & collectors",
  },
  {
    slug: "jordan-blake",
    name: "Jordan Blake",
    role: "Podcaster",
    category: "Podcasting",
    image: "/creators/mkphd.jpg",
    focus: "Thoughtful conversations and long-form discussions",
    audience: "Curious listeners",
  },
  {
    slug: "ishowspeed",
    name: "IShowSpeed",
    role: "Live Streamer",
    category: "Streaming",
    image: "/creators/speed.jpg",
    focus: "Live entertainment and real-time audience interaction",
    audience: "Gaming & live-content fans",
  },
  {
    slug: "elon-musk",
    name: "Elon Musk",
    role: "Tech Entrepreneur",
    category: "Technology",
    image: "/images/rich.jpg",
    focus: "Innovation, future tech, and bold ideas",
    audience: "Tech enthusiasts",
  },
  {
    slug: "mukesh-ambani",
    name: "Mukesh Ambani",
    role: "Business Leader",
    category: "Business",
    image: "/images/mukesh.jpg",
    focus: "Leadership, strategy, and long-term vision",
    audience: "Entrepreneurs & professionals",
  },
  {
    slug: "bill-gates",
    name: "Bill Gates",
    role: "Philanthropist",
    category: "Philanthropy",
    image: "/images/gates.jpg",
    focus: "Global impact, education, and health initiatives",
    audience: "Changemakers",
  },
  {
    slug: "steve-jobs",
    name: "Steve Jobs",
    role: "Visionary Innovator",
    category: "Innovation",
    image: "/images/jobs.jpg",
    focus: "Design-led innovation and product thinking",
    audience: "Creators & builders",
  },
  
];

type Props = {
  params: Promise<{
    slug: string;
  }>;
};

export default async function CreatorProfilePage({ params }: Props) {
  const { slug } = await params;
  const creator = creators.find((c) => c.slug === slug);

  if (!creator) {
    return (
      <Section className="pt-32 text-center">
        <h1 className="text-3xl font-semibold">Creator not found</h1>
      </Section>
    );
  }

  return (
    <main className="bg-[#F9FBFE]">

      {/* ================= PROFILE HEADER ================= */}
      <Section className="pt-28 pb-20">
        <div className="max-w-4xl mx-auto px-6 text-center">

          <div className="flex justify-center mb-8">
            <div className="relative w-40 h-40 rounded-full overflow-hidden border">
              <Image
                src={creator.image}
                alt={creator.name}
                fill
                className="object-cover"
              />
            </div>
          </div>

          <h1 className="text-4xl font-semibold text-[#1C1F24] mb-2">
            {creator.name}
          </h1>

          <p className="text-gray-600 text-lg mb-6">
            {creator.role} · {creator.category}
          </p>

          <div className="flex justify-center gap-4">
            <button className="px-6 py-3 rounded-xl bg-[#4A6FA5] text-white font-medium">
              Tip Creator
            </button>
            <button className="px-6 py-3 rounded-xl border border-gray-300 text-gray-700">
              Follow
            </button>
          </div>

        </div>
      </Section>

      {/* ================= ENGAGING ABOUT ================= */}
      <Section className="pb-24">
        <div className="max-w-3xl mx-auto px-6 text-center text-gray-600 leading-relaxed space-y-6">

          <p className="text-lg">
            {creator.name} is a <span className="font-medium text-[#1C1F24]">{creator.category.toLowerCase()}</span> creator
            who focuses on {creator.focus.toLowerCase()}. Their work is built on
            consistency, transparency, and a strong connection with their audience.
          </p>

          <p>
            On Tipstiq, {creator.name} engages directly with supporters, allowing fans
            to contribute transparently and support long-term creative growth.
          </p>

        </div>
      </Section>

      {/* ================= CREATOR DETAILS ================= */}
      <Section className="pb-32">
        <div className="max-w-4xl mx-auto px-6 grid sm:grid-cols-3 gap-6 text-center">

          <div className="rounded-2xl bg-white border border-gray-200 p-6">
            <div className="text-sm text-gray-500 mb-1">Category</div>
            <div className="font-medium text-[#1C1F24]">
              {creator.category}
            </div>
          </div>

          <div className="rounded-2xl bg-white border border-gray-200 p-6">
            <div className="text-sm text-gray-500 mb-1">Creative Focus</div>
            <div className="font-medium text-[#1C1F24]">
              {creator.focus}
            </div>
          </div>

          <div className="rounded-2xl bg-white border border-gray-200 p-6">
            <div className="text-sm text-gray-500 mb-1">Audience</div>
            <div className="font-medium text-[#1C1F24]">
              {creator.audience}
            </div>
          </div>

        </div>
      </Section>

    </main>
  );
}
