"use client";
import { useState } from "react";
import Image from "next/image";

const categories = [
  {
    id: "logos",
    label: "Logos",
    description: "All R3 icon logo variants across every background colour.",
    preview: "/assets/Logos/R3 Logo_Short Form_White BG.png",
    zipName: "Roots-Three-Logos.zip",
    files: [
      {
        src: "/assets/Logos/R3 Logo_Short Form_White BG.png",
        name: "R3-white-bg.png",
      },
      {
        src: "/assets/Logos/R3 Logo_Short Form_White BG copy.png",
        name: "R3-white-bg-2.png",
      },
      {
        src: "/assets/Logos/R3 Logo_Short Form_White BG copy 2.png",
        name: "R3-white-bg-3.png",
      },
      {
        src: "/assets/Logos/R3 Logo_Short Form_White BG_1.png",
        name: "R3-white-bg-4.png",
      },
      {
        src: "/assets/Logos/R3 Logo_Short Form_Black BG.png",
        name: "R3-black-bg.png",
      },
      {
        src: "/assets/Logos/R3 Logo_Short Form_Black BG copy.png",
        name: "R3-black-bg-2.png",
      },
      {
        src: "/assets/Logos/R3 Logo_Short Form_Navy Blue BG.png",
        name: "R3-navy-bg.png",
      },
      {
        src: "/assets/Logos/R3 Logo_Short Form_Navy Blue BG copy.png",
        name: "R3-navy-bg-2.png",
      },
      {
        src: "/assets/Logos/R3 Logo_Short Form_Red orange BG.png",
        name: "R3-red-orange-bg.png",
      },
      {
        src: "/assets/Logos/R3 Logo_Short Form_Red orange BG copy.png",
        name: "R3-red-orange-bg-2.png",
      },
    ],
  },
  {
    id: "stationery",
    label: "Stationery",
    description:
      "Business cards, envelopes, folder boxes, stamps and letterhead mockups.",
    preview: "/assets/Stationary/Stationary Mockup_2.png",
    zipName: "Roots-Three-Stationery.zip",
    files: [
      {
        src: "/assets/Stationary/Business card.png",
        name: "business-card.png",
      },
      { src: "/assets/Stationary/A4 envelop.png", name: "envelope.png" },
      { src: "/assets/Stationary/Folder Mockup.png", name: "folder-box.png" },
      { src: "/assets/Stationary/roots 3 stamp.png", name: "stamp.png" },
      {
        src: "/assets/Stationary/Stationary Mockup_2.png",
        name: "stationery-set-01.png",
      },
      {
        src: "/assets/Stationary/Stationary Mockup_3.png",
        name: "stationery-set-02.png",
      },
      {
        src: "/assets/Stationary/Stationary Mockup_6.png",
        name: "stationery-set-03.png",
      },
      {
        src: "/assets/Stationary/Stationary Mockup_bluepng.png",
        name: "stationery-blue.png",
      },
    ],
  },
  {
    id: "marketing",
    label: "Marketing Collaterals",
    description: "Social media designs, campaign artwork and poster layouts.",
    preview: "/assets/Marketing Collaterlas/Social Media Posts.png",
    zipName: "Roots-Three-Marketing.zip",
    files: [
      {
        src: "/assets/Marketing Collaterlas/Social Media Posts.png",
        name: "social-media-01.png",
      },
      {
        src: "/assets/Marketing Collaterlas/Artboard 1.png",
        name: "social-media-02.png",
      },
      { src: "/assets/Marketing Collaterlas/1-8.png", name: "campaign-01.png" },
      { src: "/assets/Marketing Collaterlas/2-8.png", name: "campaign-02.png" },
      { src: "/assets/Marketing Collaterlas/3-8.png", name: "campaign-03.png" },
      { src: "/assets/Marketing Collaterlas/4-8.png", name: "campaign-04.png" },
      { src: "/assets/Marketing Collaterlas/5-8.png", name: "campaign-05.png" },
      {
        src: "/assets/Marketing Collaterlas/Glossy_A4_Paper_Mockup_6.png",
        name: "letterhead.png",
      },
    ],
  },
  {
    id: "patterns",
    label: "Patterns",
    description: "Primary and secondary brand pattern assets.",
    preview: "/assets/Patterns/Roots Three Secondary Pattern Asset.jpg",
    zipName: "Roots-Three-Patterns.zip",
    files: [
      {
        src: "/assets/Patterns/primary pattern.png",
        name: "primary-pattern.png",
      },
      {
        src: "/assets/Patterns/Roots Three Secondary Pattern Asset.jpg",
        name: "secondary-pattern.jpg",
      },
    ],
  },
  {
    id: "accessories",
    label: "Brand Accessories",
    description: "Workwear, daily-carry items and branded merchandise mockups.",
    preview: "/assets/Brand Acessoris/Gear suit.png",
    zipName: "Roots-Three-Brand-Accessories.zip",
    files: [
      { src: "/assets/Brand Acessoris/Uniform.png", name: "t-shirt.png" },
      {
        src: "/assets/Brand Acessoris/Watter Bottle.png",
        name: "water-bottle.png",
      },
      {
        src: "/assets/Brand Acessoris/Smart Watch.png",
        name: "smartwatch-01.png",
      },
      {
        src: "/assets/Brand Acessoris/Smart Watch 02.png",
        name: "smartwatch-02.png",
      },
      {
        src: "/assets/Brand Acessoris/ID Badge Mockup 1.png",
        name: "id-badge.png",
      },
      {
        src: "/assets/Brand Acessoris/Lanyard Mockup.png",
        name: "lanyard.png",
      },
      { src: "/assets/Brand Acessoris/USB Drive.png", name: "flash-drive.png" },
      { src: "/assets/Brand Acessoris/Tool box.png", name: "toolbox.png" },
      { src: "/assets/Brand Acessoris/Gear suit.png", name: "gear-suit.png" },
    ],
  },
  {
    id: "visual",
    label: "Visual Applications",
    description:
      "Banners, signage, fleet, event, office and EV infrastructure mockups.",
    preview: "/assets/Visual Applications/Event Stage Mockup 01.png",
    zipName: "Roots-Three-Visual-Applications.zip",
    files: [
      {
        src: "/assets/Visual Applications/Backdrop banner new blue.png",
        name: "banner-blue.png",
      },
      {
        src: "/assets/Visual Applications/Backdrop banner red_.png",
        name: "banner-red.png",
      },
      {
        src: "/assets/Visual Applications/Backdrop banner white.png",
        name: "banner-white.png",
      },
      {
        src: "/assets/Visual Applications/conference_back_wall_mockup.png",
        name: "backdrop-wall-01.png",
      },
      {
        src: "/assets/Visual Applications/conference_back_wall_mockup2.png",
        name: "backdrop-wall-02.png",
      },
      {
        src: "/assets/Visual Applications/Branding Sign.png",
        name: "signage-branding.png",
      },
      {
        src: "/assets/Visual Applications/Building Sign.png",
        name: "signage-building.png",
      },
      {
        src: "/assets/Visual Applications/Reception Signage Mockup 01.png",
        name: "signage-reception.png",
      },
      {
        src: "/assets/Visual Applications/Lightbox Screen Mockup 1.png",
        name: "lightbox.png",
      },
      {
        src: "/assets/Visual Applications/Container Truck Mockup.png",
        name: "truck.png",
      },
      {
        src: "/assets/Visual Applications/office Wall.png",
        name: "office-wall.png",
      },
      {
        src: "/assets/Visual Applications/Event Stage Mockup 01.png",
        name: "event-stage.png",
      },
      {
        src: "/assets/Visual Applications/Conference Hall Screen Mockup.png",
        name: "conference-screen.png",
      },
      {
        src: "/assets/Visual Applications/EV charger.png",
        name: "ev-charger-01.png",
      },
      {
        src: "/assets/Visual Applications/EV charger 2.png",
        name: "ev-charger-02.png",
      },
      {
        src: "/assets/Visual Applications/EV charger 3.png",
        name: "ev-charger-03.png",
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

function CategoryCard({ label, description, preview, zipName, files }) {
  const [loading, setLoading] = useState(false);
  return (
    <div className="dl-category-card">
      <div className="dl-category-preview">
        <Image
          src={preview}
          alt={label}
          fill
          style={{ objectFit: "cover" }}
          sizes="(max-width: 680px) 100vw, (max-width: 950px) 50vw, 33vw"
          quality={75}
        />
      </div>
      <div className="dl-category-body">
        <div>
          <h2>{label}</h2>
          <p>{description}</p>
          <span className="dl-file-count">{files.length} files · ZIP</span>
        </div>
        <button
          className="action primary"
          onClick={() => downloadZip(files, zipName, setLoading)}
          disabled={loading}
        >
          {loading ? "Preparing…" : "Download ↓"}
        </button>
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
          <p>Everything you need to work with the Roots Three identity.</p>
        </div>
      </div>
      <div className="page-inner download-inner">
        <h2>Brand assets.</h2>
        <p className="intro" style={{ marginBottom: "40px" }}>
          Choose a category to download the available artwork directly.
        </p>
        <div className="dl-category-grid">
          {categories.map((cat) => (
            <CategoryCard key={cat.id} {...cat} />
          ))}
        </div>
      </div>
    </section>
  );
}
