import type { Metadata } from "next";
import Link from "next/link";
import { LoopingVideo } from "../components/LoopingVideo";
import { ORIGEN_HEADER_WORDMARK_BLACK_ASSET } from "../lib/brand";
import { ORIGEN_MAPS_URL, PUBLIC_SITE_URL } from "../lib/public-retreat-content";
import "./rooted-tribe.css";

const tribeUrl = "https://therootedtribe.org/";
const pageUrl = `${PUBLIC_SITE_URL}/the-rooted-tribe`;
const title = "The Rooted Tribe Residency in Cantabria | 12–19 April 2027";
const description = "A week at Origen Liencres for coming together and feeling at home with like-minded people. 12–19 April 2027 · €80 per night, food included.";
const houseImage = "/origen-rebros-house-exterior.avif";
const origenVideo = "/origen-home-video.mp4";
const coastPhoto = "/rooted-tribe-los-urros-liencres.jpg";
const coastPhotoSource = "https://commons.wikimedia.org/wiki/File:Los_Urros_de_Liencres.jpg";
const coastPhotoLicense = "https://creativecommons.org/licenses/by-sa/3.0/es/deed.en";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: pageUrl },
  openGraph: {
    type: "website",
    url: pageUrl,
    title,
    description,
    locale: "en_GB",
    siteName: "Origen Liencres",
    images: [{ url: houseImage, width: 1440, height: 1080, alt: "The house and garden at Origen Liencres" }],
  },
  twitter: { card: "summary_large_image", title, description, images: [houseImage] },
};

const week = [
  { title: "Dance", detail: "Ecstatic dance and contact improvisation." },
  { title: "Cacao everywhere", detail: "A cup to share whenever the moment calls for it." },
  { title: "Intentional gatherings", detail: "Time to listen, connect and be together." },
  { title: "Silliness", detail: "Because not everything needs to make sense." },
  { title: "Bathtubs under the stars", detail: "A slower way to end the day." },
  { title: "The tipi", detail: "Another place to gather." },
  { title: "Mastermind & co-creations", detail: "Bring an idea, a question or something you want to make together." },
] as const;

const event = {
  "@context": "https://schema.org",
  "@type": "Event",
  "@id": `${pageUrl}#residency`,
  name: "The Rooted Tribe at Origen Liencres",
  url: pageUrl,
  description,
  startDate: "2027-04-12",
  endDate: "2027-04-19",
  eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
  eventStatus: "https://schema.org/EventScheduled",
  inLanguage: "en",
  image: [`${PUBLIC_SITE_URL}${houseImage}`],
  location: { "@id": `${PUBLIC_SITE_URL}/#retreat-space` },
};

export default function RootedTribeResidencyPage() {
  return (
    <main className="rooted-residency" lang="en">
      <header className="rooted-header rooted-wrap">
        <Link href="/" aria-label="Origen Liencres home">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={ORIGEN_HEADER_WORDMARK_BLACK_ASSET} width={2098} height={750} alt="Origen" />
        </Link>
        <p>Origen Liencres · Cantabria, Spain</p>
      </header>

      <section className="rooted-hero rooted-wrap" aria-labelledby="rooted-title">
        <div className="rooted-hero-copy">
          <p className="rooted-kicker">A residency at Origen · April 2027</p>
          <h1 id="rooted-title">The Rooted Tribe</h1>
          <p className="rooted-lead">A week for coming together and feeling at home with like-minded people.</p>
          <dl className="rooted-facts">
            <div><dt>When</dt><dd><time dateTime="2027-04-12">12</time>–<time dateTime="2027-04-19">19 April 2027</time></dd></div>
            <div><dt>Where</dt><dd>Origen Liencres, Cantabria</dd></div>
            <div><dt>Price</dt><dd>€80 per night <span>Food included</span></dd></div>
          </dl>
          <a className="rooted-button" href={tribeUrl}>Visit The Rooted Tribe</a>
        </div>
        <figure className="rooted-hero-video">
          <LoopingVideo aria-label="A glimpse of Origen Liencres" src={origenVideo} poster="/origen-home-video-poster.jpg" width={720} height={1280}>
            <a href={origenVideo}>Open the Origen video</a>
          </LoopingVideo>
          <figcaption>A glimpse of Origen · Liencres</figcaption>
        </figure>
      </section>

      <section className="rooted-week rooted-wrap" aria-labelledby="rooted-week-title">
        <div>
          <p className="rooted-kicker">The week</p>
          <h2 id="rooted-week-title">Move, gather, make things together.</h2>
        </div>
        <ul className="rooted-programme">
          {week.map(({ title: activity, detail }) => (
            <li key={activity}><h3>{activity}</h3><p>{detail}</p></li>
          ))}
        </ul>
      </section>

      <section className="rooted-outings rooted-wrap" aria-labelledby="rooted-outings-title">
        <figure>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={coastPhoto} alt="Los Urros de Liencres, rocky islets off the cliffs of Costa Quebrada" width={1280} height={891} loading="lazy" decoding="async" />
          <figcaption>
            Los Urros de Liencres · Costa Quebrada
            <small>Photo: <a href={coastPhotoSource}>Quenoteam</a> · <a href={coastPhotoLicense}>CC BY-SA 3.0 ES</a> · resized</small>
          </figcaption>
        </figure>
        <div>
          <p className="rooted-kicker">Optional</p>
          <h2 id="rooted-outings-title">Out into Cantabria.</h2>
          <ul>
            <li>Oceanfront excursions</li>
            <li>Forest outings</li>
            <li>City excursions</li>
            <li>Sauna in the mountains <span>€25 extra</span></li>
          </ul>
        </div>
      </section>

      <footer className="rooted-footer rooted-wrap">
        <div><p className="rooted-kicker">12–19 April 2027</p><p>Origen Liencres, Costa Quebrada</p></div>
        <nav aria-label="Residency links">
          <a href={ORIGEN_MAPS_URL}>Find Origen on Google Maps</a>
          <Link href="/residencies">Explore Origen residencies</Link>
          <Link href="/">Back to Origen</Link>
        </nav>
      </footer>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(event).replace(/</g, "\\u003c") }} />
    </main>
  );
}
