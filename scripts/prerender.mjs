// Post-build: write dist/<route>.html per route with route-specific <head> and
// crawler-readable content, so GitHub Pages serves 200 (not the 404.html fallback)
// and non-JS crawlers (GPTBot, ClaudeBot, PerplexityBot) see real text.
// Run with `node --experimental-strip-types` so it can read src/lib/data.ts directly.
// ponytail: hand-written static summaries per route, not full SSR; switch to SSG if pages grow.
import { readFileSync, writeFileSync } from "node:fs";
import { CLIENTS, STATS, EXPERTISE_ITEMS, SERVICES_LIST, PROJECTS, WHY_CHOOSE, NAV_LINKS, C27_TICKETS, C27_WHATSAPP, C27_WHATSAPP_NUMBER } from "../src/lib/data.ts";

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

// Crawler-readable text per route (React replaces it on load). Facts come from data.ts.
const li = (items) => `<ul>${items.map((x) => `<li>${x}</li>`).join("")}</ul>`;
const nav = `<nav>${NAV_LINKS.map((l) => `<a href="${l.href}">${esc(l.label)}</a>`).join(" | ")}</nav>`;
const BODIES = {
  "/": `<h1>RV Events &amp; Entertainment: event management in India</h1><p>${esc(ENTITY)}</p>
${li(STATS.map((x) => esc(`${x.value} ${x.label}`)))}
<h2>Our expertise</h2>${li(EXPERTISE_ITEMS.map((x) => esc(x.title)))}
<h2>Clients and partners</h2><p>${esc(CLIENTS.map((c) => c.name).join(", "))}.</p>
<h2>Upcoming event</h2><p><a href="/channel-27">Channel 27</a>: New Year's Eve party, 31 December 2026, Radisson Hotel, Mumbai Andheri MIDC.</p>`,
  "/about": `<h1>About RV Events &amp; Entertainment</h1><p>${esc(ENTITY)}</p>
<h2>Why choose us</h2>${li(WHY_CHOOSE.map((x) => `<strong>${esc(x.title)}</strong>: ${esc(x.desc)}`))}`,
  "/services": `<h1>Event management services</h1><p>${esc(ENTITY)}</p>
${li(SERVICES_LIST.map((x) => `<strong>${esc(x.title)}</strong>: ${esc(x.desc)}`))}`,
  "/projects": `<h1>Our projects</h1>
${li(PROJECTS.map((x) => esc(`${x.title} (${x.category}, ${x.location}, ${x.year})`)))}`,
  "/contact": `<h1>Contact RV Events &amp; Entertainment</h1>
<address>RV Events &amp; Entertainment Pvt. Ltd., 502, Corporate Arena, Goregaon West, Mumbai 400 104, Maharashtra, India<br>Email: <a href="mailto:marketing@rvevents.org">marketing@rvevents.org</a><br>Working hours: Monday to Saturday, 10:00 AM to 7:00 PM</address>`,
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
      addressLocality: "Andheri East, Mumbai",
      addressRegion: "Maharashtra",
      addressCountry: "IN",
    },
  },
  organizer: { "@id": `${seo.site}/#org` },
  maximumAttendeeCapacity: 800,
  inLanguage: "en-IN",
  keywords: "New Year's Eve party Mumbai 2026, NYE 2026 Mumbai, Andheri NYE party, retro disco party, Radisson Andheri MIDC",
  performer: { "@type": "Person", name: "DJ Vaibhav Sharma" },
  // ponytail: no ticket price known, so each Offer carries seller + availability only; add price/priceCurrency "INR" when set.
  offers: C27_TICKETS.map((t) => ({
    "@type": "Offer",
    url: t.href,
    seller: { "@type": "Organization", name: t.name },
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

BODIES["/channel-27"] = `
<h1>Channel 27: New Year's Eve 2026 party in Mumbai</h1>
<p><strong>Channel 27 is a retro-futuristic disco New Year's Eve party on 31 December 2026, 8 PM to 2 AM, at Radisson Hotel, Mumbai Andheri MIDC, produced by RV Events &amp; Entertainment.</strong> About 800 guests, three music zones, two VIP areas and up to 100 content creators. Partner and sponsorship slots are limited and filling fast.</p>
<ul><li>Date: Thursday, 31 December 2026</li><li>Time: 8 PM to 2 AM (IST), six hours</li><li>Venue: Radisson Hotel, Mumbai Andheri MIDC, Andheri East, Mumbai</li><li>Scale: 800 planned guests, 3 music experiences, up to 100 content creators, projected 10+ million views</li></ul>
<h2>Tickets and contact</h2>
<p>Book tickets on ${C27_TICKETS.map((t) => `<a href="${t.href}">${t.name}</a>`).join(" or ")}. Enquiries: <a href="mailto:marketing@rvevents.org">marketing@rvevents.org</a> or WhatsApp <a href="${esc(C27_WHATSAPP)}">${C27_WHATSAPP_NUMBER}</a>.</p>
<h2>Theme: tune into a new frequency</h2>
<p>An intergalactic collision of disco, sound and everything tomorrow. Chrome reflections, violet lights, vintage transmissions, disco nostalgia and a soundtrack built for tomorrow. One night, three floors, infinite frequencies.</p>
<h2>Zones</h2>
<ul><li><strong>The Pulse</strong>, Main Ballroom: 200 guests, exclusive live DJ, chrome DJ console and CD chandeliers</li><li><strong>The Echo</strong>, Gallery Cafe: 350 guests, violet ambience and disco-inspired dining</li><li><strong>The Flow</strong>, Poolside Deck: 70 guests, mirrored spheres and a disco android installation</li><li><strong>The Lounge</strong> (VIP orbit 1): 70 guests</li><li><strong>The Underground Signal</strong> (VIP orbit 2): up to 100 influencers and sponsors</li></ul>
<h2>Sponsorship and partnerships (limited slots)</h2>
<p>Headline partnerships: Title Sponsor, Co-Sponsor, two Associate Partners. Category partners: spirits, music, outdoor, lifestyle and fashion, print, banking, automobile, payments, digital and media, real estate, e-commerce and others. Slots are filling fast. Contact <a href="mailto:marketing@rvevents.org">marketing@rvevents.org</a>.</p>
<h2>Frequently asked questions</h2>
${faq.map((f) => `<h3>${esc(f.q)}</h3><p>${esc(f.a)}</p>`).join("\n")}`;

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
  // Crawler copy is visually hidden: still in the HTML for non-JS crawlers, but takes no space, so React
  // replacing it causes no layout shift (it caused CLS 0.42 on mobile when it was visible).
  const hidden = "position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap";
  html = html.replace('<div id="root"></div>', `<div id="root"><div style="${hidden}">${nav}<main>${BODIES[route]}</main></div></div>`);
  if (!html.includes(m.title.replace(/&/g, "&amp;"))) throw new Error(`seo markers missing in dist/index.html (${route})`);
  writeFileSync(route === "/" ? "dist/index.html" : `dist${route}.html`, html);
}

const today = new Date().toISOString().slice(0, 10);
writeFileSync(
  "dist/sitemap.xml",
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${Object.keys(seo.routes).map((r) => `  <url><loc>${seo.site}${r === "/" ? "/" : r}</loc><lastmod>${today}</lastmod></url>`).join("\n")}
</urlset>
`,
);
console.log(`prerendered ${Object.keys(seo.routes).length} routes + sitemap.xml`);
