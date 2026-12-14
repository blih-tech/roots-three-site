import Link from "next/link";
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
            <img
              src="/assets/Luxury Cars at Sunset Dealership (1).png"
              alt="Vehicles outside a modern automotive showroom"
              loading="lazy"
            />
            <div>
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
        </div>
        <div className="section-copy">
          <h2>Visual references.</h2>
          <p className="intro">
            Campaign and stationery images are design concepts, not editable
            production files.
          </p>
        </div>
        <div className="asset-grid">
          <figure className="artwork">
            <img
              src="/assets/Social Media Posts.png"
              alt="Campaign concepts"
              loading="lazy"
            />
            <figcaption>
              <strong>Campaigns</strong>
              <a href="/assets/Social Media Posts.png" download>
                WEBP ↓
              </a>
            </figcaption>
          </figure>
          <figure className="artwork">
            <img
              src="/assets/Artboard 1.png"
              alt="Social profile concept"
              loading="lazy"
            />
            <figcaption>
              <strong>Social identity</strong>
              <a href="/assets/Artboard 1.png" download>
                WEBP ↓
              </a>
            </figcaption>
          </figure>
          <figure className="artwork">
            <img
              src="/assets/Folder Mockup.png"
              alt="Stationery concept"
              loading="lazy"
            />
            <figcaption>
              <strong>Stationery</strong>
              <a href="/assets/Folder Mockup.png" download>
                WEBP ↓
              </a>
            </figcaption>
          </figure>
          <figure className="artwork">
            <img
              src="/assets/USB Drive.png"
              alt="Accessory design concept"
              loading="lazy"
            />
            <figcaption>
              <strong>Accessories</strong>
              <a href="/assets/USB Drive.png" download>
                WEBP ↓
              </a>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
