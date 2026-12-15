import Link from "next/link";
export default function PatternsSection() {
  return (
    <section className="panel" id="patterns">
      <div className="panel-heading">
        <span className="eyebrow">06 / The imagery</span>
        <h1>Patterns &amp; imagery.</h1>
        <p className="intro">
          A modular pattern system provides structure and visual energy across
          the brand.
        </p>
      </div>
      <div className="media-stack">
        <figure className="artwork">
          <img
            src="/assets/primary pattern.png"
            alt="Roots Three primary pattern"
            loading="lazy"
          />
          <figcaption>
            <strong>Primary pattern</strong>
          </figcaption>
        </figure>
        <figure className="artwork">
          <img
            src="/assets/pattern.webp"
            alt="Roots Three pattern artwork"
            loading="lazy"
          />
          <figcaption>
            <strong>Secondary pattern</strong>
          </figcaption>
        </figure>
      </div>
      <div className="rule-list">
        <article>
          <h3>Primary pattern</h3>
          <p>
            Concentric circle line-art for structural backgrounds, stationery
            watermarks and subtle corporate framing. Keep it monochromatic and
            legible.
          </p>
        </article>
        <article>
          <h3>Secondary pattern</h3>
          <p>
            Dimensional orange waves for high-visibility marketing, hero
            banners, events and premium packaging highlights.
          </p>
        </article>
      </div>
    </section>
  );
}
