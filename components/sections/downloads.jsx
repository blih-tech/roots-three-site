"use client";
import { useState } from "react";
import Image from "next/image";

const categories = [
  {
    id: "logos",
    label: "Logos",
    zipName: "Roots-Three-Logos.zip",
    files: [
      {
        src: "/assets/Logos/R3 Logo_Short Form_White BG.png",
        name: "R3-white-bg.png",
        label: "Icon logo — white",
        ext: "PNG",
      },
      {
        src: "/assets/Logos/R3 Logo_Short Form_White BG copy.png",
        name: "R3-white-bg-2.png",
        label: "Icon logo — white 02",
        ext: "PNG",
      },
      {
        src: "/assets/Logos/R3 Logo_Short Form_White BG copy 2.png",
        name: "R3-white-bg-3.png",
        label: "Icon logo — white 03",
        ext: "PNG",
      },
      {
        src: "/assets/Logos/R3 Logo_Short Form_White BG_1.png",
        name: "R3-white-bg-4.png",
        label: "Icon logo — white 04",
        ext: "PNG",
      },
      {
        src: "/assets/Logos/R3 Logo_Short Form_Black BG.png",
        name: "R3-black-bg.png",
        label: "Icon logo — black",
        ext: "PNG",
      },
      {
        src: "/assets/Logos/R3 Logo_Short Form_Black BG copy.png",
        name: "R3-black-bg-2.png",
        label: "Icon logo — black 02",
        ext: "PNG",
      },
      {
        src: "/assets/Logos/R3 Logo_Short Form_Navy Blue BG.png",
        name: "R3-navy-bg.png",
        label: "Icon logo — navy",
        ext: "PNG",
      },
      {
        src: "/assets/Logos/R3 Logo_Short Form_Navy Blue BG copy.png",
        name: "R3-navy-bg-2.png",
        label: "Icon logo — navy 02",
        ext: "PNG",
      },
      {
        src: "/assets/Logos/R3 Logo_Short Form_Red orange BG.png",
        name: "R3-red-orange-bg.png",
        label: "Icon logo — red-orange",
        ext: "PNG",
      },
      {
        src: "/assets/Logos/R3 Logo_Short Form_Red orange BG copy.png",
        name: "R3-red-orange-bg-2.png",
        label: "Icon logo — red-orange 02",
        ext: "PNG",
      },
    ],
  },
  {
    id: "stationery",
    label: "Stationery",
    zipName: "Roots-Three-Stationery.zip",
    files: [
      {
        src: "/assets/Stationary/Business card.png",
        name: "business-card.png",
        label: "Business card",
        ext: "PNG",
      },
      {
        src: "/assets/Stationary/A4 envelop.png",
        name: "envelope.png",
        label: "Envelope",
        ext: "PNG",
      },
      {
        src: "/assets/Stationary/Folder Mockup.png",
        name: "folder-box.png",
        label: "Folder box",
        ext: "PNG",
      },
      {
        src: "/assets/Stationary/roots 3 stamp.png",
        name: "stamp.png",
        label: "Stamp",
        ext: "PNG",
      },
      {
        src: "/assets/Stationary/Stationary Mockup_2.png",
        name: "stationery-set-01.png",
        label: "Stationery set 01",
        ext: "PNG",
      },
      {
        src: "/assets/Stationary/Stationary Mockup_3.png",
        name: "stationery-set-02.png",
        label: "Stationery set 02",
        ext: "PNG",
      },
      {
        src: "/assets/Stationary/Stationary Mockup_6.png",
        name: "stationery-set-03.png",
        label: "Stationery set 03",
        ext: "PNG",
      },
      {
        src: "/assets/Stationary/Stationary Mockup_bluepng.png",
        name: "stationery-blue.png",
        label: "Stationery — blue",
        ext: "PNG",
      },
    ],
  },
  {
    id: "marketing",
    label: "Marketing Collaterals",
    zipName: "Roots-Three-Marketing.zip",
    files: [
      {
        src: "/assets/Marketing Collaterlas/Social Media Posts.png",
        name: "social-media-01.png",
        label: "Social media 01",
        ext: "PNG",
      },
      {
        src: "/assets/Marketing Collaterlas/Artboard 1.png",
        name: "social-media-02.png",
        label: "Social media 02",
        ext: "PNG",
      },
      {
        src: "/assets/Marketing Collaterlas/1-8.png",
        name: "campaign-01.png",
        label: "Campaign 01",
        ext: "PNG",
      },
      {
        src: "/assets/Marketing Collaterlas/2-8.png",
        name: "campaign-02.png",
        label: "Campaign 02",
        ext: "PNG",
      },
      {
        src: "/assets/Marketing Collaterlas/3-8.png",
        name: "campaign-03.png",
        label: "Campaign 03",
        ext: "PNG",
      },
      {
        src: "/assets/Marketing Collaterlas/4-8.png",
        name: "campaign-04.png",
        label: "Campaign 04",
        ext: "PNG",
      },
      {
        src: "/assets/Marketing Collaterlas/5-8.png",
        name: "campaign-05.png",
        label: "Campaign 05",
        ext: "PNG",
      },
      {
        src: "/assets/Marketing Collaterlas/Glossy_A4_Paper_Mockup_6.png",
        name: "letterhead.png",
        label: "Letterhead",
        ext: "PNG",
      },
    ],
  },
  {
    id: "patterns",
    label: "Patterns",
    zipName: "Roots-Three-Patterns.zip",
    files: [
      {
        src: "/assets/Patterns/primary pattern.png",
        name: "primary-pattern.png",
        label: "Primary pattern",
        ext: "PNG",
      },
      {
        src: "/assets/Patterns/Roots Three Secondary Pattern Asset.jpg",
        name: "secondary-pattern.jpg",
        label: "Secondary pattern",
        ext: "JPG",
      },
    ],
  },
  {
    id: "accessories",
    label: "Brand Accessories",
    zipName: "Roots-Three-Brand-Accessories.zip",
    files: [
      {
        src: "/assets/Brand Acessoris/Uniform.png",
        name: "t-shirt.png",
        label: "T-shirt",
        ext: "PNG",
      },
      {
        src: "/assets/Brand Acessoris/Watter Bottle.png",
        name: "water-bottle.png",
        label: "Water bottle",
        ext: "PNG",
      },
      {
        src: "/assets/Brand Acessoris/Smart Watch.png",
        name: "smartwatch-01.png",
        label: "Smartwatch 01",
        ext: "PNG",
      },
      {
        src: "/assets/Brand Acessoris/Smart Watch 02.png",
        name: "smartwatch-02.png",
        label: "Smartwatch 02",
        ext: "PNG",
      },
      {
        src: "/assets/Brand Acessoris/ID Badge Mockup 1.png",
        name: "id-badge.png",
        label: "ID badge",
        ext: "PNG",
      },
      {
        src: "/assets/Brand Acessoris/Lanyard Mockup.png",
        name: "lanyard.png",
        label: "Lanyard",
        ext: "PNG",
      },
      {
        src: "/assets/Brand Acessoris/USB Drive.png",
        name: "flash-drive.png",
        label: "Flash drive",
        ext: "PNG",
      },
      {
        src: "/assets/Brand Acessoris/Tool box.png",
        name: "toolbox.png",
        label: "Toolbox",
        ext: "PNG",
      },
      {
        src: "/assets/Brand Acessoris/Gear suit.png",
        name: "gear-suit.png",
        label: "Gear suit",
        ext: "PNG",
      },
    ],
  },
  {
    id: "visual",
    label: "Visual Applications",
    zipName: "Roots-Three-Visual-Applications.zip",
    files: [
      {
        src: "/assets/Visual Applications/Backdrop banner new blue.png",
        name: "banner-blue.png",
        label: "Banner — blue",
        ext: "PNG",
      },
      {
        src: "/assets/Visual Applications/Backdrop banner red_.png",
        name: "banner-red.png",
        label: "Banner — red",
        ext: "PNG",
      },
      {
        src: "/assets/Visual Applications/Backdrop banner white.png",
        name: "banner-white.png",
        label: "Banner — white",
        ext: "PNG",
      },
      {
        src: "/assets/Visual Applications/conference_back_wall_mockup.png",
        name: "backdrop-wall-01.png",
        label: "Backdrop wall 01",
        ext: "PNG",
      },
      {
        src: "/assets/Visual Applications/conference_back_wall_mockup2.png",
        name: "backdrop-wall-02.png",
        label: "Backdrop wall 02",
        ext: "PNG",
      },
      {
        src: "/assets/Visual Applications/Branding Sign.png",
        name: "signage-branding.png",
        label: "Branding sign",
        ext: "PNG",
      },
      {
        src: "/assets/Visual Applications/Building Sign.png",
        name: "signage-building.png",
        label: "Building sign",
        ext: "PNG",
      },
      {
        src: "/assets/Visual Applications/Reception Signage Mockup 01.png",
        name: "signage-reception.png",
        label: "Reception signage",
        ext: "PNG",
      },
      {
        src: "/assets/Visual Applications/Lightbox Screen Mockup 1.png",
        name: "lightbox.png",
        label: "Lightbox",
        ext: "PNG",
      },
      {
        src: "/assets/Visual Applications/Container Truck Mockup.png",
        name: "truck.png",
        label: "Truck branding",
        ext: "PNG",
      },
      {
        src: "/assets/Visual Applications/office Wall.png",
        name: "office-wall.png",
        label: "Office wall",
        ext: "PNG",
      },
      {
        src: "/assets/Visual Applications/Event Stage Mockup 01.png",
        name: "event-stage.png",
        label: "Event stage",
        ext: "PNG",
      },
      {
        src: "/assets/Visual Applications/Conference Hall Screen Mockup.png",
        name: "conference-screen.png",
        label: "Conference screen",
        ext: "PNG",
      },
      {
        src: "/assets/Visual Applications/EV charger.png",
        name: "ev-charger-01.png",
        label: "EV charger 01",
        ext: "PNG",
      },
      {
        src: "/assets/Visual Applications/EV charger 2.png",
        name: "ev-charger-02.png",
        label: "EV charger 02",
        ext: "PNG",
      },
      {
        src: "/assets/Visual Applications/EV charger 3.png",
        name: "ev-charger-03.png",
        label: "EV charger 03",
        ext: "PNG",
      },
    ],
  },
];

