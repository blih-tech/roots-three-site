import Image from "next/image";

const SIZES =
  "(max-width: 680px) calc(50vw - 20px), (max-width: 950px) calc(50vw - 30px), 320px";

// Each entry is one named item. Multiple src = multiple mockup variations shown together.
const corporate = [
  {
    label: "Business card",
    images: [
      { src: "/assets/Business card.png", alt: "Roots Three business card" },
    ],
  },
  {
    label: "Letterhead",
    images: [
      {
        src: "/assets/Stationary Mockup_2.png",
        alt: "Roots Three stationery set",
      },
      {
        src: "/assets/Stationary Mockup_6.png",
        alt: "Roots Three stationery mockup",
      },
      {
        src: "/assets/Stationary Mockup_bluepng.png",
        alt: "Roots Three stationery — blue",
      },
    ],
  },
  {
    label: "Envelope",
    images: [
      { src: "/assets/A4 envelop.png", alt: "Roots Three branded envelope" },
    ],
  },
  {
    label: "Folder box",
    images: [
      {
        src: "/assets/Folder Mockup.png",
        alt: "Roots Three branded folder and presentation box",
      },
    ],
  },
  {
    label: "Stamp",
    images: [
      { src: "/assets/roots 3 stamp.png", alt: "Roots Three official stamp" },
    ],
  },
];

const marketing = [
  {
    label: "Social media designs",
    images: [
      {
        src: "/assets/Social Media Posts.png",
        alt: "Roots Three social media campaign designs",
      },
      {
        src: "/assets/Artboard 1.png",
        alt: "Roots Three social media profile design",
      },
      {
        src: "/assets/Glossy_A4_Paper_Mockup_6.png",
        alt: "Roots Three A4 letterhead",
      },
    ],
  },
  {
    label: "Backdrop wall",
    images: [
      {
        src: "/assets/Backdrop banner new blue.png",
        alt: "Roots Three branded poster — blue",
      },
      {
        src: "/assets/Backdrop banner red_.png",
        alt: "Roots Three branded poster — red",
      },
    ],
  },
];

const accessories = [
  {
    label: "T-shirts",
    images: [
      {
        src: "/assets/Uniform.png",
        alt: "Roots Three branded T-shirt and uniform",
      },
    ],
  },
  {
    label: "Water bottles",
    images: [
      {
        src: "/assets/Watter Bottle.png",
        alt: "Roots Three branded water bottle",
      },
    ],
  },
  {
    label: "Smartwatches",
    images: [
      { src: "/assets/Smart Watch.png", alt: "Roots Three branded smartwatch" },
      {
        src: "/assets/Smart Watch 02.png",
        alt: "Roots Three branded smartwatch — variant 02",
      },
    ],
  },
  {
    label: "ID badges",
    images: [
      {
        src: "/assets/ID Badge Mockup 1.png",
        alt: "Roots Three employee ID badge",
      },
    ],
  },
  {
    label: "Lanyards",
    images: [
      { src: "/assets/Lanyard Mockup.png", alt: "Roots Three branded lanyard" },
    ],
  },
  {
    label: "Flash drives",
    images: [
      { src: "/assets/USB Drive.png", alt: "Roots Three branded flash drive" },
    ],
  },
  {
    label: "Toolbox",
    images: [
      { src: "/assets/Tool box.png", alt: "Roots Three branded toolbox" },
    ],
  },
  {
    label: "Gear suit",
    images: [
      { src: "/assets/Gear suit.png", alt: "Roots Three branded gear suit" },
    ],
  },
  {
    label: "NFC card",
    images: [
      { src: "/assets/Stationary Mockup_3.png", alt: "Roots Three letterhead" },
    ],
  },
];

function ItemGroup({ label, images }) {
  return (
    <div style={{ display: "contents" }}>
      {images.map(({ src, alt }, i) => (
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
            {images.length > 1 && <span>0{i + 1}</span>}
          </figcaption>
        </figure>
      ))}
    </div>
  );
}

function AssetGrid({ groups }) {
  return (
    <div
      className="asset-grid"
      style={{
        gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
        gap: "18px",
      }}
    >
      {groups.map((group) => (
        <ItemGroup key={group.label} {...group} />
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
          A unified identity across corporate documents, marketing collaterals
          and branded accessories — all built on the same colour system,
          typographic hierarchy and logo standards.
        </p>
      </div>

      <div className="section-copy">
        <h2>Corporate stationery.</h2>
        <p className="intro">
          Business cards, letterheads, envelopes, folder boxes and stamps all
          follow the same layout grid and visual language defined in the brand
          manual.
        </p>
      </div>
      <AssetGrid groups={corporate} />

      <div className="section-copy">
        <h2>Marketing collaterals.</h2>
        <p className="intro">
          Social media designs and poster artwork built on the brand's colour
          palette, typefaces and graphic system for consistent campaign
          communications.
        </p>
      </div>
      <AssetGrid groups={marketing} />

      <div className="section-copy">
        <h2>Brand accessories.</h2>
        <p className="intro">
          Every accessory — from workwear to daily-carry items — carries the
          Roots Three identity consistently through the brand colours, logo
          lockup and pattern system.
        </p>
      </div>
      <AssetGrid groups={accessories} />
    </section>
  );
}
