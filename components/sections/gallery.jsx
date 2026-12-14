import Link from "next/link";

const galleryItems = [
  {
    src: "/assets/Luxury Cars at Sunset Dealership (1).png",
    title: "Automotive showroom",
    label: "Automotive showroom",
  },
  {
    src: "/assets/Modern Couple Examines Orange SUV.png",
    title: "Automotive services",
    label: "Automotive services",
  },
  {
    src: "/assets/Golden Hour at the Container Port.png",
    title: "Commercial transport",
    label: "Commercial transport",
  },
  {
    src: "/assets/Social Media Posts.png",
    title: "Campaign artwork",
    label: "Campaign artwork",
  },
  {
    src: "/assets/Artboard 1.png",
    title: "Digital brand identity",
    label: "Digital brand identity",
  },
  {
    src: "/assets/Folder Mockup.png",
    title: "Presentation folder",
    label: "Presentation folder",
  },
  { src: "/assets/A4 envelop.png", title: "A4 envelope", label: "A4 envelope" },
  {
    src: "/assets/Business card.png",
    title: "Business card",
    label: "Business card",
  },
  {
    src: "/assets/roots 3 stamp.png",
    title: "Corporate stamp",
    label: "Corporate stamp",
  },
  {
    src: "/assets/Stationary Mockup_2.png",
    title: "Stationery set",
    label: "Stationery set",
  },
  {
    src: "/assets/Stationary Mockup_3.png",
    title: "Letterhead & folder",
    label: "Letterhead & folder",
  },
  {
    src: "/assets/ID Badge Mockup 1.png",
    title: "Employee ID badge",
    label: "Employee ID badge",
  },
  {
    src: "/assets/Lanyard Mockup.png",
    title: "Branded lanyard",
    label: "Branded lanyard",
  },
  { src: "/assets/Gear suit.png", title: "Gear suit", label: "Gear suit" },
  {
    src: "/assets/Uniform.png",
    title: "Branded uniform",
    label: "Branded uniform",
  },
  {
    src: "/assets/Watter Bottle.png",
    title: "Water bottle",
    label: "Water bottle",
  },
  { src: "/assets/USB Drive.png", title: "USB drive", label: "USB drive" },
  { src: "/assets/Tool box.png", title: "Tool box", label: "Tool box" },
  {
    src: "/assets/Smart Watch.png",
    title: "Smart watch",
    label: "Smart watch",
  },
  {
    src: "/assets/Phone Apps Icon Mockup.png",
    title: "Mobile app icon",
    label: "Mobile app icon",
  },
  {
    src: "/assets/Branding Sign.png",
    title: "Branding signage",
    label: "Branding signage",
  },
  {
    src: "/assets/Building Sign.png",
    title: "Building sign",
    label: "Building sign",
  },
  {
    src: "/assets/Reception Signage Mockup 01.png",
    title: "Reception signage",
    label: "Reception signage",
  },
  {
    src: "/assets/Lightbox Screen Mockup 1.png",
    title: "Lightbox display",
    label: "Lightbox display",
  },
  {
    src: "/assets/Backdrop banner new blue.png",
    title: "Backdrop banner — blue",
    label: "Backdrop banner — blue",
  },
  {
    src: "/assets/Backdrop banner red_.png",
    title: "Backdrop banner — red",
    label: "Backdrop banner — red",
  },
  {
    src: "/assets/Event Stage Mockup 01.png",
    title: "Event stage",
    label: "Event stage",
  },
  {
    src: "/assets/Conference Hall Screen Mockup.png",
    title: "Conference hall screen",
    label: "Conference hall screen",
  },
  {
    src: "/assets/Container Truck Mockup.png",
    title: "Container truck",
    label: "Container truck",
  },
  { src: "/assets/EV charger.png", title: "EV charger", label: "EV charger" },
  {
    src: "/assets/Frosted glass.png",
    title: "Frosted glass branding",
    label: "Frosted glass",
  },
  {
    src: "/assets/office Wall.png",
    title: "Office wall branding",
    label: "Office wall",
  },
];

export default function GallerySection() {
  return (
    <section className="panel standalone gallery-page" id="gallery">
      <div className="gallery-hero">
        <button
          className="gallery-image"
          type="button"
          data-gallery-image="/assets/Social Media Posts.png"
          data-gallery-title="Roots Three automotive and mobility campaigns"
          aria-label="Enlarge automotive and mobility campaign artwork"
        >
          <img
            src="/assets/Social Media Posts.png"
            alt="Roots Three automotive, electric charging and tyre campaign artwork"
            loading="lazy"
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
          {galleryItems.map(({ src, title, label }, i) => (
            <figure key={src}>
              <button
                className="gallery-image"
                type="button"
                data-gallery-image={src}
                data-gallery-title={title}
                aria-label={`Enlarge ${title}`}
              >
                <img src={src} alt={title} loading="lazy" />
              </button>
              <figcaption>
                <strong>{label}</strong>
                <span>{String(i + 1).padStart(2, "0")}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
