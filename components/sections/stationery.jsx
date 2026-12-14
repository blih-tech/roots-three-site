import Link from "next/link";
export default function StationerySection() {
  return (
    <section className="panel" id="stationery">
      <div className="panel-heading">
        <span className="eyebrow">Corporate identity</span>
        <h1>Stationery.</h1>
        <p className="intro">
          A unified identity across corporate documents, employee
          identification, presentation materials and branded accessories.
        </p>
      </div>
      <div className="media-stack">
        <figure className="artwork">
          <img
            src="/assets/Folder Mockup.png"
            alt="Corporate stationery and presentation materials"
            loading="lazy"
          />
          <figcaption>
            <strong>Corporate stationery</strong>
          </figcaption>
        </figure>
        <figure className="artwork">
          <img
            src="/assets/USB Drive.png"
            alt="Roots Three branded accessories in navy and red-orange"
            loading="lazy"
          />
          <figcaption>
            <strong>Branded accessories</strong>
          </figcaption>
        </figure>
      </div>
      <div className="section-copy">
        <h2>Employee identification.</h2>
        <p className="intro">
          The manual specifies a vertical CR80 card (85.60 × 53.98 mm), with PVC
          and RFID/NFC access capabilities. The design pairs a white front with
          navy header and footer, and a navy reverse with the circular pattern.
        </p>
      </div>
    </section>
  );
}
