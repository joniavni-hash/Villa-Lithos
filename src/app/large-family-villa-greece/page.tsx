import { Metadata } from "next";
import Link from "next/link";
import StayWithUs from "@/components/StayWithUs";
import PageCta from "@/components/PageCta";

const TITLE = "Large Villas in Greece for Groups of up to 22: 9 Bedrooms near Athens | Villa Lithos";
const H1 = "Large Villas in Greece for Groups: Up to 22 Guests, 9 Bedrooms, 20 Minutes from Athens Airport";
const DESC = "Large villas in Greece for groups of up to 22 guests: a practical comparison of the 18-to-22 capacity tier by region, and Villa Lithos, a privately owned 9-bedroom estate 20 minutes from Athens airport, for families, celebrations and corporate offsites.";
const URL = "https://www.villalithos.com/large-family-villa-greece";
const PUBLISHED = "2026-05-11";
const MODIFIED = "2026-12-22";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESC,
  keywords: [
    "large villas greece",
    "large villas in greece",
    "large family villa greece",
    "villa for 20 guests greece",
    "9 bedroom villa rental greece",
    "luxury group villa greece",
    "multi generational villa greece",
    "corporate retreat villa greece",
    "milestone celebration villa greece",
    "large villa rental athens",
    "villa for big family greece",
  ],
  openGraph: { type: "article", title: H1, description: DESC, url: URL },
  twitter: { card: "summary_large_image", title: H1, description: DESC },
  alternates: { canonical: URL },
};

const WHATSAPP_FAQ = `https://wa.me/306932757142?text=${encodeURIComponent(
  "Hi, I'm organising a group of about 20 and read your questions for group organisers. I'd like to ask about dates at Villa Lithos."
)}`;

// Questions group organisers ask about Villa Lithos. Every answer repeats facts
// already on the live site (plan-a-group-stay, corporate-retreats, llms.txt).
const FAQ = [
  {
    q: "How many guests can stay at Villa Lithos?",
    a: "Up to 22 guests across nine bedrooms and 8.5 bathrooms. Eighteen sleep in proper beds in the nine bedrooms; the two attic lofts and the apartment lounge take the group to 22. The room-by-room list is on the group-stay planning page.",
  },
  {
    q: "How many people can have a private room?",
    a: "Eight to nine, one per bedroom. Larger groups share rooms, couples and families together. Four sample rooming splits are on the group-stay planning page.",
  },
  {
    q: "How far is the villa from Athens airport?",
    a: "16 km, about 20 minutes by car from Athens International Airport, with no ferry and no domestic flight. Guests arriving on different flights can still be at the villa within the same hour.",
  },
  {
    q: "Is the villa suitable for grandparents and small children?",
    a: "Yes. A private elevator connects all four floors, and the nearest beach, Avlaki, is about 3 minutes away by car. The estate is walled and gated, and used by one group at a time.",
  },
  {
    q: "Can a chef cook for the whole group?",
    a: "Yes. The concierge arranges a private chef for dinners only, half board or full board, and kosher and other dietary requirements on request. The dining table seats the full party, and catering is quoted separately.",
  },
  {
    q: "How do we check dates and rates?",
    a: "Send your dates and group size on WhatsApp or through the inquiry form. Rates are quoted by week and season and are not published on the site. Check-in is from 15:00 and check-out by 10:00; pets and indoor smoking are not allowed.",
  },
];

// How each group size sleeps at the villa. Every row is derived from the ROOMS
// and SPLITS data on /plan-a-group-stay; nothing here is new information.
const GROUP_SIZES = [
  { guests: "10", rooms: "Five bedrooms, two per room", detail: "Every room can be one of the five en-suite bedrooms." },
  { guests: "12", rooms: "Six bedrooms, two per room", detail: "Every room has its own bathroom: the five en suites, plus Bedroom IV with its private bathroom next door." },
  { guests: "14", rooms: "Seven bedrooms, two per room", detail: "As for 12, plus the separate apartment, which has its own entrance, kitchen and bathroom." },
  { guests: "16", rooms: "Eight bedrooms, two per room", detail: "As for 14, plus Bedroom A or B on the lower level." },
  { guests: "18", rooms: "All nine bedrooms, two per room", detail: "Bedrooms A and B share a bathroom. Nobody sleeps on a mattress." },
  { guests: "20 to 22", rooms: "All nine bedrooms, plus the attic lofts or the apartment lounge", detail: "Two to four people sleep on the loft floor mattresses or the temporary lounge beds, which suits groups that include children." },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQ.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: H1,
  description: DESC,
  datePublished: PUBLISHED,
  dateModified: MODIFIED,
  author: { "@type": "Organization", name: "Villa Lithos Porto Rafti", url: "https://www.villalithos.com" },
  publisher: { "@type": "Organization", name: "Villa Lithos Porto Rafti", logo: { "@type": "ImageObject", url: "https://www.villalithos.com/img/logo.webp" } },
  image: ["https://www.villalithos.com/img/hero.webp"],
  mainEntityOfPage: { "@type": "WebPage", "@id": URL },
  url: URL,
};

