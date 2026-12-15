import Image from "next/image";

const logos = [
  {
    tile: "logo-tile",
    content: (
      <img
        src="/assets/logo-light.svg"
        alt="Roots Three dark logotype on a light background"
      />
    ),
    label: "Light background",
    href: "/assets/logo-light.svg",
    ext: "SVG",
  },
  {
    tile: "logo-tile dark",
    content: (
      <img
        src="/assets/logo-dark.svg"
        alt="Roots Three white logotype on corporate navy"
      />
    ),
    label: "Dark background",
    href: "/assets/logo-dark.svg",
    ext: "SVG",
  },

  {
    tile: "logo-tile",
    content: (
      <Image
        src="/assets/Asset 212.svg"
        alt="Roots Three wordmark — orange background"
        width={340}
        height={40}
        style={{ width: "min(80%, 340px)", height: "auto" }}
        quality={85}
      />
    ),
    label: "Orange background",
    href: "/assets/Asset 212.svg",
    ext: "SVG",
    bg: "#ff5917",
  },
  {
    tile: "logo-tile",
    content: (
      <Image
        src="/assets/Asset 222.svg"
        alt="Roots Three wordmark — red-orange background"
        width={340}
        height={40}
        style={{ width: "min(80%, 340px)", height: "auto" }}
        quality={85}
      />
    ),
    label: "Red-orange background",
    href: "/assets/Asset 222.svg",
    ext: "SVG",
    bg: "#ff2a06",
  },
  {
    tile: "logo-tile",
    content: (
      <Image
        src="/assets/Asset 232.svg"
        alt="Roots Three R3 icon logo"
        width={340}
        height={118}
        style={{ width: "min(80%, 340px)", height: "auto" }}
        quality={85}
      />
    ),
    label: "Icon logo",
    href: "/assets/Asset 232.svg",
    ext: "SVG",
  },
];

export default function LogoSection() {
  return (
    <section className="panel" id="logo">
      <div className="panel-heading">
        <span className="eyebrow">02 / The logotype</span>
        <h1>Our logo.</h1>
        <p className="intro">
          The structural three-pillar logotype expresses strength and stability.
          Use the existing brand artwork without altering its proportions,
          orientation or colors.
        </p>
      </div>

      <div className="logo-grid">
        {logos.map(({ tile, content, label, href, ext, bg }) => (
          <figure key={href}>
            <div className={tile} style={bg ? { background: bg } : undefined}>
              {content}
            </div>
            <figcaption>
              <strong>{label}</strong>
              <a href={href} download>
                Download {ext} ↓
              </a>
            </figcaption>
          </figure>
        ))}
      </div>

      <div className="section-copy">
        <h2>Usage standards.</h2>
        <div className="rule-list">
          <article>
            <h3>Clear space</h3>
            <p>
              Keep sufficient breathing room around the logotype and follow the
              clear-space diagrams in the original brand manual.
            </p>
          </article>
          <article>
            <h3>Minimum size</h3>
            <p>
              Primary combination mark: 120 px on screen or 35 mm in print. Icon
              only: 32 px on screen or 12 mm in print.
            </p>
          </article>
          <article>
            <h3>Incorrect usage</h3>
            <p>
              Do not stretch, rotate, recolor, outline, distort, apply
              artificial shadows or place the logo over low-contrast or busy
              imagery.
            </p>
          </article>
          <article>
            <h3>Logotype typography</h3>
            <p>
              The custom MiseryCase all-caps logotype is supplied as artwork and
              should not be recreated with a substitute font.
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}
