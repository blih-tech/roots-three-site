import Image from "next/image";

export default function MediaKitSection() {
  return (
    <section className="panel standalone media-page" id="media-kit">
      <div className="page-inner media-inner">
        <div className="media-about">
          <div className="about-copy">
            <span className="eyebrow">Roots Three® / Media kit</span>
            <h1>About</h1>
            <p>
              Roots Three is a diversified Ethiopian holding platform, bringing
              local expertise and international partnerships together. Its focus
              is on mobility, automotive distribution and long-term growth.
            </p>
            <p>
              As a member of HSA Group, Roots Three brings together
              international backing and Ethiopian expertise. Its approach is
              grounded in structural strength, reliability, collaboration and a
              long-term perspective.
            </p>
            <p>
              From vehicle distribution and transport solutions to automotive
              services, Roots Three connects global standards with local
              execution.
            </p>
            <h2>
              Our foundation <span>(Purpose &amp; direction)</span>
            </h2>
            <div className="about-note">
              Connect global standards with local expertise to support lasting
              industrial and mobility platforms in Ethiopia. Build on a strong
              foundation while expanding into new opportunities through
              collaboration and purposeful innovation.
            </div>
          </div>
          <div className="media-portrait">
            <Image
              src="/assets/Luxury Cars at Sunset Dealership (1).png"
              alt="Vehicles outside a modern automotive showroom"
              fill
              style={{ objectFit: "cover" }}
              sizes="(max-width: 680px) 100vw, 50vw"
              quality={85}
            />
            <div>
              {/* SVGs skip optimisation — use plain img */}
              <img src="/assets/logo-dark.svg" alt="Roots Three" />
              <strong>
                Global strength.
                <br />
                Local roots.
              </strong>
              <small>A member of HSA Group · Ethiopia</small>
            </div>
          </div>
        </div>
        <div className="media-partners">
          <span className="eyebrow">Our portfolio</span>
          <h2>Stronger together.</h2>
          <p className="intro">International partnerships. Local expertise.</p>
          <div className="partner-names">
            <span>SOUEAST</span>
            <span>Hankook</span>
            <span>Michelin</span>
            <span>Giti</span>
            <span>Laufenn</span>
            <span>One Stop</span>
          </div>
        </div>
        <div className="section-copy">
          <span className="eyebrow">Brand resources</span>
          <h2>Logo artwork.</h2>
          <p className="intro">
            Download the available Roots Three logo variants and visual
            references.
          </p>
        </div>
        <div className="logo-grid">
          <figure>
            <div className="logo-tile">
              <img
                src="/assets/logo-light.svg"
                alt="Dark Roots Three logotype"
              />
            </div>
            <figcaption>
              <strong>Light background logo</strong>
              <a href="/assets/logo-light.svg" download>
                SVG ↓
              </a>
            </figcaption>
          </figure>
          <figure>
            <div className="logo-tile dark">
              <img
                src="/assets/logo-dark.svg"
                alt="White Roots Three logotype"
              />
            </div>
            <figcaption>
              <strong>Dark background logo</strong>
              <a href="/assets/logo-dark.svg" download>
                SVG ↓
              </a>
            </figcaption>
          </figure>

          <figure>
            <div className="logo-tile" style={{ position: "relative" }}>
              <Image
                src="/assets/R3 orange.png"
                alt="Roots Three wordmark — orange background"
                fill
                style={{ objectFit: "contain" }}
                sizes="260px"
                quality={85}
              />
            </div>
            <figcaption>
              <strong>Orange background</strong>
              <a href="/assets/R3 orange.png" download>
                PNG ↓
              </a>
            </figcaption>
          </figure>
          <figure>
            <div className="logo-tile" style={{ position: "relative" }}>
              <Image
                src="/assets/R3 red.png"
                alt="Roots Three wordmark — red-orange background"
                fill
                style={{ objectFit: "contain" }}
                sizes="260px"
                quality={85}
              />
            </div>
            <figcaption>
              <strong>Red-orange background</strong>
              <a href="/assets/R3 red.png" download>
                PNG ↓
              </a>
            </figcaption>
          </figure>
          <figure>
            <div className="logo-tile" style={{ position: "relative" }}>
              <Image
                src="/assets/R3 Logo_Short Form_White BG.png"
                alt="Roots Three R3 icon logo — white background"
                fill
                style={{ objectFit: "contain" }}
                sizes="260px"
                quality={85}
              />
            </div>
            <figcaption>
              <strong>Icon logo</strong>
              <a href="/assets/R3 Logo_Short Form_White BG.png" download>
                PNG ↓
              </a>
            </figcaption>
          </figure>
        </div>
        <div className="section-copy">
          <h2>Visual references.</h2>
          <p className="intro">
            Campaign and stationery images are design concepts, not editable
            production files.
          </p>
        </div>
        <div className="asset-grid">
          {[
            {
              src: "/assets/Social Media Posts.png",
              label: "Campaigns",
              alt: "Campaign concepts",
            },
            {
              src: "/assets/Artboard 1.png",
              label: "Social identity",
              alt: "Social profile concept",
            },
            {
              src: "/assets/Folder Mockup.png",
              label: "Stationery",
              alt: "Stationery concept",
            },
            {
              src: "/assets/USB Drive.png",
              label: "Accessories",
              alt: "Accessory design concept",
            },
          ].map(({ src, label, alt }) => (
            <figure key={src} className="artwork">
              <Image
                src={src}
                alt={alt}
                width={800}
                height={500}
                style={{ width: "100%", height: "auto" }}
                sizes="(max-width: 680px) 100vw, (max-width: 950px) 50vw, 40vw"
                quality={85}
              />
              <figcaption>
                <strong>{label}</strong>
                <a href={src} download>
                  PNG ↓
                </a>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