const s = {
  article: { maxWidth: 820, margin: "0 auto", padding: "60px 24px 80px", fontFamily: "var(--font-sans), sans-serif", color: "#333", lineHeight: 1.8 } as React.CSSProperties,
  h1: { fontFamily: "var(--font-serif), serif", fontSize: "2.4rem", color: "#2c2c2c", marginBottom: 16, lineHeight: 1.2 } as React.CSSProperties,
  meta: { color: "#888", fontSize: "0.92rem", marginBottom: 36, display: "block" } as React.CSSProperties,
  intro: { fontSize: "1.15rem", lineHeight: 1.7, marginBottom: 28, padding: "20px 24px", background: "#f8f6f1", borderLeft: "3px solid #7a8c6e", borderRadius: 4 } as React.CSSProperties,
  h2: { fontFamily: "var(--font-serif), serif", fontSize: "1.6rem", color: "#2c2c2c", marginTop: 48, marginBottom: 12 } as React.CSSProperties,
  h3: { fontFamily: "var(--font-serif), serif", fontSize: "1.25rem", color: "#2c2c2c", marginTop: 28, marginBottom: 10 } as React.CSSProperties,
  p: { marginBottom: 18, fontSize: "1.05rem" } as React.CSSProperties,
  ul: { marginBottom: 18, paddingLeft: 22 } as React.CSSProperties,
  li: { marginBottom: 8, fontSize: "1.05rem" } as React.CSSProperties,
  table: { width: "100%", borderCollapse: "collapse" as const, marginBottom: 22, fontSize: "0.97rem" } as React.CSSProperties,
  th: { textAlign: "left" as const, padding: "10px 12px", background: "#f0ede4", borderBottom: "2px solid #d8d3c4" } as React.CSSProperties,
  td: { padding: "10px 12px", borderBottom: "1px solid #e8e3d3" } as React.CSSProperties,
  source: { fontSize: "0.86rem", color: "#666", fontStyle: "italic" } as React.CSSProperties,
  cta: { display: "inline-block", background: "#7a8c6e", color: "#fff", padding: "14px 36px", borderRadius: 6, textDecoration: "none", fontWeight: 600, fontSize: "1.05rem", marginTop: 12 } as React.CSSProperties,
  ctaBox: { marginTop: 48, padding: "40px 32px", background: "#f8f6f1", borderRadius: 12, textAlign: "center" as const } as React.CSSProperties,
  ctaHeading: { fontFamily: "var(--font-serif), serif", fontSize: "1.5rem", color: "#2c2c2c", marginBottom: 12, marginTop: 0 } as React.CSSProperties,
  ctaText: { fontSize: "1.05rem", color: "#555", marginBottom: 24 } as React.CSSProperties,
  back: { display: "inline-block", marginTop: 32, color: "#7a8c6e", textDecoration: "none", fontSize: "0.97rem" } as React.CSSProperties,
  updated: { fontSize: "0.86rem", color: "#888", marginTop: 36, paddingTop: 14, borderTop: "1px solid #e8e3d3" } as React.CSSProperties,
  faqItem: { borderBottom: "1px solid #e8e3d3", padding: "14px 0" } as React.CSSProperties,
  faqQ: { fontWeight: 600, fontSize: "1.05rem", cursor: "pointer" } as React.CSSProperties,
  faqA: { marginTop: 8, fontSize: "1.02rem", color: "#444" } as React.CSSProperties,
  faqCta: { display: "inline-block", background: "#7a8c6e", color: "#fff", padding: "11px 24px", borderRadius: 6, textDecoration: "none", fontWeight: 600, fontSize: "0.98rem", marginTop: 18 } as React.CSSProperties,
};

