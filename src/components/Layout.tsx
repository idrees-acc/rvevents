import { useEffect, useState } from "react";
import { Link, useLocation } from "wouter";
import { ArrowRight, X } from "lucide-react";
import Navbar from "./Navbar";
import Footer from "./Footer";
import seo from "@/lib/seo.json";
import { trackChannel27 } from "@/lib/analytics";

const ROUTES: Record<string, { title: string; description: string }> = seo.routes;

export default function Layout({ children }: { children: React.ReactNode }) {
  const [location] = useLocation();
  const [showBar, setShowBar] = useState(true);

  // Keep title/description in step on client-side navigation (prerendered HTML covers first load).
  useEffect(() => {
    const m = ROUTES[location];
    if (!m) return;
    document.title = m.title;
    document.querySelector('meta[name="description"]')?.setAttribute("content", m.description);
  }, [location]);

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 pt-16">
        {/* ponytail: hardcoded event bar, remove after 31 Dec 2026 */}
        {showBar && location !== "/channel-27" && (
          <div className="bg-secondary text-primary">
            <div className="mx-auto flex items-center justify-center gap-3 px-10 py-2 text-xs sm:text-sm relative" style={{ maxWidth: "80rem" }}>
              <Link href="/channel-27" onClick={() => trackChannel27("announcement_bar")} className="inline-flex items-center gap-2 hover:underline underline-offset-4">
                <span className="font-semibold uppercase tracking-widest text-[10px]">Upcoming</span>
                <span className="font-serif font-bold">Channel 27</span>
                <span className="hidden sm:inline">· New Year&rsquo;s Eve, 31 Dec 2026 · Mumbai</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
              <button
                type="button"
                onClick={() => setShowBar(false)}
                aria-label="Dismiss announcement"
                className="absolute right-2 p-1.5 hover:bg-primary/10 transition-colors"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        )}
        {children}
      </main>
      <Footer />
    </div>
  );
}
