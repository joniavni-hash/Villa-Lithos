import { Metadata } from "next";
import Link from "next/link";
import PageCta from "@/components/PageCta";

export const metadata: Metadata = {
  title: {
    absolute: "Passover in Greece 2026: Why Israeli Families Choose Villa Lithos in Porto Rafti",
  },
  description:
    "Planning a Passover holiday in Greece 2026? Villa Lithos in Porto Rafti offers complete privacy, a private pool, sea views, and just 20 minutes from Athens Airport. Perfect for Israeli families.",
  keywords: [
    "pesach greece 2026",
    "passover holiday greece 2026",
    "israeli families greece passover",
    "villa lithos pesach",
    "porto rafti israeli families",
    "greece family villa passover",
    "pesach vacation greece villa",
    "porto rafti villa 2026",
    "villa greece passover booking",
    "athens riviera israeli tourists",
    "private villa greece passover",
    "pesach break greece 2026",
  ],
  openGraph: {
    type: "article",
    title: "Passover in Greece 2026: Why Israeli Families Choose Villa Lithos in Porto Rafti",
    description:
      "Villa Lithos in Porto Rafti: the ideal Passover 2026 holiday for Israeli families. Private villa, private pool, 20 minutes from Athens Airport.",
  },
  alternates: {
    canonical: "https://www.villalithos.com/articles/pesach-greece-2026-villa-lithos",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "Passover in Greece 2026: Why Israeli Families Choose Villa Lithos in Porto Rafti",
  datePublished: "2026-03-02",
  author: { "@type": "Organization", name: "Villa Lithos" },
  url: "https://www.villalithos.com/articles/pesach-greece-2026-villa-lithos",
};

const s = {
  article: {
    maxWidth: 780,
    margin: "0 auto",
    padding: "60px 24px 80px",
    fontFamily: "var(--font-sans), sans-serif",
    color: "#333",
    lineHeight: 1.8,
  } as React.CSSProperties,
  h1: {
    fontFamily: "var(--font-serif), serif",
    fontSize: "2.4rem",
    color: "#2c2c2c",
    marginBottom: 16,
    lineHeight: 1.2,
  } as React.CSSProperties,
  date: {
    color: "#888",
    fontSize: "0.95rem",
    marginBottom: 40,
    display: "block",
  } as React.CSSProperties,
  h2: {
    fontFamily: "var(--font-serif), serif",
    fontSize: "1.6rem",
    color: "#2c2c2c",
    marginTop: 48,
    marginBottom: 12,
  } as React.CSSProperties,
  p: { marginBottom: 20, fontSize: "1.07rem" } as React.CSSProperties,
  cta: {
    display: "inline-block",
    background: "#7a8c6e",
    color: "#fff",
    padding: "14px 36px",
    borderRadius: 6,
    textDecoration: "none",
    fontWeight: 600,
    fontSize: "1.05rem",
    marginTop: 12,
  } as React.CSSProperties,
  ctaBox: { marginTop: 48, padding: "40px 32px", background: "#f8f6f1", borderRadius: 12, textAlign: "center" } as React.CSSProperties,
  ctaHeading: { fontFamily: "var(--font-serif), serif", fontSize: "1.5rem", color: "#2c2c2c", marginBottom: 12, marginTop: 0 } as React.CSSProperties,
  ctaText: { fontSize: "1.05rem", color: "#555", marginBottom: 24 } as React.CSSProperties,
  back: {
    display: "inline-block",
    marginTop: 32,
    color: "#7a8c6e",
    textDecoration: "none",
    fontSize: "0.97rem",
  } as React.CSSProperties,
};

export default function Article() {
  return (
    <article style={s.article}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <h1 style={s.h1}>Passover in Greece 2026: Why Israeli Families Choose Villa Lithos in Porto Rafti</h1>
      <span style={s.date}>March 2026 | Israeli Families</span>

      <p style={s.p}>For Israeli families, the Passover holiday is one of the most anticipated travel windows of the year. Two weeks of school holidays, the whole extended family in one place, and a genuine need for space, warmth, and a change of scenery. Greece has consistently ranked among the top three outbound destinations for Israeli travellers, according to the <a href="https://www.cbs.gov.il/" target="_blank" rel="nofollow noopener" style={{ color: "#7a8c6e" }}>Israel Central Bureau of Statistics</a>, and for good reason: the flight from Tel Aviv is short, the culture is welcoming, the food is fresh, and the sea is as beautiful as anywhere in the Mediterranean. But where you stay makes all the difference. Villa Lithos in Porto Rafti has become a quiet favourite among Israeli families who want to do Passover properly, on their own terms, in their own space.</p>

      <h2 style={s.h2}>Why Greece for Passover?</h2>
      <p style={s.p}>According to <a href="https://www.aia.gr/" target="_blank" rel="nofollow noopener" style={{ color: "#7a8c6e" }}>Athens International Airport</a> traffic data, the Tel Aviv to Athens route is one of the busiest international corridors serving the airport, with daily direct flights operated by both El Al and Aegean Airlines and flight times of approximately three and a half hours. This makes Greece one of the most logistically straightforward destinations for Israeli families with young children. You do not lose half a day to airport connections, and you do not arrive exhausted. The Passover school holiday window in 2026 begins in early April, when, per the <a href="https://www.visitgreece.gr/" target="_blank" rel="nofollow noopener" style={{ color: "#7a8c6e" }}>Greek National Tourism Organisation (EOT)</a>, mainland Attica enters its shoulder season: the weather is already warm, the sea is beginning to wake up after winter, and the beaches are almost entirely free of the summer crowds.</p>

      <h2 style={s.h2}>Porto Rafti: Twenty Minutes from the Airport</h2>
      <p style={s.p}>Most Israeli tourists who visit Greece head to Athens, Santorini, or Mykonos. Porto Rafti, a quiet coastal town on the eastern shore of Attica, is far less well known internationally, which is precisely what makes it so appealing to families who know it. The town is 16 kilometres from Athens International Airport, reachable in 20 minutes by car. There is no ferry, no connection flight, and no long transfer. You land, you drive a short distance, and you are at the villa. For families with young children or grandparents travelling with the group, this ease of arrival is not a small thing.</p>

      <h2 style={s.h2}>A Villa That Fits the Whole Family</h2>
      <p style={s.p}>Villa Lithos sleeps up to 22 guests across nine bedrooms and 8.5 bathrooms on a 5,000 m² private estate, which means it works for a single family, an extended multi-generational group, or two families travelling together. The communal spaces are generous: a large indoor dining area for a proper holiday meal, a fully equipped kitchen where you can prepare what you need, outdoor terraces with sea views, and a private pool. For Passover specifically, the ability to cook in your own kitchen and eat at your own table as a family is important. You are not negotiating with a hotel restaurant or adapting to someone else's schedule. The villa is yours entirely, and you set the rhythm of each day.</p>

      <h2 style={s.h2}>April at Villa Lithos: What to Expect</h2>
      <p style={s.p}>April in Porto Rafti is mild and sunny. The <a href="https://www.hnms.gr/emy/en/" target="_blank" rel="nofollow noopener" style={{ color: "#7a8c6e" }}>Hellenic National Meteorological Service (HNMS)</a> records average April daytime temperatures of 18 to 22 degrees Celsius for the wider Attica region, with very little rain. The sea temperature in April is around 17 degrees, cool enough to be refreshing on a warm afternoon but not the warmest swimming of the year. Families with children who want to swim will find the sea pleasant if they acclimatise gradually. The villa pool can be heated on request, arranged in advance, for those who prefer warmer water. The landscape is at its greenest in spring, the wildflowers are in bloom across the hillsides, and the tavernas are open without yet being busy. It is arguably the most beautiful month to be in Greece.</p>

      <h2 style={s.h2}>Beaches and Outdoor Time</h2>
      <p style={s.p}>The beaches around Porto Rafti Bay are within easy walking distance of Villa Lithos. In April, you will have the beach almost to yourselves. The bay is naturally sheltered and the water is clear. Older children can snorkel around the rocky headlands. Younger children enjoy the shallow sandy entry. The combination of a private pool at the villa and a beach a short walk away means that families with different preferences can all get what they want without anyone having to compromise.</p>

      <h2 style={s.h2}>Day Trips Worth Planning</h2>
      <p style={s.p}>Porto Rafti's location in Attica makes it an ideal base for day trips that will stay in your family's memory for a long time. The Temple of Poseidon at Cape Sounion, perched dramatically above the sea at the southern tip of Attica, is 45 minutes away and listed by the <a href="https://www.culture.gov.gr/en/" target="_blank" rel="nofollow noopener" style={{ color: "#7a8c6e" }}>Hellenic Ministry of Culture</a> among the most significant archaeological sites in the country. Athens is 40 minutes by car, and spending a day at the Acropolis and Acropolis Museum with children who are old enough to appreciate history is genuinely worthwhile. The ancient site of Brauron, dedicated to Artemis and filled with artefacts relating to children and young women in antiquity, is 15 minutes away and often empty. Marathon is 20 minutes. You have a full cultural programme available without ever needing to rush.</p>

      <h2 style={s.h2}>The Israeli Community in Greece</h2>
      <p style={s.p}>Greece has a significant and historically rooted Jewish community. The <a href="https://www.jewishmuseum.gr/en/" target="_blank" rel="nofollow noopener" style={{ color: "#7a8c6e" }}>Jewish Museum of Greece</a> in Athens, particularly relevant for families who want to connect with that history, documents the Romaniote and Sephardic communities that lived in Greece for over two thousand years, especially in Thessaloniki, which before World War II was home to one of the largest Jewish communities in Europe. Beyond the historical dimension, Israeli visitors will find that Athens in particular is very welcoming and that Hebrew is widely understood in tourist areas. The food culture in Greece, built on fresh vegetables, fish, olive oil, and legumes, aligns naturally with many Israeli tastes, and the local markets offer ingredients that any family cook will be happy to work with.</p>

      <h2 style={s.h2}>Booking for Passover 2026</h2>
      <p style={s.p}>Passover 2026 begins on the evening of April 1st and the school holiday window extends through mid-April. If you are planning to travel during this period, the time to enquire is now. Villa Lithos receives interest from multiple families for the holiday window each year, and availability for the prime Passover weeks is limited to whoever reaches out first. A deposit secures your dates. Everything else can be arranged closer to the time. Get in touch through the contact form and we will confirm availability and answer any questions you have about the villa, the area, and how to make the most of a Passover holiday in Porto Rafti.</p>

      <div style={s.ctaBox}>
          <h2 style={s.ctaHeading}>Celebrate Passover at Villa Lithos</h2>
          <p style={s.ctaText}>A private luxury villa near Athens, perfect for your family Pesach getaway. Reach out to check availability for spring 2026.</p>
          <PageCta path="/articles/pesach-greece-2026-villa-lithos" style={s.cta} />
        </div>
        <Link href="/articles" style={s.back}>&larr; Back to Articles</Link>
    
      <h2 style={{ fontFamily: "var(--font-serif), 'DM Serif Display', serif", fontSize: "1.6rem", color: "#2c2c2c", marginTop: 48, marginBottom: 12 }}>Sources and Further Reading</h2>
      <ul style={{ marginBottom: 18, paddingLeft: 22 }}>
        <li style={{ marginBottom: 8, fontSize: "1.05rem" }}><a href="https://www.aia.gr/" target="_blank" rel="nofollow noopener" style={{ color: "#7a8c6e" }}>Athens International Airport (AIA)</a>: Official airport traffic, route, and arrivals data</li>
        <li style={{ marginBottom: 8, fontSize: "1.05rem" }}><a href="https://www.visitgreece.gr/" target="_blank" rel="nofollow noopener" style={{ color: "#7a8c6e" }}>Greek National Tourism Organisation (EOT / Visit Greece)</a>: Official tourism information for Greece</li>
        <li style={{ marginBottom: 8, fontSize: "1.05rem" }}><a href="https://www.hnms.gr/emy/en/" target="_blank" rel="nofollow noopener" style={{ color: "#7a8c6e" }}>Hellenic National Meteorological Service (HNMS)</a>: Official climate and weather data for Attica</li>
        <li style={{ marginBottom: 8, fontSize: "1.05rem" }}><a href="https://www.culture.gov.gr/en/" target="_blank" rel="nofollow noopener" style={{ color: "#7a8c6e" }}>Hellenic Ministry of Culture and Sports</a>: Official register of archaeological sites including Cape Sounion, Brauron, Marathon, and the Acropolis</li>
        <li style={{ marginBottom: 8, fontSize: "1.05rem" }}><a href="https://www.jewishmuseum.gr/en/" target="_blank" rel="nofollow noopener" style={{ color: "#7a8c6e" }}>Jewish Museum of Greece</a>: Documentation of Romaniote and Sephardic Jewish heritage in Greece</li>
        <li style={{ marginBottom: 8, fontSize: "1.05rem" }}><a href="https://www.cbs.gov.il/en/Pages/default.aspx" target="_blank" rel="nofollow noopener" style={{ color: "#7a8c6e" }}>Israel Central Bureau of Statistics (CBS)</a>: Israeli outbound tourism data including destination rankings</li>
        <li style={{ marginBottom: 8, fontSize: "1.05rem" }}><a href="https://www.elal.com/en/PassengerInformation" target="_blank" rel="nofollow noopener" style={{ color: "#7a8c6e" }}>El Al Passenger Information</a>: Flight information from Tel Aviv to Athens</li>
      </ul>

      <p style={{ fontSize: "0.86rem", color: "#888", marginTop: 36, paddingTop: 14, borderTop: "1px solid #e8e3d3" }}>Last updated: 26 May 2026. All external sources opened in a new tab with rel=&quot;nofollow noopener&quot;.</p>

    </article>
  );
}