export default function Page() {
  return (
    <article style={s.article}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />

      <h1 style={s.h1}>{H1}</h1>
      <span style={s.meta}>Last updated: December 2026 · 10 minute read · Villa Lithos Porto Rafti</span>

      <p style={s.intro}>
        Large villas in Greece that host 18 to 22 guests under one roof are uncommon. Most of the stock is concentrated on Mykonos and Santorini, with a smaller cluster on the Athens Riviera and an emerging set of properties in East Attica. This page is a practical map of the category for any group of that size, a multi-generational family, a group of friends, a milestone celebration or a corporate offsite, with capacity, location and price-band detail by region, and the facts about Villa Lithos, a privately owned nine-bedroom estate for up to 22 guests, 20 minutes from Athens airport.
      </p>

      <StayWithUs
        source="large-family-intro"
        kicker="Looking for a villa for 18 to 22?"
        lead="If your group is already sized, skip the comparison and ask about your dates."
        whatsappText="Hi, I'm reading your large family villas guide. We're a group of about 20 and would like to ask about availability at Villa Lithos."
        secondaryHref="/plan-a-group-stay"
        secondaryLabel="Rooms, beds and a sample schedule"
      />

      <h2 id="group-size" style={s.h2}>Villas in Greece for 10, 12, 14 or 20 Guests: How Each Group Size Sleeps at Villa Lithos</h2>
      <p style={s.p}>
        A villa listed for 22 can still be the right house for 10 or 12, because a smaller group gets more bathrooms and more privacy from the same rooms. This is how the nine bedrooms work out by group size, assuming two people per room. The estate is used by one group at a time, whatever its size.
      </p>
      <table style={s.table}>
        <thead>
          <tr><th style={s.th}>Guests</th><th style={s.th}>Rooms used</th><th style={s.th}>What it means</th></tr>
        </thead>
        <tbody>
          {GROUP_SIZES.map((g) => (
            <tr key={g.guests}><td style={s.td}>{g.guests}</td><td style={s.td}>{g.rooms}</td><td style={s.td}>{g.detail}</td></tr>
          ))}
        </tbody>
      </table>
      <p style={s.p}>
        If everyone needs a private room, the house suits eight to nine people, one per bedroom. The bed and bathroom of every room are listed on the <Link href="/plan-a-group-stay" style={{ color: "#7a8c6e" }}>group-stay planning page</Link>.
      </p>

      <h2 style={s.h2}>What Counts as a "Large Family Villa"</h2>
      <p style={s.p}>
        For this comparison, a large family villa is a single property, on a single estate, with at least 7 bedrooms and capacity for 18 or more guests sharing the rental. Properties that achieve their stated capacity by combining standalone units, two adjacent houses, or extensive sofa beds are excluded, since they do not deliver the single-household experience that family groups typically seek.
      </p>
      <p style={s.p}>
        The market for these properties tends to be concentrated. Most luxury villa platforms, including <a href="https://www.thethinkingtraveller.com/greece" target="_blank" rel="nofollow noopener">The Thinking Traveller</a>, <a href="https://www.oliverstravels.com/greece/" target="_blank" rel="nofollow noopener">Oliver&apos;s Travels</a>, and <a href="https://www.welcomebeyond.com/rentals/villa-rentals/greece" target="_blank" rel="nofollow noopener">Welcome Beyond</a>, list a small number of properties at the 18-plus capacity tier. The Cyclades dominate that small list, with a handful of Athens Riviera and Peloponnese options completing it.
      </p>

      <h2 style={s.h2}>Regional Map of Large Villas in Greece</h2>
      <h3 style={s.h3}>Mykonos</h3>
      <p style={s.p}>
        Per <a href="https://www.thethinkingtraveller.com/greece" target="_blank" rel="nofollow noopener" style={{ color: "#7a8c6e" }}>The Thinking Traveller</a> and <a href="https://www.welcomebeyond.com/rentals/villa-rentals/greece" target="_blank" rel="nofollow noopener" style={{ color: "#7a8c6e" }}>Welcome Beyond</a> inventory, Mykonos hosts the largest concentration of trophy villas in Greece. Properties in the 18-to-22 guest tier are typically architectural showcases on hillsides above Mykonos Town or in the southern peninsula. Weekly rental rates during the July to August peak typically run between 30,000 and 80,000 euros. The trade-off is well known, peak-season crowding, premium pricing on food and beach clubs, and limited airport proximity (the Mykonos airport is small with limited international connections).
      </p>
      <h3 style={s.h3}>Santorini</h3>
      <p style={s.p}>
        Santorini offers a smaller subset of large villas, since the cliff geography limits estate sizes. Properties at the 18-plus tier tend to occupy multiple terraces on the caldera or larger plots inland. Weekly peak rates frequently exceed 40,000 euros. The visual drama is unmatched, but practical considerations include the limited beach access, the difficulty of moving large groups along narrow caldera paths, and the airport's small capacity.
      </p>
      <h3 style={s.h3}>Crete</h3>
      <p style={s.p}>
        Crete has the largest land area and the broadest range of villa stock, including some properties at the 18-to-22 capacity tier near Chania, Elounda, and Heraklion. Rental rates are typically more accessible than the Cyclades, with weekly rates between 15,000 and 40,000 euros. The trade-off is travel time, multiple internal flights or a long ferry for guests arriving in Athens.
      </p>
      <h3 style={s.h3}>Athens Riviera and East Attica</h3>
      <p style={s.p}>
        According to <a href="https://www.bankofgreece.gr/en" target="_blank" rel="nofollow noopener" style={{ color: "#7a8c6e" }}>Bank of Greece tourism receipts data</a>, the Athens Riviera (running from Glyfada to Sounion) has a small but growing portfolio of large villas. East Attica, including Porto Rafti, has historically been overlooked by international platforms but is now the location of the largest privately rentable villa in the immediate Athens metropolitan area, <strong>Villa Lithos Porto Rafti</strong>. The proposition here is fundamentally different from the islands, airport proximity, lower per-guest cost, day-trip access to Athens, and a Greek-town setting without the resort overlay.
      </p>
      <h3 style={s.h3}>Peloponnese</h3>
      <p style={s.p}>
        The Peloponnese, particularly the Mani peninsula and the Costa Navarino area, hosts a handful of large villas at the high end of the design spectrum. The Mani villa stock includes the architecturally celebrated Villa Lithos in West Mani, featured in <a href="https://www.architizer.com/" target="_blank" rel="nofollow noopener">Architizer</a> and other design publications, distinct from Villa Lithos Porto Rafti. Travel time from Athens is significant, typically four to five hours by car, which suits longer stays.
      </p>

      <h2 style={s.h2}>A Comparison Table</h2>
      <table style={s.table}>
        <thead>
          <tr><th style={s.th}>Region</th><th style={s.th}>Typical capacity tier</th><th style={s.th}>Peak weekly rate (EUR)</th><th style={s.th}>Drive from Athens airport</th></tr>
        </thead>
        <tbody>
          <tr><td style={s.td}>Mykonos</td><td style={s.td}>14 to 22</td><td style={s.td}>30,000 to 80,000</td><td style={s.td}>Internal flight required</td></tr>
          <tr><td style={s.td}>Santorini</td><td style={s.td}>10 to 22</td><td style={s.td}>40,000 plus</td><td style={s.td}>Internal flight required</td></tr>
          <tr><td style={s.td}>Crete</td><td style={s.td}>12 to 22</td><td style={s.td}>15,000 to 40,000</td><td style={s.td}>Internal flight or 8 to 10 hour ferry</td></tr>
          <tr><td style={s.td}>Athens Riviera</td><td style={s.td}>12 to 18</td><td style={s.td}>20,000 to 50,000</td><td style={s.td}>30 to 45 minutes</td></tr>
          <tr><td style={s.td}>East Attica (Porto Rafti)</td><td style={s.td}>up to 22 (Villa Lithos)</td><td style={s.td}>Quoted directly, by week and season</td><td style={s.td}>~20 minutes</td></tr>
          <tr><td style={s.td}>Peloponnese (Mani, Costa Navarino)</td><td style={s.td}>10 to 22</td><td style={s.td}>20,000 to 50,000</td><td style={s.td}>3.5 to 5 hours</td></tr>
        </tbody>
      </table>
      <p style={s.source}>
        Regional rates are indicative ranges for peak-season July to August 2026, derived from publicly available rental listings on Booking.com, Airbnb, The Thinking Traveller, Oliver&apos;s Travels, and Welcome Beyond. Actual rates vary by villa, week, and party size. Villa Lithos rates are not published here: <Link href="/#inquiry" style={{ color: "#7a8c6e" }}>request a quote</Link> for your dates.
      </p>

      <h2 style={s.h2}>Mainland Attica or the Islands: Where a Large Private Villa Near Athens Wins</h2>
      <p style={s.p}>
        For a group of 18 to 22, the choice between a large private villa near Athens and an island villa is mostly a logistics decision. The table compares the two on the points that decide a group booking: how long the last leg takes, whether the group has to move as one through a ferry or a domestic flight, how private the estate actually is, and what capacity is available at the top of the range.
      </p>
      <table style={s.table}>
        <thead>
          <tr><th style={s.th}>Factor</th><th style={s.th}>Mainland Attica estate (Villa Lithos, Porto Rafti)</th><th style={s.th}>Cycladic island villa</th></tr>
        </thead>
        <tbody>
          <tr><td style={s.td}>Airport to villa</td><td style={s.td}>16 km, about 20 minutes by car from Athens International Airport</td><td style={s.td}>Domestic flight plus transfer, or a 2 to 5 hour ferry from Piraeus or Rafina, then a transfer</td></tr>
          <tr><td style={s.td}>Moving 20 people</td><td style={s.td}>Two or three vehicles from the airport; the group can arrive on different flights and still be at the villa the same hour</td><td style={s.td}>Everyone on the same ferry or flight; late arrivals wait for the next departure</td></tr>
          <tr><td style={s.td}>Capacity at the top of the range</td><td style={s.td}>22 guests in nine bedrooms on one estate, one kitchen, one dining table</td><td style={s.td}>Usually 14 to 18 in one house; larger groups split across two properties</td></tr>
          <tr><td style={s.td}>Estate privacy</td><td style={s.td}>5,000 m² walled and gated estate, pool, padel court, gym and sauna used by one group only</td><td style={s.td}>Varies; many large island villas share access roads or beaches with neighbours</td></tr>
          <tr><td style={s.td}>Ferry and inter-island costs</td><td style={s.td}>None; island day trips from Rafina are optional</td><td style={s.td}>Ferry or flight tickets for the whole group each way, plus port transfers</td></tr>
          <tr><td style={s.td}>Shoulder season (October to May)</td><td style={s.td}>Mild coast, pool heating on request (arranged in advance), everything open year round, 40 minutes from Athens for rainy-day plans</td><td style={s.td}>Many restaurants, shops and services close; ferries run less often</td></tr>
        </tbody>
      </table>
      <p style={s.source}>
        Ferry durations are typical scheduled crossings from Piraeus and Rafina to the central Cyclades as published by the operators; island capacity ranges reflect the largest listings on the aggregators cited above. Details of the estate are on the <Link href="/luxury-villa-porto-rafti" style={{ color: "#7a8c6e" }}>luxury villa rental in Porto Rafti</Link> page.
      </p>

      <h2 style={s.h2}>Decision Factors for Large Family Groups</h2>
      <h3 style={s.h3}>Airport proximity</h3>
      <p style={s.p}>
        With 20 guests, the airport transfer becomes a meaningful logistics exercise. For a Mykonos or Santorini stay, the group typically connects through Athens airport, then takes an internal flight. For mainland villas, the transfer is a direct drive. Villa Lithos Porto Rafti is approximately 20 minutes from Athens airport, the shortest transfer among the large-family options.
      </p>
      <h3 style={s.h3}>Accessibility for elderly guests and small children</h3>
      <p style={s.p}>
        Most island villas involve significant level changes, exterior steps, and limited or no elevator access. For multi-generational groups that include elderly grandparents or guests with reduced mobility, ground-floor suites and elevator access are critical. Villa Lithos has a private elevator across all four floors, which is uncommon for the price point and capacity tier.
      </p>
      <h3 style={s.h3}>Amenities for a 20-person group</h3>
      <p style={s.p}>
        Two living rooms are practical, not luxurious, when 20 guests share a villa. A single great room concentrates everyone in one space, which works for some occasions and not for others. Villa Lithos has two living rooms on separate levels, plus a wellness suite (gym, sauna) and a padel court. The dining table seats the full party, and the kitchen pantry is sized for catering by a private chef.
      </p>
      <h3 style={s.h3}>Cost per guest</h3>
      <p style={s.p}>
        At 22 guests, the per-guest cost is often the most useful metric. A 60,000 euro week on Mykonos becomes about 2,700 euros per guest, plus the cost of Mykonos meals, transfers, and beach clubs. A peak week at Villa Lithos Porto Rafti, quoted directly by week and season, lands materially below the Cycladic equivalents on a per-guest basis, before adding mainland restaurant prices and the option of in-villa private chef catering at materially lower rates.
      </p>

      <h2 style={s.h2}>The Use Cases for Large Family Villas</h2>
      <p style={s.p}>
        Three patterns recur. The multi-generational holiday brings together grandparents, adult children, and grandchildren for a week, with the villa as the gathering point and shared meals as the spine of the trip. The milestone celebration, a 60th birthday, a 25th anniversary, or a destination wedding for close family, uses the villa as both venue and accommodation. The corporate retreat brings a leadership team of 15 to 20 people for a working week, combining the working sessions with social cohesion-building.
      </p>
      <p style={s.p}>
        For each of these, the answer to "which villa" depends on the priorities. Mykonos delivers maximum brand recognition and party scene. Santorini delivers visual drama. Crete delivers space and value. The Athens Riviera and East Attica deliver access, both to the airport and to the cultural heritage of Athens, and a price point that materially lowers the per-guest cost.
      </p>

      <h2 style={s.h2}>Why Villa Lithos Porto Rafti Belongs on This List</h2>
      <p style={s.p}>
        Villa Lithos Porto Rafti is one of the rare properties in mainland Greece that combines genuine 22-guest capacity, a private elevator, a wellness suite, and a padel court on a 5,000 m² walled estate. The 16 km distance from Athens International Airport is roughly half the distance of the nearest comparable Athens Riviera property. The cost-per-guest at 22 occupants is well below the Cycladic equivalents.
      </p>
      <p style={s.p}>
        For multi-generational families, the elevator and ground-floor suites matter. For corporate retreats, the two living rooms, the workspace, and the meeting-friendly outdoor areas matter. For milestone celebrations, the dining capacity and the concierge team that can arrange private chefs, musicians, and themed experiences matter. Each of these features was a deliberate design choice for the property, not a happy accident.
      </p>

      <section data-lead-block="faq-large-family">
        <h2 id="faq" style={s.h2}>Questions Group Organisers Ask About Villa Lithos</h2>
        {FAQ.map((f) => (
          <details key={f.q} style={s.faqItem}>
            <summary style={s.faqQ}>{f.q}</summary>
            <p style={s.faqA}>{f.a}</p>
          </details>
        ))}
        <a href={WHATSAPP_FAQ} target="_blank" rel="noopener" style={s.faqCta}>Ask about your dates on WhatsApp</a>
      </section>

      <h2 style={s.h2}>Related Reading</h2>
      <ul style={s.ul}>
        <li style={s.li}><Link href="/luxury-villa-porto-rafti" style={{ color: "#7a8c6e" }}>Luxury Villa Rental in Porto Rafti, A 9-Bedroom Private Estate Near Athens</Link></li>
        <li style={s.li}><Link href="/villas-near-athens-airport" style={{ color: "#7a8c6e" }}>Large Private Villa Near Athens Airport: A 20-Minute Drive to Porto Rafti</Link></li>
        <li style={s.li}><Link href="/porto-rafti-vs-mykonos-vs-santorini" style={{ color: "#7a8c6e" }}>Porto Rafti vs Mykonos vs Santorini, 2026 Comparison</Link></li>
        <li style={s.li}><Link href="/articles/multi-generational-trip-greece" style={{ color: "#7a8c6e" }}>Planning a Multi-Generational Family Trip to Greece</Link></li>
        <li style={s.li}><Link href="/plan-a-group-stay" style={{ color: "#7a8c6e" }}>Group retreats in Greece for 10 to 22: rooms, beds and a sample schedule</Link></li>
      </ul>

      <div style={s.ctaBox}>
        <h2 style={s.ctaHeading}>Plan a Group Stay at Villa Lithos Porto Rafti</h2>
        <p style={s.ctaText}>9 bedrooms, 22-guest capacity, private elevator, two living rooms, and the shortest airport transfer of any large Greek villa.</p>
        <PageCta path="/large-family-villa-greece" style={s.cta} />
      </div>

      <p style={s.updated}>Last updated: 22 December 2026. Sources: <a href="https://www.thethinkingtraveller.com/greece" target="_blank" rel="nofollow noopener">The Thinking Traveller Greece</a>, <a href="https://www.oliverstravels.com/greece/" target="_blank" rel="nofollow noopener">Oliver&apos;s Travels Greece</a>, <a href="https://www.welcomebeyond.com/rentals/villa-rentals/greece" target="_blank" rel="nofollow noopener">Welcome Beyond Greece</a>, <a href="https://www.architizer.com/" target="_blank" rel="nofollow noopener">Architizer</a>, public listings on Booking.com and Airbnb.</p>

      <Link href="/" style={s.back}>&larr; Back to Villa Lithos home</Link>
    </article>
  );
}
