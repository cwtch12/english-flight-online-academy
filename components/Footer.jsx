import Link from "next/link";
import { FaPhoneAlt, FaWhatsapp, FaEnvelope } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-[#090909] text-white">
      <div className="mx-auto max-w-7xl px-6 py-10 sm:py-12">
        <div className="grid gap-10 md:grid-cols-2 md:gap-16">
          <nav aria-label="Footer navigation">
            <h3 className="border-b border-amber-400/20 pb-3 text-sm font-semibold uppercase tracking-[0.16em] text-[#e2bd6d]">
              Quick Links
            </h3>
            <ul className="mt-5 grid grid-cols-2 gap-x-6 gap-y-4">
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

          <address className="not-italic">
            <h3 className="border-b border-amber-400/20 pb-3 text-sm font-semibold uppercase tracking-[0.16em] text-[#e2bd6d]">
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
                href="mailto:speakandshine@englishflight.online"
                className="flex items-center gap-4 text-slate-200 transition-colors hover:text-white"
              >
                <FaEnvelope aria-hidden="true" className="shrink-0 text-[#c49a46]" />
                <span>
                  <span className="block text-xs uppercase tracking-wider text-slate-400">
                    Email
                  </span>
                  <span className="mt-1 block break-all font-medium">
                    speakandshine@englishflight.online
                  </span>
                </span>
              </a>
            </div>
          </address>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-amber-400/20 pt-6 text-center text-sm text-slate-400 sm:flex-row sm:text-left">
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
