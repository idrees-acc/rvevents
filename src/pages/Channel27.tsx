import { useEffect } from "react";
import { motion } from "framer-motion";
import { ArrowRight, ArrowDown } from "lucide-react";
import { asset } from "@/lib/asset";
import { trackPartnerLead, track, trackChannel27Page } from "@/lib/analytics";
import seo from "@/lib/seo.json";
import { C27_PARTNER_MAIL, C27_TICKETS, C27_WHATSAPP } from "@/lib/data";

/* Visual language follows "CHANNEL 27 - Partner deck.pdf": mesh gradients, chrome props,
   ultra-wide glowing display type, bold-italic emphasis words. Styles live under .c27 in index.css. */

const fadeUp = {
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  transition: { type: "spring" as const, stiffness: 70, damping: 18 },
  viewport: { once: true, margin: "-60px" },
};

const PARTNER_MAIL = C27_PARTNER_MAIL;

const TICKETS = C27_TICKETS;
const WHATSAPP = C27_WHATSAPP;

const img = (name: string) => asset(`/channel27/${name}`);

const TICKER = ["31.12.2026", "Radisson Mumbai Andheri MIDC", "8 PM – 2 AM", "800 guests", "3 music experiences", "Up to 100 creators", "Partner slots filling fast"];

const CHANNELS = [
  { no: "01", a: "The", b: "Pulse", where: "Main Ballroom", meta: "200 guests · Exclusive live DJ", photo: "pulse.webp", desc: "The loudest frequency of the night. A chrome DJ console paired with retro-futuristic installations, CD chandeliers and an electrifying dancefloor." },
  { no: "02", a: "The", b: "Echo", where: "Gallery Cafe", meta: "350 guests", photo: "echo.webp", desc: "Violet ambience, mirrored installations and disco-inspired dining in a sophisticated lounge setting." },
  { no: "03", a: "The", b: "Flow", where: "Poolside Deck", meta: "70 guests · Music till NYE", photo: "flow.webp", desc: "Enter through a violet walkway, floating mirrored spheres and a statement disco android installation." },
];

const ORBITS = [
  { no: "orbit 1", name: "The Lounge", where: "Qebab · Floor R / 1st", meta: "70 guests", prop: "chair.webp", alt: "Chrome armchair with purple velvet seat" },
  { no: "orbit 2", name: "The Underground Signal", where: "Floor LG", meta: "Up to 100 influencers & sponsors experience zone", prop: "radio.webp", alt: "Chrome retro radio" },
];

const OPPORTUNITY = [
  { title: "Audience", body: <>Approximately 800 planned guests across an <strong>immersive, multi-zone NYE experience.</strong></> },
  { title: "Amplification", body: <>Up to 100 proposed creators, <strong>10+ million projected views</strong>, social-first installations and <strong>share-worthy event moments.</strong></> },
  { title: "Engagement", body: <>Branded experiences, interactive activations, <strong>sampling and exclusive offers.</strong></> },
  { title: "Visibility", body: <>Category-specific presence across approved event signage, <strong>digital displays and on-ground touchpoints.</strong></> },
];

const CREATOR_NICHES = ["Lifestyle", "Food & beverage", "Fashion & beauty", "Entertainment", "Sports", "Music", "Travel", "Real estate", "E-commerce", "Others"];

const HEADLINE_TIERS = [
  { title: "Title Sponsor", desc: "Own the headline with event naming rights and lead visibility across creatives, entrance branding, screens and event materials." },
  { title: "Co-Sponsor", desc: "Share the spotlight through prominent co-branding across digital and on-ground event touchpoints." },
  { title: "Associate Partners ×2", desc: "Join the broadcast with supporting brand visibility across event materials and on-ground touchpoints." },
];

