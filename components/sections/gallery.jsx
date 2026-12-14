import Image from "next/image";

const GRID_SIZES =
  "(max-width: 680px) 100vw, (max-width: 950px) calc(50vw - 24px), calc(50vw - 80px)";

const galleryItems = [
  {
    src: "/assets/Luxury Cars at Sunset Dealership (1).png",
    title: "Automotive showroom",
  },
  {
    src: "/assets/Modern Couple Examines Orange SUV.png",
    title: "Automotive services",
  },
  {
    src: "/assets/Golden Hour at the Container Port.png",
    title: "Commercial transport",
  },
  { src: "/assets/Social Media Posts.png", title: "Campaign artwork" },
  { src: "/assets/Artboard 1.png", title: "Digital brand identity" },
  { src: "/assets/Folder Mockup.png", title: "Presentation folder" },
  { src: "/assets/A4 envelop.png", title: "A4 envelope" },
  { src: "/assets/Business card.png", title: "Business card" },
  { src: "/assets/roots 3 stamp.png", title: "Corporate stamp" },
  { src: "/assets/Stationary Mockup_2.png", title: "Stationery set" },
  { src: "/assets/Stationary Mockup_3.png", title: "Letterhead & folder" },
  { src: "/assets/ID Badge Mockup 1.png", title: "Employee ID badge" },
  { src: "/assets/Lanyard Mockup.png", title: "Branded lanyard" },
  { src: "/assets/Gear suit.png", title: "Gear suit" },
  { src: "/assets/Uniform.png", title: "Branded uniform" },
  { src: "/assets/Watter Bottle.png", title: "Water bottle" },
  { src: "/assets/USB Drive.png", title: "USB drive" },
  { src: "/assets/Tool box.png", title: "Tool box" },
  { src: "/assets/Smart Watch.png", title: "Smart watch" },
  { src: "/assets/Phone Apps Icon Mockup.png", title: "Mobile app icon" },
  { src: "/assets/Branding Sign.png", title: "Branding signage" },
  { src: "/assets/Building Sign.png", title: "Building sign" },
  {
    src: "/assets/Reception Signage Mockup 01.png",
    title: "Reception signage",
  },
  { src: "/assets/Lightbox Screen Mockup 1.png", title: "Lightbox display" },
  {
    src: "/assets/Backdrop banner new blue.png",
    title: "Backdrop banner — blue",
  },
  { src: "/assets/Backdrop banner red_.png", title: "Backdrop banner — red" },
  { src: "/assets/Event Stage Mockup 01.png", title: "Event stage" },
  {
    src: "/assets/Conference Hall Screen Mockup.png",
    title: "Conference hall screen",
  },
  { src: "/assets/Container Truck Mockup.png", title: "Container truck" },
  { src: "/assets/EV charger.png", title: "EV charger" },
  { src: "/assets/Frosted glass.png", title: "Frosted glass branding" },
  { src: "/assets/office Wall.png", title: "Office wall branding" },
];

export default function GallerySection() {
  return (
    <section className="panel standalone gallery-page" id="gallery">
      <div className="gallery-hero">
        <button
          className="gallery-image"
          type="button"
          data-gallery-image="/assets/Reception Signage Mockup 01.png"
          data-gallery-title="Roots Three automotive and mobility campaigns"
          aria-label="Enlarge automotive and mobility campaign artwork"
        >
          <Image
            src="/assets/Reception Signage Mockup 01.png"
            alt="Roots Three automotive, electric charging and tyre campaign artwork"
            width={1920}
            height={1080}
            style={{ width: "100%", height: "auto" }}
            sizes="100vw"
            quality={85}
            loading="eager"
          />
        </button>
      </div>
      <div className="page-inner">
        <div className="gallery-heading">
          <div>
            <span className="eyebrow">Roots Three® / Gallery</span>
            <h1>Our brand in motion.</h1>
          </div>
          <p>
            Explore the imagery, campaign concepts and corporate touchpoints
            that bring our identity to life.
          </p>
        </div>
        <div className="gallery-grid">
          {galleryItems.map(({ src, title }, i) => (
            <figure key={src}>
              <button
                className="gallery-image"
                type="button"
                data-gallery-image={src}
                data-gallery-title={title}
                aria-label={`Enlarge ${title}`}
              >
                <Image
                  src={src}
                  alt={title}
                  width={1200}
                  height={750}
                  style={{ width: "100%", height: "auto" }}
                  sizes={GRID_SIZES}
                  quality={85}
                />
              </button>
              <figcaption>
                <strong>{title}</strong>
                <span>{String(i + 1).padStart(2, "0")}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
