import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Menu, X } from "lucide-react";
import { NAV_LINKS, C27_NAV, C27_PARTNER_MAIL } from "@/lib/data";
import { asset } from "@/lib/asset";
import { trackChannel27, trackPartnerLead } from "@/lib/analytics";

const EVENT_START = new Date("2026-12-31T20:00:00+05:30").getTime();
const EVENT_END = new Date("2027-01-01T02:00:00+05:30").getTime();

function countdownLabel(now = Date.now()) {
  if (now >= EVENT_END) return null;
  if (now >= EVENT_START) return "Live";
  const days = Math.ceil((EVENT_START - now) / 86_400_000);
  return days <= 1 ? "Tonight" : `${days} days`;
}

/** Attention-grabbing nav entry for the Channel 27 NYE event. */
function Channel27Link({ active, compact = false }: { active: boolean; compact?: boolean }) {
  const label = countdownLabel();
  return (
    <Link
      href="/channel-27"
      onClick={() => trackChannel27(compact ? "nav_mobile" : "nav")}
      aria-label={`Channel 27, New Year's Eve party${label ? `, ${label}` : ""}`}
      className={`nav-shimmer group relative inline-flex items-center gap-2 overflow-hidden border font-semibold transition-all ${compact ? "px-2.5 py-1 text-xs" : "px-3 py-1.5 text-sm hover:-translate-y-px hover:shadow-[0_6px_20px_-6px_var(--color-secondary)]"} ${active
          ? "bg-secondary text-primary border-secondary"
          : "border-secondary/70 text-secondary hover:bg-secondary hover:text-primary"
        }`}
    >
      <span className="relative flex h-2 w-2" aria-hidden="true">
        <span className="absolute inline-flex h-full w-full rounded-full bg-current opacity-75 motion-safe:animate-ping" />
        <span className="relative inline-flex h-2 w-2 rounded-full bg-current" />
      </span>
      Channel 27
      {label && !compact && (
        <span
          className={`text-[10px] uppercase tracking-wider px-1.5 py-0.5 tabular-nums ${active ? "bg-primary text-secondary" : "bg-secondary text-primary group-hover:bg-primary group-hover:text-secondary"}`}
          aria-hidden="true"
        >
          {label}
        </span>
      )}
    </Link>
  );
}

export default function Navbar() {
  const [location] = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  // On the Channel 27 page the nav takes the page's look and points at its sections, sponsors first.
  const isC27 = location === "/channel-27";

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 ${isC27 ? "c27 border-b border-white/10" : "bg-primary"}`}>
      <div
        className="mx-auto flex h-16 items-center justify-between px-4 sm:px-6 lg:px-8"
        style={{ maxWidth: "80rem" }}
      >
        {/* Left: Logo */}
        <Link href="/" className="group flex items-center gap-3">
          <img
            src={asset("/logo.webp")}
            alt="RV Events & Entertainment Logo"
            className="h-10 md:h-12 w-auto rounded-full object-cover"
          />
          <div className="flex flex-col">
            <span className="font-serif font-bold text-white text-lg md:text-xl leading-none tracking-wide group-hover:text-secondary transition-colors">
              RV Events
            </span>
            <span className="text-white/70 text-[10px] uppercase tracking-widest hidden sm:block mt-1">
              Vision Into Experiences
            </span>
          </div>
        </Link>

        {/* Right: Nav links + CTA (desktop) */}
        <div className="hidden lg:flex items-center gap-5 xl:gap-6">
          {isC27 && C27_NAV.map((link) => (
            <a key={link.href} href={link.href} className="text-sm font-semibold text-white/80 hover:text-white transition-colors">
              {link.label}
            </a>
          ))}
          {!isC27 && NAV_LINKS.map((link) =>
            link.href === "/channel-27" ? (
              <Channel27Link key={link.href} active={location === link.href} />
            ) : (
              <Link
                key={link.href}
                href={link.href}
                className={`text-sm font-medium transition-colors hover:text-secondary ${location === link.href
                    ? "text-secondary"
                    : "text-white/90"
                  }`}
              >
                {link.label}
              </Link>
            )
          )}
          {isC27 ? (
            <a href={C27_PARTNER_MAIL} onClick={() => trackPartnerLead("nav")} className="c27-btn c27-btn-sm ml-2">
              Become a Partner
            </a>
          ) : (
            <Link
              href="/contact"
              className="ml-2 inline-flex items-center bg-secondary text-primary hover:bg-secondary/90 font-semibold text-sm px-5 py-2 rounded-sm transition-colors"
            >
              Request Proposal
            </Link>
          )}
        </div>

        {/* Mobile: event chip + toggle */}
        <div className="lg:hidden flex items-center gap-2">
        {!isC27 && <Channel27Link active={false} compact />}
        <button
          type="button"
          className="lg:hidden text-white p-2"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className={`lg:hidden border-t border-white/10 px-4 pb-4 ${isC27 ? "" : "bg-primary"}`}>
          <div className="flex flex-col gap-3 pt-3">
            {isC27 && C27_NAV.map((link) => (
              <a key={link.href} href={link.href} className="text-sm py-1 text-white/80 hover:text-white" onClick={() => setMobileOpen(false)}>
                {link.label}
              </a>
            ))}
            {isC27 && (
              <Link href="/" className="text-sm py-1 text-white/60 hover:text-white" onClick={() => setMobileOpen(false)}>
                RV Events home
              </Link>
            )}
            {!isC27 && NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`text-sm transition-colors py-1 ${link.href === "/channel-27"
                    ? "text-secondary font-semibold"
                    : location === link.href
                    ? "text-white font-medium"
                    : "text-white/60 hover:text-white"
                  }`}
                onClick={() => setMobileOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            {isC27 ? (
              <a href={C27_PARTNER_MAIL} onClick={() => { trackPartnerLead("nav_mobile"); setMobileOpen(false); }} className="c27-btn c27-btn-sm justify-center mt-2">
                Become a Partner
              </a>
            ) : (
              <Link
                href="/contact"
                className="inline-flex items-center justify-center bg-secondary text-primary hover:bg-secondary/90 font-semibold text-sm px-5 py-2.5 rounded-sm transition-colors mt-2"
                onClick={() => setMobileOpen(false)}
              >
                Request Proposal
              </Link>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}
