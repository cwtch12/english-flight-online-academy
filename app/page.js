"use client";

import WhyChooseUs from "../components/WhyChooseUs";
import WhoCanJoin from "../components/WhoCanJoin";

export default function Home() {
  return (
    <>
      <WhyChooseUs />
      <WhoCanJoin />

      <section className="bg-[#090909] px-6 py-16 text-center">
        <div className="mx-auto max-w-3xl rounded-3xl border border-amber-400/30 bg-[#151515] p-8 shadow-[0_12px_30px_rgba(0,0,0,0.35)] sm:p-10">
          <div className="flex items-center justify-center gap-3 text-sm font-bold uppercase tracking-[0.18em] text-[#e2bd6d]">
            <span className="inline-block h-2.5 w-2.5 rounded-full bg-[#c49a46]" />
            <span>Live updates</span>
          </div>

          <div className="mt-5 flex min-h-[72px] items-center justify-center">
            <p className="text-xl font-semibold leading-8 text-white sm:text-2xl">
              Next event coming soon
            </p>
          </div>

          <a
            href="https://wa.me/917588484882?text=Hello,%20I%20am%20interested%20in%20participating%20in%20the%20next%20event."
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex rounded-full bg-[#c49a46] px-7 py-3 font-semibold text-black transition hover:bg-[#e2bd6d]"
          >
            Click here to participate in the next one
          </a>
        </div>
      </section>

      <section className="bg-[#111111] px-6 py-16">
        <div className="mx-auto max-w-3xl">
          <p className="text-center text-sm font-bold uppercase tracking-[0.18em] text-[#e2bd6d]">
            Quick answers
          </p>
          <h2 className="mt-3 text-center text-3xl font-bold text-white sm:text-4xl">
            Frequently asked questions
          </h2>

          <div className="mt-8 space-y-3">
            {[
              {
                question: "Can I join classes online?",
                answer:
                  "Yes. You can connect online for live classes from wherever you are.",
              },
              {
                question: "How can I ask about courses and schedules?",
                answer:
                  "Contact us by phone, email, or WhatsApp and we’ll help you find the right course details.",
              },
            ].map(({ question, answer }) => (
              <details
                key={question}
                className="group rounded-2xl border border-amber-400/30 bg-[#1a1a1a] p-5 shadow-sm transition hover:border-amber-300/70 hover:shadow-md"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-white marker:hidden">
                  {question}
                  <span
                    aria-hidden="true"
                    className="text-xl text-[#e2bd6d] transition-transform group-open:rotate-45"
                  >
                    +
                  </span>
                </summary>
                <p className="mt-4 leading-7 text-stone-300">{answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}