async function downloadZip(files, zipName, setLoading) {
  setLoading(true);
  try {
    const JSZip = (await import("jszip")).default;
    const zip = new JSZip();
    await Promise.all(
      files.map(async ({ src, name }) => {
        const res = await fetch(src);
        const blob = await res.blob();
        zip.file(name, blob);
      }),
    );
    const content = await zip.generateAsync({ type: "blob" });
    const url = URL.createObjectURL(content);
    const a = document.createElement("a");
    a.href = url;
    a.download = zipName;
    a.click();
    URL.revokeObjectURL(url);
  } finally {
    setLoading(false);
  }
}

function CategorySection({ id, label, zipName, files }) {
  const [loading, setLoading] = useState(false);
  return (
    <div className="download-category" id={`dl-${id}`}>
      <div className="download-category-head">
        <h2>{label}</h2>
        <button
          className="action primary"
          onClick={() => downloadZip(files, zipName, setLoading)}
          disabled={loading}
        >
          {loading ? "Preparing…" : `Download all ${label} ↓`}
        </button>
      </div>
      <div className="download-grid">
        {files.map(({ src, name, label: fileLabel, ext }) => (
          <a key={src} className="download-card" href={src} download={name}>
            <div className="download-preview">
              <Image
                src={src}
                alt={fileLabel}
                width={400}
                height={300}
                style={{ width: "100%", height: "100%", objectFit: "contain" }}
                sizes="(max-width: 680px) 50vw, 300px"
                quality={75}
              />
            </div>
            <div className="download-label">
              <div>
                <strong>{fileLabel}</strong>
                <small>{ext} file</small>
              </div>
              <span aria-hidden="true">↓</span>
            </div>
          </a>
        ))}
      </div>
    </div>
  );
}

export default function DownloadsSection() {
  return (
    <section className="panel standalone downloads-page" id="downloads">
      <div className="download-banner">
        <div className="page-inner">
          <span className="hero-kicker">ROOTS THREE® / BRAND RESOURCES</span>
          <h1>Downloads.</h1>
          <p>
            Everything you need to work with the Roots Three identity. Download
            individual files or an entire category as a ZIP.
          </p>
        </div>
      </div>
      <div className="page-inner download-inner">
        <p className="intro" style={{ marginBottom: "48px" }}>
          Jump to:{" "}
          {categories.map((c, i) => (
            <span key={c.id}>
              <a href={`#dl-${c.id}`} style={{ color: "var(--orange)" }}>
                {c.label}
              </a>
              {i < categories.length - 1 ? " · " : ""}
            </span>
          ))}
        </p>
        {categories.map((cat) => (
          <CategorySection key={cat.id} {...cat} />
        ))}
      </div>
    </section>
  );
}
