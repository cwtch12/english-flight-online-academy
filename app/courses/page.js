import {
  FaBookOpen,
  FaBriefcase,
  FaComments,
  FaMicrophone,
  FaUsers,
  FaAward,
  FaStar,
} from "react-icons/fa";

export default function Courses() {
  const courses = [
    {
      title: "Mega Group Classes",
      icon: <FaUsers className="text-3xl text-amber-300" />,
      price: "₹999",
      duration: "2 months",
      detailLabel: "Group size",
      detailValue: "Up to 15 learners",
    },
    {
      title: "Spoken English for Working Professionals",
      icon: <FaBriefcase className="text-3xl text-amber-400" />,
      desc: "Improve workplace communication, fluency and confidence for professional settings.",
      featured: true,
      price: "₹4,999",
      duration: "2 months",
      detailLabel: "Group size",
      detailValue: "Up to 3 learners",
    },
    {
      title: "Spoken English for Children & Students",
      icon: <FaBookOpen className="text-3xl text-amber-400" />,
      desc: "Build confidence in everyday conversations, vocabulary and clear speaking.",
      price: "₹3,999",
      duration: "2 months",
      detailLabel: "Group size",
      detailValue: "Up to 5 learners",
    },
    {
      title: "US Accent Training",
      icon: <FaMicrophone className="text-3xl text-amber-400" />,
      desc: "Practice American pronunciation, intonation and rhythm for clearer speech.",
    },
    {
      title: "Advanced English",
      icon: <FaBookOpen className="text-3xl text-amber-400" />,
      desc: "Develop advanced speaking, pronunciation and confidence.",
    },
    {
      title: "Public Speaking",
      icon: <FaMicrophone className="text-3xl text-amber-400" />,
      desc: "Plan and deliver engaging presentations with confidence.",
    },
    {
      title: "Business/Corporate English",
      icon: <FaComments className="text-3xl text-amber-400" />,
      desc: "Develop English for meetings, emails and professional communication.",
    },
    {
      title: "Premium Course",
      icon: <FaStar className="text-3xl text-amber-300" />,
      premium: true,
      tiers: [
        { name: "Basic", price: "₹8,000" },
        { name: "Advanced", price: "₹13,000" },
      ],
      duration: "2 months",
      detailLabel: "Training",
      detailValue: "Private Training",
    },
  ];

  return (
    <main className="bg-black text-amber-100">

      {/* Hero Section */}
      <section className="bg-black py-20 text-center">

        <h1 className="text-5xl font-bold text-amber-300">
          Our Courses
        </h1>

        <div className="w-24 h-1 bg-amber-400 mx-auto mt-5 rounded-full"></div>

        <p className="mt-6 text-lg text-amber-100 max-w-3xl mx-auto px-6">
          Explore spoken English, communication skills, and professional
          development classes. Live online participation is available.
        </p>

      </section>

      <section className="mx-auto max-w-7xl px-6 py-12">
        <h2 className="text-center text-3xl font-bold text-amber-300 sm:text-4xl">
          Course Options &amp; Pricing
        </h2>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {courses.map((course) => (
            <article
              key={course.title}
              className={`rounded-2xl border p-5 text-center shadow-md transition-transform duration-200 hover:-translate-y-1 ${
                course.premium
                  ? "border-amber-300 bg-gradient-to-b from-amber-950 to-neutral-950 shadow-amber-500/20 ring-1 ring-amber-400/60"
                  : course.featured
                    ? "border-amber-400 bg-neutral-950 shadow-amber-500/10"
                    : "border-amber-800/60 bg-neutral-950"
              }`}
            >
              {course.featured && (
                <span className="mb-3 inline-flex items-center gap-2 rounded-full bg-amber-400 px-3 py-1 text-xs font-bold uppercase tracking-wide text-black">
                  <FaAward aria-hidden="true" className="text-[10px]" />
                  Popular Choice
                </span>
              )}
              {course.premium && (
                <span className="mb-3 inline-flex rounded-full border border-amber-300/50 bg-amber-300/10 px-3 py-1 text-xs font-bold uppercase tracking-wide text-amber-200">
                  Premium Private Training
                </span>
              )}
              <div className="flex justify-center">{course.icon}</div>
              <h3 className="mt-3 text-lg font-bold text-amber-200">
                {course.title}
              </h3>
              {course.desc && (
                <p className="mt-3 text-sm leading-6 text-amber-100/80">
                  {course.desc}
                </p>
              )}
              {course.price && (
                <p className="mt-4 text-2xl font-bold text-white">
                  {course.price}
                  <span className="ml-1 text-sm font-medium text-amber-100/80">
                    / month
                  </span>
                </p>
              )}
              {course.tiers && (
                <div className="mt-4 grid grid-cols-2 gap-2">
                  {course.tiers.map((tier) => (
                    <div
                      key={tier.name}
                      className="rounded-xl border border-amber-300/30 bg-black/40 px-2 py-3"
                    >
                      <p className="text-xs font-bold uppercase tracking-wider text-amber-200">
                        {tier.name}
                      </p>
                      <p className="mt-1 text-lg font-bold text-white">
                        {tier.price}
                      </p>
                      <p className="text-xs text-amber-100/70">per month</p>
                    </div>
                  ))}
                </div>
              )}
              {(course.duration || course.detailValue) && (
                <div className="mt-4 border-t border-amber-800/60 pt-3 text-sm">
                  {course.duration && (
                    <p className="text-amber-100">
                      <span className="text-amber-100/60">Duration:</span>{" "}
                      {course.duration}
                    </p>
                  )}
                  {course.detailValue && (
                    <p className="mt-1 text-amber-100">
                      <span className="text-amber-100/60">
                        {course.detailLabel}:
                      </span>{" "}
                      {course.detailValue}
                    </p>
                  )}
                </div>
              )}
            </article>
          ))}
        </div>
      </section>

    </main>
  );
}