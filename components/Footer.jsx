import Link from "next/link";
import { FaPhoneAlt, FaWhatsapp, FaEnvelope } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-[#102f4b] text-white">
      <div className="mx-auto max-w-7xl px-6 py-14 sm:py-16">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr] md:gap-16">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#c49a46]">
              English Flight
            </p>
            <h2 className="mt-4 max-w-xl text-3xl font-bold tracking-tight sm:text-4xl">
              A clear path to confident English
            </h2>
            <p className="mt-4 max-w-xl leading-7 text-slate-300">
              Every lesson builds confidence, every conversation strengthens
              communication, and every learner moves closer to fluent English.
            </p>

            <nav aria-label="Footer navigation" className="mt-8">
              <h3 className="text-sm font-semibold uppercase tracking-[0.16em] text-slate-400">
                Explore
              </h3>
              <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-3">
                {[
                  { label: "Courses", href: "/courses" },
                  { label: "About", href: "/about" },
                  { label: "Membership", href: "/membership" },
                  { label: "Offers", href: "/offers" },
                ].map(({ label, href }) => (
                  <li key={href}>
                    <Link
                      href={href}
                      className="text-sm font-medium text-slate-200 transition-colors hover:text-[#e2bd6d] focus-visible:text-[#e2bd6d]"
                    >
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          <address className="not-italic">
            <h3 className="text-sm font-semibold uppercase tracking-[0.16em] text-slate-400">
              Get in touch
            </h3>
            <div className="mt-5 space-y-5">
              <a
                href="tel:+919702030454"
                className="flex items-center gap-4 text-slate-200 transition-colors hover:text-white"
              >
                <FaPhoneAlt aria-hidden="true" className="shrink-0 text-[#c49a46]" />
                <span>
                  <span className="block text-xs uppercase tracking-wider text-slate-400">
                    Call us
                  </span>
                  <span className="mt-1 block font-medium">+91 97020 30454</span>
                </span>
              </a>

              <a
                href="https://wa.me/917588484882?text=Hello,%20I%20would%20like%20to%20book%20a%20FREE%20Demo%20Class."
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 text-slate-200 transition-colors hover:text-white"
              >
                <FaWhatsapp aria-hidden="true" className="shrink-0 text-[#c49a46]" />
                <span>
                  <span className="block text-xs uppercase tracking-wider text-slate-400">
                    WhatsApp
                  </span>
                  <span className="mt-1 block font-medium">+91 75884 84882</span>
                </span>
              </a>

              <a
                href="mailto:nasir.sattar.nasir@gmail.com"
                className="flex items-center gap-4 text-slate-200 transition-colors hover:text-white"
              >
                <FaEnvelope aria-hidden="true" className="shrink-0 text-[#c49a46]" />
                <span>
                  <span className="block text-xs uppercase tracking-wider text-slate-400">
                    Email
                  </span>
                  <span className="mt-1 block break-all font-medium">
                    nasir.sattar.nasir@gmail.com
                  </span>
                </span>
              </a>
            </div>
          </address>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/15 pt-6 text-center text-sm text-slate-400 sm:flex-row sm:text-left">
          <p>© 2026 English Flight. All Rights Reserved.</p>
          <Link
            href="/privacy-policy"
            className="font-medium text-[#e2bd6d] transition-colors hover:text-white focus-visible:text-white"
          >
            Privacy Policy
          </Link>
        </div>
      </div>
    </footer>
  );
}