const CATEGORIES = [
  { name: "Spirits", desc: "Elevate the night through exclusive bar experiences." },
  { name: "Music Partner", desc: "Own the soundtrack through exclusive music-led brand integrations." },
  { name: "Outdoor", desc: "Amplify the celebration through high-impact outdoor visibility." },
  { name: "Lifestyle & Fashion", desc: "Style-led showcases, displays and giveaways." },
  { name: "Print", desc: "Bring the event identity to every print touchpoint." },
  { name: "Banking", desc: "Exclusive payment offers and ticketing integrations." },
  { name: "Automobile", desc: "Brand displays and audience engagement." },
  { name: "Payments", desc: "Exclusive payment-led experiences at every bar and counter." },
  { name: "Digital & Media", desc: "Social amplification, coverage and media integrations." },
];

// Sorted by followers (Instagram, Dec 2026); DJ Vaibhav Sharma stays centre of the top row.
const CREATORS = [
  { first: "Vaibhav", last: "Arora", role: "Instagram influencer", reach: "2M", photo: "cr-vaibhav_aroraa.jpg" },
  { first: "Rahul", last: "Chauhan", role: "Instagram influencer", reach: "1.1M", photo: "cr-i_am_rahulchauhan18.jpg" },
  { first: "Adityaa", last: "Sindhu", role: "Instagram influencer", reach: "1M", photo: "cr-adityaasindhu.jpg" },
  { first: "DJ Vaibhav", last: "Sharma", role: "DJ & influencer", reach: "621K", photo: "cr-vaibhav.webp" },
  { first: "Rutuja", last: "Golambade", role: "Instagram influencer", reach: "331K", photo: "cr-_.rutujaa.jpg" },
  { first: "Kavya", last: "Nair", role: "Instagram influencer", reach: "228K", photo: "cr-ikavyanair.jpg" },
  { first: "Aayushi", last: "Parekh", role: "Instagram influencer", reach: "206K", photo: "cr-thecliffyvibe.jpg" },
  { first: "Pooja", last: "Mirajkar", role: "Instagram influencer", reach: "134K", photo: "cr-poojamirajkar_.jpg" },
  { first: "Rivya", last: "Rai", role: "Instagram influencer", reach: "128K", photo: "cr-rivyarai_27.jpg" },
  { first: "Stuti", last: "Singh", role: "Instagram influencer", reach: "120K", photo: "cr-stuti_singh_11.jpg" },
  { first: "Saksham", last: "Sharma", role: "Instagram influencer", reach: "100K", photo: "cr-sakxhmm.jpg" },
  { first: "Janeessa", last: "Lakhani", role: "Instagram influencer", reach: "83K", photo: "cr-janeessalakhani.jpg" },
];

function Prop({ src, alt, className, slow = false }: { src: string; alt: string; className: string; slow?: boolean }) {
  return (
    <img
      src={img(src)}
      alt={alt}
      loading="lazy"
      className={`pointer-events-none select-none drop-shadow-[0_20px_40px_rgb(10_10_30/0.55)] ${slow ? "c27-float-slow" : "c27-float"} ${className}`}
    />
  );
}

const wrap = "relative mx-auto px-6 md:px-12";
const max = { maxWidth: "80rem" };

