import Link from "next/link";

const stationeryItems = [
  {
    src: "/assets/Folder Mockup.png",
    alt: "Roots Three branded folder and presentation materials",
    label: "Presentation folder",
  },
  {
    src: "/assets/A4 envelop.png",
    alt: "Roots Three A4 envelope",
    label: "A4 envelope",
  },
  {
    src: "/assets/roots 3 stamp.png",
    alt: "Roots Three official stamp",
    label: "Corporate stamp",
  },
  {
    src: "/assets/Business card.png",
    alt: "Roots Three business card",
    label: "Business card",
  },
  {
    src: "/assets/Stationary Mockup_2.png",
    alt: "Roots Three stationery set",
    label: "Stationery set",
  },
  {
    src: "/assets/Stationary Mockup_3.png",
    alt: "Roots Three letterhead and document folder",
    label: "Letterhead & folder",
  },
  {
    src: "/assets/Stationary Mockup_6.png",
    alt: "Roots Three stationery mockup",
    label: "Stationery mockup",
  },
  {
    src: "/assets/Glossy_A4_Paper_Mockup_6.png",
    alt: "Roots Three A4 paper mockup",
    label: "A4 paper",
  },
];

const accessoryItems = [
  {
    src: "/assets/Gear suit.png",
    alt: "Roots Three branded gear suit",
    label: "Gear suit",
  },
  {
    src: "/assets/Uniform.png",
    alt: "Roots Three branded uniform",
    label: "Uniform",
  },
  {
    src: "/assets/Watter Bottle.png",
    alt: "Roots Three branded water bottle",
    label: "Water bottle",
  },
  {
    src: "/assets/USB Drive.png",
    alt: "Roots Three branded USB drive",
    label: "USB drive",
  },
  {
    src: "/assets/Lanyard Mockup.png",
    alt: "Roots Three branded lanyard",
    label: "Lanyard",
  },
  {
    src: "/assets/Tool box.png",
    alt: "Roots Three branded tool box",
    label: "Tool box",
  },
  {
    src: "/assets/Smart Watch.png",
    alt: "Roots Three branded smart watch",
    label: "Smart watch",
  },
  {
    src: "/assets/Smart Watch 02.png",
    alt: "Roots Three branded smart watch variant",
    label: "Smart watch 02",
  },
];

export default function StationerySection() {
  return (
    <section className="panel" id="stationery">
      <div className="panel-heading">
        <span className="eyebrow">Corporate identity</span>
        <h1>Stationery.</h1>
        <p className="intro">
          A unified identity across corporate documents, employee
          identification, presentation materials and branded accessories.
        </p>
      </div>

      <div className="section-copy">
        <h2>Corporate stationery.</h2>
        <p className="intro">
          Every printed touchpoint — folders, envelopes, letterheads, business
          cards and stamps — follows the same layout grid, colour system and
          typographic hierarchy defined in the brand manual.
        </p>
      </div>
      <div
        className="asset-grid"
        style={{
          gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
          gap: "18px",
        }}
      >
        {stationeryItems.map(({ src, alt, label }) => (
          <figure key={src} className="artwork">
            <img src={src} alt={alt} loading="lazy" />
            <figcaption>
              <strong>{label}</strong>
            </figcaption>
          </figure>
        ))}
      </div>

      <div className="section-copy">
        <h2>Branded accessories.</h2>
        <p className="intro">
          From workwear to daily-carry items, every accessory carries the Roots
          Three identity consistently — using the brand colours, logo lockup and
          pattern system.
        </p>
      </div>
      <div
        className="asset-grid"
        style={{
          gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
          gap: "18px",
        }}
      >
        {accessoryItems.map(({ src, alt, label }) => (
          <figure key={src} className="artwork">
            <img src={src} alt={alt} loading="lazy" />
            <figcaption>
              <strong>{label}</strong>
            </figcaption>
          </figure>
        ))}
      </div>

      <div className="section-copy">
        <h2>Employee identification.</h2>
        <p className="intro">
          The manual specifies a vertical CR80 card (85.60 × 53.98 mm), with PVC
          and RFID/NFC access capabilities. The design pairs a white front with
          navy header and footer, and a navy reverse with the circular pattern.
        </p>
      </div>
      <div
        className="asset-grid"
        style={{
          gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
          gap: "18px",
        }}
      >
        <figure className="artwork">
          <img
            src="/assets/ID Badge Mockup 1.png"
            alt="Roots Three employee ID badge"
            loading="lazy"
          />
          <figcaption>
            <strong>Employee ID badge</strong>
          </figcaption>
        </figure>
        <figure className="artwork">
          <img
            src="/assets/Stationary Mockup_bluepng.png"
            alt="Roots Three stationery blue variant"
            loading="lazy"
          />
          <figcaption>
            <strong>Stationery — blue variant</strong>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
