import Link from "next/link";
import Image from "next/image";

const SIZES =
  "(max-width: 680px) calc(50vw - 20px), (max-width: 950px) calc(50vw - 30px), 320px";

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

const idItems = [
  {
    src: "/assets/ID Badge Mockup 1.png",
    alt: "Roots Three employee ID badge",
    label: "Employee ID badge",
  },
  {
    src: "/assets/Stationary Mockup_bluepng.png",
    alt: "Roots Three stationery blue variant",
    label: "Stationery — blue variant",
  },
];

function AssetGrid({ items }) {
  return (
    <div
      className="asset-grid"
      style={{
        gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
        gap: "18px",
      }}
    >
      {items.map(({ src, alt, label }) => (
        <figure key={src} className="artwork">
          <Image
            src={src}
            alt={alt}
            width={800}
            height={600}
            style={{ width: "100%", height: "auto" }}
            sizes={SIZES}
            quality={85}
          />
          <figcaption>
            <strong>{label}</strong>
          </figcaption>
        </figure>
      ))}
    </div>
  );
}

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
      <AssetGrid items={stationeryItems} />

      <div className="section-copy">
        <h2>Branded accessories.</h2>
        <p className="intro">
          From workwear to daily-carry items, every accessory carries the Roots
          Three identity consistently — using the brand colours, logo lockup and
          pattern system.
        </p>
      </div>
      <AssetGrid items={accessoryItems} />

      <div className="section-copy">
        <h2>Employee identification.</h2>
        <p className="intro">
          The manual specifies a vertical CR80 card (85.60 × 53.98 mm), with PVC
          and RFID/NFC access capabilities. The design pairs a white front with
          navy header and footer, and a navy reverse with the circular pattern.
        </p>
      </div>
      <AssetGrid items={idItems} />
    </section>
  );
}
