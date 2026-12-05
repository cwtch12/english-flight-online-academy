import {
  FaBookOpen,
  FaBriefcase,
  FaComments,
  FaMicrophone,
  FaUsers,
  FaAward,
  FaStar,
} from "react-icons/fa";

const pricingPlans = [
  {
    title: "Spoken English for Working Professionals",
    icon: <FaBriefcase className="text-4xl text-amber-400" />,
    price: "₹4,999",
    learnerLimit: "Up to 3 learners",
    duration: "2 months",
  },
  {
    title: "Spoken English for Children & Students",
    icon: <FaBookOpen className="text-4xl text-amber-400" />,
    price: "₹3,999",
    learnerLimit: "Up to 5 learners",
    duration: "2 months",
  },
];

export default function Courses() {
  const courses = [
    {
      title: "Premium Course",
      icon: <FaStar className="text-5xl text-amber-500" />,
      desc: "1-on-1 only, with personal attention, progress tracking and guidance. Fees vary by course.",
    },
    {
      title: "Spoken English for Working Professionals",
      icon: <FaBriefcase className="text-5xl text-amber-400" />,
      desc: "Improve workplace communication, fluency and confidence for professional settings.",
      featured: true,
    },
    {
      title: "Spoken English for Children & Students",
      icon: <FaBookOpen className="text-5xl text-amber-400" />,
      desc: "Build confidence in everyday conversations, vocabulary and clear speaking.",
    },
    {
      title: "Public Speaking & Presentation Skills",
      icon: <FaMicrophone className="text-5xl text-amber-400" />,
      desc: "Plan and deliver engaging presentations with confidence.",
    },
    {
      title: "US Accent Training",
      icon: <FaMicrophone className="text-5xl text-amber-400" />,
      desc: "Practice American pronunciation, intonation and rhythm for clearer speech.",
    },
    {
      title: "Business/Corporate English",
      icon: <FaComments className="text-5xl text-amber-400" />,
      desc: "Develop English for meetings, emails and professional communication.",
    },
    {
      title: "Soft Skills Training",
      icon: <FaUsers className="text-5xl text-amber-400" />,
      desc: "Strengthen interpersonal skills, confidence and workplace etiquette.",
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

      <section className="mx-auto max-w-7xl px-6 pb-12">
        <h2 className="text-center text-3xl font-bold text-amber-300 sm:text-4xl">
          Course Pricing
        </h2>

        <div className="mx-auto mt-10 grid max-w-5xl gap-8 md:grid-cols-2">
          {pricingPlans.map((plan) => (
            <article
              key={plan.title}
              className="rounded-2xl border border-amber-500/50 bg-gradient-to-br from-neutral-900 via-neutral-950 to-black p-8 text-center shadow-lg shadow-amber-950/20 transition-transform duration-200 hover:-translate-y-1"
            >
              <div className="flex justify-center">{plan.icon}</div>
              <h3 className="mt-4 text-xl font-bold text-amber-200">
                {plan.title}
              </h3>
              <p className="mt-5 text-4xl font-bold text-white">
                {plan.price}
                <span className="ml-2 text-base font-medium text-amber-100/80">
                  / month
                </span>
              </p>
              <div className="mt-6 grid grid-cols-2 gap-4 border-t border-amber-800/60 pt-5">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-amber-100/60">
                    Duration
                  </p>
                  <p className="mt-2 font-semibold text-amber-100">
                    {plan.duration}
                  </p>
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-amber-100/60">
                    Group size
                  </p>
                  <p className="mt-2 font-semibold text-amber-100">
                    {plan.learnerLimit}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Course Cards */}
      <section className="max-w-7xl mx-auto px-6 py-20">

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">

          {courses.map((course, index) => (
            <div
              key={index}
              className={`relative rounded-2xl border p-8 text-center shadow-md transition-transform duration-200 hover:-translate-y-1 ${
                course.featured
                  ? "border-amber-400 bg-gradient-to-b from-amber-950 to-black shadow-amber-500/20 ring-2 ring-amber-400/70"
                  : "border-amber-800/60 bg-neutral-950"
              }`}
            >
              {course.featured && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 inline-flex items-center gap-2 rounded-full bg-amber-400 px-3 py-1 text-xs font-bold uppercase tracking-wide text-black shadow-md">
                  <FaAward className="text-[10px]" /> Popular Choice
                </span>
              )}

              <div className="flex justify-center mb-5">
                {course.icon}
              </div>

              <h2 className="text-xl font-bold text-amber-300">
                {course.title}
              </h2>

              <p className="mt-4 leading-7 text-amber-100/90">
                {course.desc}
              </p>
            </div>
          ))}

        </div>

      </section>

    </main>
  );
}