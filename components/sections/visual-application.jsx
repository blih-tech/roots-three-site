import Image from "next/image";

const SIZES =
  "(max-width: 680px) 100vw, (max-width: 1250px) calc(100vw - 215px), calc(100vw - 350px)";

const items = [
  {
    src: "/assets/Backdrop banner new blue.png",
    alt: "Roots Three backdrop banner",
    label: "Banner",
    caption: "Brand application",
  },
  {
    src: "/assets/conference_back_wall_mockup.png",
    alt: "Roots Three backdrop wall at a conference",
    label: "Backdrop wall",
    caption: "Event branding",
  },
  {
    src: "/assets/Branding Sign.png",
    alt: "Roots Three outdoor branding signage",
    label: "Signage",
    caption: "Environmental branding",
  },
  {
    src: "/assets/Container Truck Mockup.png",
    alt: "Roots Three branded container truck",
    label: "Truck branding",
    caption: "Fleet & logistics",
  },
  {
    src: "/assets/office Wall.png",
    alt: "Roots Three office wall branding",
    label: "Office wall branding",
    caption: "Environmental branding",
  },
  {
    src: "/assets/Event Stage Mockup 01.png",
    alt: "Roots Three event stage branding",
    label: "Event branding",
    caption: "Events & activations",
  },
  {
    src: "/assets/EV charger.png",
    alt: "Roots Three branded EV charger",
    label: "EV chargers",
    caption: "Mobility infrastructure",
  },
];

export default function VisualApplicationSection() {
  return (
    <section className="panel" id="visual-application">
      <div className="panel-heading">
        <span className="eyebrow">05 / Brand in action</span>
        <h1>Visual application.</h1>
        <p className="intro">
          Roots Three across banners, backdrops, signage, fleet, office
          environments, events and EV infrastructure.
        </p>
      </div>
      <div className="media-stack">
        {items.map(({ src, alt, label, caption }) => (
          <figure key={src} className="artwork">
            <Image
              src={src}
              alt={alt}
              width={1600}
              height={900}
              style={{ width: "100%", height: "auto" }}
              sizes={SIZES}
              quality={85}
            />
            <figcaption>
              <strong>{label}</strong>
              <span>{caption}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