export default function Channel27() {
  useEffect(trackChannel27Page, []);
  return (
    <main className="c27 overflow-hidden">
      {/* ───── Cover ───── */}
      <section className="c27-mesh-cover c27-stars relative" style={{ minHeight: "calc(100dvh - 4rem)" }}>
        <div className={`${wrap} grid lg:grid-cols-[1.25fr_1fr] items-center gap-8 py-16 md:py-20`} style={{ ...max, minHeight: "calc(100dvh - 4rem)" }}>
          <div className="relative z-10">
            <motion.p
              className="text-white/90 text-sm md:text-base max-w-sm pb-3 mb-8 border-b border-white/70"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              An intergalactic collision of disco, sound and everything tomorrow.
            </motion.p>
            {/* Scale-only entrance: starting at opacity 0 would hold back LCP (the logo) until the spring ends. */}
            <motion.h1
              initial={{ scale: 0.92 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", stiffness: 60, damping: 14, delay: 0.1 }}
            >
              <span className="sr-only">Channel 27: New Year&rsquo;s Eve 2026 party in Mumbai</span>
              <img
                src={img("logo.webp")}
                alt=""
                width={568}
                height={244}
                fetchPriority="high"
                className="w-full max-w-[36rem] mb-2 drop-shadow-[0_18px_40px_rgb(20_10_60/0.6)]"
              />
            </motion.h1>
            <motion.p
              className="text-2xl md:text-4xl font-light -mt-2 mb-5 md:ml-40"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.35 }}
            >
              Tune into a <br className="hidden md:block" />
              <em className="text-3xl md:text-5xl">New Frequency</em>
            </motion.p>
            <motion.img
              src={img("radisson.webp")}
              alt="At Radisson, Mumbai Andheri MIDC"
              width={565}
              height={229}
              className="w-48 md:w-64 mb-8 md:ml-40"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.42 }}
            />
            <motion.div
              className="flex flex-wrap items-center gap-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
            >
              <a href={PARTNER_MAIL} onClick={() => trackPartnerLead("hero")} className="c27-btn">
                Become a Partner <ArrowRight className="w-4 h-4" />
              </a>
              <a href="#partner" className="c27-btn-ghost">
                See the opportunity <ArrowDown className="w-4 h-4" />
              </a>
              <a href="#tickets" className="c27-btn-ghost">
                Book tickets <ArrowDown className="w-4 h-4" />
              </a>
              <p className="w-full flex items-center gap-2 text-sm font-semibold mt-1">
                <span className="relative flex h-2.5 w-2.5" aria-hidden="true">
                  <span className="absolute inline-flex h-full w-full rounded-full bg-white opacity-75 motion-safe:animate-ping" />
                  <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-white" />
                </span>
                <span>Partner slots are limited and <em>filling fast.</em></span>
              </p>
            </motion.div>
          </div>

          <motion.div
            className="relative flex justify-center lg:justify-end"
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ type: "spring", stiffness: 50, damping: 16, delay: 0.25 }}
          >
            <img
              src={img("android.webp")}
              alt="Chrome disco android with a mirror-ball head"
              width={309}
              height={760}
              className="c27-float w-44 sm:w-56 lg:w-[19rem] drop-shadow-[0_30px_60px_rgb(10_10_40/0.7)]"
            />
            <Prop src="star.webp" alt="" className="absolute top-4 left-4 lg:left-0 w-16 md:w-24" slow />
          </motion.div>
        </div>
      </section>

      {/* ───── Broadcast ticker ───── */}
      <div className="bg-[#07081a] border-y border-white/15 py-4 overflow-hidden" aria-label="Event details">
        <div className="marquee-track" style={{ animationDuration: "35s" }}>
          {[...TICKER, ...TICKER, ...TICKER, ...TICKER].map((t, i) => (
            <span key={i} className="c27-display text-sm md:text-base whitespace-nowrap flex items-center gap-6">
              {t}
              <span className="text-[var(--c27-pink)]" aria-hidden="true">✦</span>
            </span>
          ))}
        </div>
      </div>

      {/* ───── Creators ───── */}
      <section id="creators" className="c27-mesh-cover c27-stars relative py-24 md:py-32 scroll-mt-16">
        <div className={wrap} style={max}>
          <motion.h2 {...fadeUp} className="c27-display c27-glow text-4xl md:text-6xl text-center mb-16">
            The faces of the frequency
          </motion.h2>
          {/* 7 per row on lg puts item 4 (DJ Vaibhav) dead centre; the 5 left over centre below. */}
          <div className="flex flex-wrap justify-center gap-x-4 gap-y-12">
            {CREATORS.map((c, i) => (
              <motion.figure key={c.photo} {...fadeUp} transition={{ ...fadeUp.transition, delay: i * 0.06 }} className="text-center w-[45%] sm:w-[30%] lg:w-[calc((100%-6rem)/7)]">
                <div className="mx-auto w-32 h-32 xl:w-36 xl:h-36 rounded-full ring-2 ring-white/90 shadow-[0_0_40px_-4px_rgb(255_255_255/0.6)] overflow-hidden bg-gradient-to-br from-[var(--c27-cyan)] via-[var(--c27-violet)] to-[var(--c27-pink)] flex items-end justify-center">
                  <img src={img(c.photo)} alt={`${c.first} ${c.last}`} loading="lazy" className={!c.photo.endsWith(".jpg") ? "w-[92%] object-contain" : "w-full h-full object-cover"} />
                </div>
                <figcaption className="mt-4">
                  <p className="text-xl">
                    <strong className="font-extrabold">{c.first}</strong> <em className="font-normal">{c.last}</em>
                  </p>
                  <p className="uppercase text-[11px] font-bold tracking-wider border-b border-white/70 pb-1.5 mx-auto max-w-[11rem]">{c.role}</p>
                  <p className="text-sm mt-1.5 tabular-nums">
                    <strong>{c.reach}</strong> followers
                  </p>
                </figcaption>
              </motion.figure>
            ))}
          </div>
          <motion.p {...fadeUp} className="text-center text-xl md:text-2xl mt-16 uppercase">
            And many more <em>showstoppers</em>
          </motion.p>
          <p className="text-center text-white/60 text-xs mt-3 italic">Shortlisted profiles</p>
        </div>
      </section>

      {/* ───── Brand opportunity ───── */}
      <section id="partner" className="c27-mesh-pink c27-stars relative py-24 md:py-32 scroll-mt-16">
        <div className={wrap} style={max}>
          <div className="grid lg:grid-cols-[1.4fr_1fr] gap-12">
            <motion.div {...fadeUp}>
              <h2 className="c27-display c27-glow text-3xl md:text-5xl mb-6">The brand opportunity</h2>
              <p className="text-xl md:text-2xl leading-snug mb-4">
                Don&rsquo;t just sponsor the night.
                <br />
                Become part of the <em>Broadcast.</em>
              </p>
              <p className="text-lg mb-10">
                One celebration. <em>Multiple opportunities to connect.</em>
              </p>
              <div className="grid sm:grid-cols-2 gap-x-6 gap-y-10">
                {OPPORTUNITY.map((o) => (
                  <fieldset key={o.title} className="c27-outline min-w-0 px-5 pt-3 pb-5">
                    <legend className="px-2 -ml-2">
                      <h3 className="c27-display c27-glow text-xl md:text-2xl">{o.title}</h3>
                    </legend>
                    <p className="text-white/90 leading-relaxed [&_strong]:font-bold [&_strong]:text-white">{o.body}</p>
                  </fieldset>
                ))}
              </div>
            </motion.div>
            <motion.div {...fadeUp} className="flex flex-col justify-between gap-10">
              <Prop src="computer.webp" alt="Retro computer with a hand reaching out of the screen" className="w-64 md:w-80 self-end" />
              <p className="text-3xl md:text-5xl font-light leading-[1.1] uppercase">
                Your brand deserves <em className="font-extrabold">more</em> than a backdrop.
              </p>
            </motion.div>
          </div>

          <motion.div {...fadeUp} className="mt-24 grid md:grid-cols-[1fr_1.3fr] gap-10 items-center">
            <div>
              <p className="text-lg mb-1">Projected</p>
              <p className="c27-display c27-glow text-6xl md:text-8xl tabular-nums">10+ Mn</p>
              <p className="text-lg mt-2">
                views, from <em>pre-event to post-event buzz.</em>
              </p>
            </div>
            <div>
              <p className="text-white/90 mb-5">
                A strategic mix of influencers and creators engaging with your brand in a dedicated
                experience zone, across these categories:
              </p>
              <ol className="flex flex-wrap gap-x-6 gap-y-3">
                {CREATOR_NICHES.map((n, i) => (
                  <li key={n} className="text-lg">
                    <span className="text-white/60 tabular-nums mr-1.5">{String(i + 1).padStart(2, "0")}</span>
                    <em>{n}</em>
                  </li>
                ))}
              </ol>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ───── Incoming transmission ───── */}
      <section className="c27-mesh-cyan c27-stars relative py-24 md:py-32">
        <div className={wrap} style={max}>
          <motion.div {...fadeUp} className="flex flex-col md:flex-row md:items-end gap-3 md:gap-6 mb-4">
            <p className="uppercase text-sm md:text-base leading-tight shrink-0">
              Incoming
              <br />
              transmission:
            </p>
            <h2 className="c27-display c27-glow text-3xl md:text-5xl">Your brand belongs here.</h2>
          </motion.div>
          <motion.p {...fadeUp} className="sm:flex flex-wrap items-center gap-x-4 text-lg md:ml-40 mb-16">
            The clock is <em>ticking.</em>{" "}
            <span className="hidden sm:block w-24 md:w-56 h-px bg-white/80" />
            The future is <em>calling.</em>
            <span className="block sm:w-full font-bold">Partner slots are filling fast.</span>
          </motion.p>

          <div className="grid lg:grid-cols-[1fr_1.3fr] gap-14 items-center">
            <motion.div {...fadeUp} className="relative">
              <Prop src="phone.webp" alt="Hand holding a chrome flip phone" className="w-40 md:w-56 mb-8 c27-fade-b" />
              <p className="c27-display text-3xl md:text-5xl leading-[1.05]">
                <span className="text-[#0c0e1d]">Be part of the</span>
                <br />
                <span className="c27-glow">sound.</span>
                <br />
                <span className="c27-glow">spectacle.</span>
                <br />
                <span className="c27-glow">moment.</span>
              </p>
              <div className="flex flex-wrap items-center gap-4 mt-10">
                <a href={PARTNER_MAIL} onClick={() => trackPartnerLead("footer_cta")} className="c27-btn">
                  Become a Partner <ArrowRight className="w-4 h-4" />
                </a>
                <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" onClick={() => track("whatsapp_click")} className="c27-btn-ghost">
                  WhatsApp +91 89760 54133
                </a>
              </div>
              <div id="tickets" className="scroll-mt-28 mt-8">
                <p className="uppercase text-sm font-bold tracking-wider mb-3">Book your tickets</p>
                <div className="flex flex-wrap gap-4">
                  {TICKETS.map((t) => (
                    <a key={t.name} href={t.href} target="_blank" rel="noopener noreferrer" onClick={() => track("ticket_click", { platform: t.name })} className="c27-btn">
                      {t.name} <ArrowRight className="w-4 h-4" />
                    </a>
                  ))}
                </div>
              </div>
            </motion.div>
            <div className="relative aspect-[4/3] lg:aspect-auto lg:h-[26rem]" aria-label="Party moments">
              {[
                { src: "pol1.webp", cls: "left-0 top-6 -rotate-6 w-[46%]" },
                { src: "pol2.webp", cls: "left-[30%] top-0 rotate-3 w-[44%] z-10" },
                { src: "pol3.webp", cls: "right-0 top-12 rotate-[8deg] w-[36%]" },
              ].map((p, i) => (
                <motion.img
                  key={p.src}
                  src={img(p.src)}
                  alt="Guests celebrating under violet lights and a Channel 27 arch"
                  loading="lazy"
                  className={`absolute bg-white p-2 pb-8 shadow-[0_25px_50px_-12px_rgb(10_10_40/0.6)] ${p.cls}`}
                  initial={{ opacity: 0, y: 60 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ type: "spring", stiffness: 60, damping: 14, delay: i * 0.12 }}
                />
              ))}
            </div>
          </div>
          <p className="text-[#0c0e1d]/80 text-sm mt-16">
            31 December 2026 · Radisson Hotel, Mumbai Andheri MIDC · An RV Events &amp; Entertainment production
          </p>
        </div>
      </section>

      {/* ───── Headline partnerships ───── */}
      <section id="partnerships" className="c27-mesh-dusk c27-stars relative py-24 md:py-32 scroll-mt-16">
        <div className={wrap} style={max}>
          <div className="grid lg:grid-cols-[1fr_1.4fr] gap-14 items-start">
            <motion.div {...fadeUp}>
              <p className="uppercase tracking-[0.25em] text-xs text-white/80 mb-4">Headline partnerships</p>
              <h2 className="c27-display c27-glow text-4xl md:text-6xl mb-6">Prime time belongs to you.</h2>
              <p className="text-xl">
                Your brand. Our biggest <em>broadcast of the year.</em>
              </p>
              <Prop src="martini.webp" alt="Chrome hand dropping a cherry into a martini" className="hidden lg:block w-56 mt-12" slow />
            </motion.div>
            <div className="space-y-5">
              {HEADLINE_TIERS.map((t, i) => (
                <motion.div
                  key={t.title}
                  {...fadeUp}
                  className={`rounded-3xl p-7 md:p-9 ${i === 0 ? "bg-white text-[#0c0e1d] shadow-[0_20px_60px_-10px_var(--c27-pink)]" : "c27-outline"}`}
                >
                  <h3 className={`c27-display text-2xl md:text-3xl mb-3 ${i === 0 ? "" : "c27-glow"}`}>{t.title}</h3>
                  <p className={i === 0 ? "text-[#0c0e1d]/80" : "text-white/85"}>{t.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ───── More ways to partner ───── */}
      <section className="c27-mesh-cyan c27-stars relative py-24 md:py-32">
        <div className={wrap} style={max}>
          <motion.div {...fadeUp} className="flex items-start justify-between gap-6 mb-14">
            <div>
              <h2 className="c27-display c27-glow text-3xl md:text-5xl mb-5">More ways to partner</h2>
              <p className="text-lg md:text-xl md:text-[#0c0e1d]">
                There&rsquo;s a <em>Frequency</em> for every brand.
                <br />
                Find your place in the <em>Channel 27</em> universe.
              </p>
            </div>
            <Prop src="hand.webp" alt="Chrome hand pointing" className="hidden md:block w-64 lg:w-80" />
          </motion.div>
          <ol className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-10">
            {CATEGORIES.map((c, i) => (
              <motion.li key={c.name} {...fadeUp} transition={{ ...fadeUp.transition, delay: (i % 3) * 0.06 }}>
                <p className="text-xl md:text-2xl">
                  <span className="font-light tabular-nums mr-2">0{i + 1}</span>
                  <em className="uppercase">{c.name}</em>
                </p>
                <p className="text-white/90 mt-1 max-w-xs">{c.desc}</p>
              </motion.li>
            ))}
          </ol>
          <p className="text-white/70 text-xs mt-14">
            T&amp;C apply. Indicative partnership categories; all deliverables subject to the final
            partnership agreement and applicable approvals.
          </p>
        </div>
      </section>

      {/* ───── The big night ───── */}
      <section className="c27-mesh-cyan c27-stars relative py-24 md:py-32">
        <div className={`${wrap} grid lg:grid-cols-2 gap-14 items-center`} style={max}>
          <motion.div {...fadeUp}>
            <p className="c27-display c27-glow text-4xl sm:text-6xl md:text-7xl tabular-nums">31/12/2026</p>
            <p className="italic text-2xl md:text-3xl border-t border-white/60 mt-4 pt-3 max-w-md">The big night</p>
            <Prop src="ball.webp" alt="Magic 8-ball reading: it's your lucky day" className="w-56 md:w-72 mt-10" />
          </motion.div>
          <motion.div {...fadeUp}>
            <dl className="space-y-7 text-[#0c0e1d]">
              {[
                ["8 PM – 2 AM", <>Six hours of <em>celebration</em></>],
                ["800", <>Planned <em>guests</em></>],
                ["3", <>Distinct <em>music experiences</em></>],
                ["Up to 100", <>Proposed <em>content creators</em></>],
              ].map(([v, l], i) => (
                <div key={i}>
                  <dt className="text-3xl md:text-4xl font-extrabold tabular-nums">{v}</dt>
                  <dd className="text-lg md:text-xl">{l}</dd>
                </div>
              ))}
            </dl>
            <img src={img("radisson.webp")} alt="At Radisson Hotel, Mumbai Andheri MIDC" width={565} height={229} loading="lazy" className="w-56 md:w-72 mt-12" />
          </motion.div>
        </div>
      </section>

      {/* ───── The past called ───── */}
      <section className="c27-mesh-pink c27-stars relative py-24 md:py-32">
        <div className={`${wrap} grid lg:grid-cols-2 gap-14 items-center`} style={max}>
          <motion.div {...fadeUp}>
            <p className="text-white/90 text-base md:text-lg leading-relaxed max-w-md mb-6">
              This New Year&rsquo;s Eve, we&rsquo;re turning back the clock and fast-forwarding the
              experience. Think chrome reflections, violet lights, vintage transmissions, disco
              nostalgia and a soundtrack built for tomorrow.
            </p>
            <p className="text-white/90 text-base md:text-lg leading-relaxed max-w-md mb-12">
              From live performances to techno-fuelled dance floors, every corner is tuned to a
              different frequency.
            </p>
            <p className="text-3xl md:text-5xl leading-[1.05] text-[#0c0e1d]">
              The <em className="text-white">past</em> called.
              <br />
              <span className="ml-10 md:ml-16">It wants to party</span>
              <br />
              in the <em className="text-white">future.</em>
            </p>
          </motion.div>
          <motion.div {...fadeUp} className="relative">
            <Prop src="tv.webp" alt="Retro TV reading: where disco never died and tomorrow arrived early" className="w-60 md:w-80 mx-auto lg:ml-auto lg:mr-0 mb-10" />
            <h2 className="c27-display c27-glow text-3xl md:text-5xl text-right">
              One night.{" "}
              <br />
              Three floors.{" "}
              <br />
              Infinite frequencies.
            </h2>
          </motion.div>
        </div>
      </section>

      {/* ───── Pick a channel ───── */}
      <section className="c27-mesh-dusk c27-stars relative py-24 md:py-32">
        <div className={wrap} style={max}>
          <motion.div {...fadeUp} className="flex items-end justify-between gap-6 mb-16">
            <div>
              <p className="text-2xl md:text-4xl font-light mb-2">
                Pick a <em>Channel</em>
              </p>
              <p className="text-white/75 max-w-md">Three floors, three sounds. Flip between them all night.</p>
            </div>
            <Prop src="remote.webp" alt="Hand holding a retro chrome remote control" className="hidden md:block w-40 lg:w-48 -mb-8 c27-fade-b" />
          </motion.div>

          <div className="space-y-20 md:space-y-28">
            {CHANNELS.map((c, i) => (
              <motion.article
                key={c.b}
                {...fadeUp}
                className={`grid md:grid-cols-2 gap-8 md:gap-14 items-center ${i % 2 ? "md:[&>*:first-child]:order-2" : ""}`}
              >
                <div className="relative">
                  <img
                    src={img(c.photo)}
                    alt={`${c.where} at Radisson Hotel Mumbai Andheri MIDC, venue for ${c.a} ${c.b}`}
                    loading="lazy"
                    className="w-full aspect-[3/2] object-cover rounded-2xl ring-1 ring-white/30 shadow-[0_30px_80px_-20px_rgb(242_95_180/0.45)]"
                  />
                  <span className="absolute -top-5 -left-3 md:-left-5 c27-display text-6xl md:text-8xl text-transparent [-webkit-text-stroke:1.5px_rgb(255_255_255/0.85)]">
                    {c.no}
                  </span>
                </div>
                <div>
                  <p className="text-white/90 font-semibold mb-4">{c.meta}</p>
                  <h3 className="c27-display c27-glow text-5xl md:text-7xl mb-3">
                    {c.a}
                    <br />
                    <span className="ml-10 md:ml-20">{c.b}</span>
                  </h3>
                  <p className="uppercase tracking-[0.2em] text-xs text-white/80 mb-6 md:ml-20">{c.where}</p>
                  <p className="c27-outline rounded-[2rem] px-6 py-5 text-white/90 leading-relaxed max-w-lg">{c.desc}</p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* ───── VIP orbits ───── */}
      <section className="c27-mesh-cover c27-stars relative py-24 md:py-32">
        <div className={wrap} style={max}>
          <motion.div {...fadeUp} className="text-center mb-14">
            <p className="text-2xl md:text-4xl font-bold mb-1">Access granted: the private orbits.</p>
            <p className="italic text-white/85">Not every frequency is public.</p>
          </motion.div>
          <div className="grid md:grid-cols-2 gap-10 md:gap-6">
            {ORBITS.map((o) => (
              <motion.div key={o.name} {...fadeUp} className="flex flex-col sm:flex-row sm:items-center gap-4 md:gap-6">
                <Prop src={o.prop} alt={o.alt} className="w-28 md:w-44 shrink-0" slow />
                <div className="min-w-0">
                  <p className="italic text-lg md:text-xl">{o.no}</p>
                  <h3 className="c27-display text-2xl sm:text-3xl md:text-4xl leading-none mb-3">{o.name}</h3>
                  <p className="font-extrabold italic text-lg leading-snug">{o.where}</p>
                  <p className="font-extrabold italic text-lg leading-snug text-white/90">{o.meta}</p>
                </div>
              </motion.div>
            ))}
          </div>
          <motion.h2 {...fadeUp} className="c27-display c27-glow text-4xl md:text-7xl text-center mt-16">
            The VIP experience
          </motion.h2>
        </div>
      </section>

      {/* ───── Setup + Vibe ───── */}
      <section className="bg-[#0c0e1d] py-20 md:py-28 relative">
        <div className={wrap} style={max}>
          <div className="grid md:grid-cols-[1.1fr_1fr] gap-6 md:gap-8 items-start">
            <motion.img {...fadeUp} src={img("setup.webp")} alt="The setup: mirrored disco installations, CD chandeliers, poolside spheres and a chrome bar" className="w-full rounded-2xl" loading="lazy" />
            <motion.img {...fadeUp} src={img("vibe.webp")} alt="The vibe: guests in metallic outfits dancing under violet lights" className="w-full rounded-2xl md:mt-24" loading="lazy" />
          </div>
          <p className="text-white/50 text-xs mt-5">For creative visualisation only. Actual execution may vary.</p>
        </div>
      </section>

      {/* ───── FAQ (same text feeds FAQPage JSON-LD) ───── */}
      <section className="bg-[#0c0e1d] py-24 md:py-32 relative">
        <div className={`${wrap} grid lg:grid-cols-[1fr_1.8fr] gap-12`} style={max}>
          <motion.div {...fadeUp}>
            <h2 className="c27-display c27-glow text-3xl md:text-5xl">Signal check</h2>
            <p className="text-white/70 mt-4 italic">Everything you need to tune in.</p>
          </motion.div>
          <dl className="min-w-0 divide-y divide-white/15">
            {seo.channel27Faq.map((f, i) => (
              <motion.div key={f.q} {...fadeUp} transition={{ ...fadeUp.transition, delay: i * 0.04 }} className="py-7 first:pt-0">
                <dt className="text-lg md:text-xl font-bold mb-2">{f.q}</dt>
                <dd className="text-white/75 leading-relaxed max-w-2xl [overflow-wrap:anywhere]">{f.a}</dd>
              </motion.div>
            ))}
          </dl>
        </div>
      </section>
    </main>
  );
}
