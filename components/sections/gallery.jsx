import Link from "next/link";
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
          <figure>
            <button
              className="gallery-image"
              type="button"
              data-gallery-image="/assets/Luxury Cars at Sunset Dealership (1).png"
              data-gallery-title="Automotive showroom"
              aria-label="Enlarge Automotive showroom"
            >
              <img
                src="/assets/Luxury Cars at Sunset Dealership (1).png"
                alt="Automotive showroom"
                loading="lazy"
              />
            </button>
            <figcaption>
              <strong>Automotive showroom</strong>
              <span>01</span>
            </figcaption>
          </figure>
          <figure>
            <button
              className="gallery-image"
              type="button"
              data-gallery-image="/assets/Modern Couple Examines Orange SUV.png"
              data-gallery-title="Automotive services"
              aria-label="Enlarge Automotive services"
            >
              <img
                src="/assets/Modern Couple Examines Orange SUV.png"
                alt="Automotive services"
                loading="lazy"
              />
            </button>
            <figcaption>
              <strong>Automotive services</strong>
              <span>02</span>
            </figcaption>
          </figure>
          <figure>
            <button
              className="gallery-image"
              type="button"
              data-gallery-image="/assets/Golden Hour at the Container Port.png"
              data-gallery-title="Commercial transport"
              aria-label="Enlarge Commercial transport"
            >
              <img
                src="/assets/Golden Hour at the Container Port.png"
                alt="Commercial transport"
                loading="lazy"
              />
            </button>
            <figcaption>
              <strong>Commercial transport</strong>
              <span>03</span>
            </figcaption>
          </figure>
          <figure>
            <button
              className="gallery-image"
              type="button"
              data-gallery-image="/assets/Artboard 1.png"
              data-gallery-title="Digital brand identity"
              aria-label="Enlarge Digital brand identity"
            >
              <img
                src="/assets/Artboard 1.png"
                alt="Digital brand identity"
                loading="lazy"
              />
            </button>
            <figcaption>
              <strong>Digital brand identity</strong>
              <span>04</span>
            </figcaption>
          </figure>
          <figure>
            <button
              className="gallery-image"
              type="button"
              data-gallery-image="/assets/Folder Mockup.png"
              data-gallery-title="Corporate stationery"
              aria-label="Enlarge Corporate stationery"
            >
              <img
                src="/assets/Folder Mockup.png"
                alt="Corporate stationery"
                loading="lazy"
              />
            </button>
            <figcaption>
              <strong>Corporate stationery</strong>
              <span>05</span>
            </figcaption>
          </figure>
          <figure>
            <button
              className="gallery-image"
              type="button"
              data-gallery-image="/assets/USB Drive.png"
              data-gallery-title="Branded accessories"
              aria-label="Enlarge Branded accessories"
            >
              <img
                src="/assets/USB Drive.png"
                alt="Branded accessories"
                loading="lazy"
              />
            </button>
            <figcaption>
              <strong>Branded accessories</strong>
              <span>06</span>
            </figcaption>
          </figure>
          <figure>
            <button
              className="gallery-image"
              type="button"
              data-gallery-image="/assets/port.webp"
              data-gallery-title="Distribution and logistics"
              aria-label="Enlarge Distribution and logistics"
            >
              <img
                src="/assets/port.webp"
                alt="Distribution and logistics"
                loading="lazy"
              />
            </button>
            <figcaption>
              <strong>Distribution and logistics</strong>
              <span>07</span>
            </figcaption>
          </figure>
          <figure>
            <button
              className="gallery-image"
              type="button"
              data-gallery-image="/assets/pattern.webp"
              data-gallery-title="Brand patterns"
              aria-label="Enlarge Brand patterns"
            >
              <img
                src="/assets/pattern.webp"
                alt="Brand patterns"
                loading="lazy"
              />
            </button>
            <figcaption>
              <strong>Brand patterns</strong>
              <span>08</span>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
