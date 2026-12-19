// Post-build: write dist/<route>.html per route with route-specific <head> and
// crawler-readable content, so GitHub Pages serves 200 (not the 404.html fallback)
// and non-JS crawlers (GPTBot, ClaudeBot, PerplexityBot) see the real page, rendered by src/entry-server.tsx.
// Run with `node --experimental-strip-types` so it can read src/lib/data.ts directly.
import { readFileSync, writeFileSync } from "node:fs";
import { SERVICES_LIST, C27_TICKETS } from "../src/lib/data.ts";
import { render } from "../dist-ssr/entry-server.js";

const seo = JSON.parse(readFileSync("src/lib/seo.json", "utf8"));
const shell = readFileSync("dist/index.html", "utf8");
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const ld = (obj) => `<script type="application/ld+json">${JSON.stringify(obj).replace(/</g, "\\u003c")}</script>`;

const ENTITY =
  "RV Events & Entertainment Pvt. Ltd. is a Mumbai-based event management company founded in 2014 that plans and executes corporate conferences, government programmes, exhibitions and large-scale events across India.";

const ORG = {
  "@type": ["Organization", "ProfessionalService"],
  "@id": `${seo.site}/#org`,
  name: "RV Events & Entertainment Pvt. Ltd.",
  alternateName: "RV Events",
  description: ENTITY,
  url: `${seo.site}/`,
  logo: `${seo.site}/rv-logo.png`,
  image: `${seo.site}/hero-stage.jpg`,
  email: "marketing@rvevents.org",
  foundingDate: "2014",
  areaServed: "IN",
  address: {
    "@type": "PostalAddress",
    streetAddress: "502, Corporate Arena, Goregaon West",
    addressLocality: "Mumbai",
    postalCode: "400104",
    addressRegion: "Maharashtra",
    addressCountry: "IN",
  },
  openingHours: "Mo-Sa 10:00-19:00",
  knowsAbout: SERVICES_LIST.map((x) => x.title),
};

// Each route's LCP image, preloaded from the head so the browser fetches it before the JS runs.
const LCP_IMAGE = { "/": "/hero-stage.webp", "/channel-27": "/channel27/logo.webp" };

const faq = seo.channel27Faq;
const EVENT = {
  "@type": "Event",
  "@id": `${seo.site}/channel-27#event`,
  name: "Channel 27: New Year's Eve 2026",
  description: seo.routes["/channel-27"].description,
  startDate: "2026-12-31T20:00:00+05:30",
  endDate: "2027-01-01T02:00:00+05:30",
  eventStatus: "https://schema.org/EventScheduled",
  eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
  image: [`${seo.site}/channel27/cover.jpg`, `${seo.site}/channel27/setup.jpg`, `${seo.site}/channel27/vibe.jpg`],
  location: {
    "@type": "Place",
    name: "Radisson Hotel Mumbai Andheri MIDC",
    address: {
      "@type": "PostalAddress",
      streetAddress: "X-22, MIDC Central Road, Andheri East",
      addressLocality: "Mumbai",
      postalCode: "400093",
      addressRegion: "Maharashtra",
      addressCountry: "IN",
    },
  },
  organizer: { "@id": `${seo.site}/#org` },
  maximumAttendeeCapacity: 800,
  typicalAgeRange: "21-",
  inLanguage: "en-IN",
  keywords: "New Year's Eve party Mumbai 2026, NYE 2026 Mumbai, Andheri NYE party, retro disco party, Radisson Andheri MIDC",
  performer: { "@type": "Person", name: "DJ Vaibhav Sharma" },
  // ponytail: no ticket price known, so each Offer carries seller + availability only; add price/priceCurrency "INR" when set.
  offers: C27_TICKETS.map((t) => ({
    "@type": "Offer",
    url: t.href,
    seller: { "@type": "Organization", name: t.name },
    // Lowest ticket ("₹4,999 onwards") as listed on both BookMyShow and SortMyScene.
    price: "4999",
    priceCurrency: "INR",
    availability: "https://schema.org/LimitedAvailability",
    validFrom: "2026-11-01T00:00:00+05:30",
  })),
};

const schemaFor = (route) => {
  const graph = [ORG];
  if (route === "/") graph.push({ "@type": "WebSite", "@id": `${seo.site}/#website`, url: `${seo.site}/`, name: "RV Events & Entertainment", publisher: { "@id": `${seo.site}/#org` } });
  if (route === "/channel-27") {
    graph.push(EVENT, {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${seo.site}/` },
        { "@type": "ListItem", position: 2, name: "Channel 27 NYE 2026", item: `${seo.site}/channel-27` },
      ],
    }, {
      "@type": "FAQPage",
      mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    });
  }
  return ld({ "@context": "https://schema.org", "@graph": graph });
};

for (const [route, m] of Object.entries(seo.routes)) {
  const url = seo.site + (route === "/" ? "/" : route);
  const head = `<title>${esc(m.title)}</title>
    <meta name="description" content="${esc(m.description)}" />
    <link rel="canonical" href="${url}" />
    <meta property="og:title" content="${esc(m.title)}" />
    <meta property="og:description" content="${esc(m.description)}" />
    <meta property="og:url" content="${url}" />
    <meta property="og:image" content="${seo.site}${m.image}" />
    ${m.imageAlt ? `<meta property="og:image:alt" content="${esc(m.imageAlt)}" />` : ""}
    <meta property="og:type" content="website" />
    <meta property="og:locale" content="en_IN" />
    <meta property="og:site_name" content="RV Events &amp; Entertainment" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${esc(m.title)}" />
    <meta name="twitter:description" content="${esc(m.description)}" />
    <meta name="twitter:image" content="${seo.site}${m.image}" />
    ${LCP_IMAGE[route] ? `<link rel="preload" as="image" href="${LCP_IMAGE[route]}" fetchpriority="high" />` : ""}
    ${schemaFor(route)}`;
  let html = shell.replace(/<!-- seo:start -->[\s\S]*<!-- seo:end -->/, head);
  // Real page markup (dist-ssr), hydrated by main.tsx: content and the LCP image paint before the JS loads.
  html = html.replace('<div id="root"></div>', `<div id="root">${render(route)}</div>`);
  if (!html.includes(m.title.replace(/&/g, "&amp;"))) throw new Error(`seo markers missing in dist/index.html (${route})`);
  writeFileSync(route === "/" ? "dist/index.html" : `dist${route}.html`, html);
}

writeFileSync(
  "dist/sitemap.xml",
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${Object.keys(seo.routes).map((r) => `  <url><loc>${seo.site}${r === "/" ? "/" : r}</loc></url>`).join("\n")}
</urlset>
`,
);
console.log(`prerendered ${Object.keys(seo.routes).length} routes + sitemap.xml`);
