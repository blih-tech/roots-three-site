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
        <p className="intro">
          Choose a file to download the available artwork directly.
        </p>
        <div className="download-grid">
          <a className="download-card" href="/assets/logo-light.svg" download>
            <div className="download-preview light-logo">
              <img src="/assets/logo-light.svg" alt="" loading="lazy" />
            </div>
            <div className="download-label">
              <div>
                <strong>Dark logotype</strong>
                <small>SVG file</small>
              </div>
              <span aria-hidden="true">↓</span>
            </div>
          </a>
          <a className="download-card" href="/assets/logo-dark.svg" download>
            <div className="download-preview dark-logo">
              <img src="/assets/logo-dark.svg" alt="" loading="lazy" />
            </div>
            <div className="download-label">
              <div>
                <strong>White logotype</strong>
                <small>SVG file</small>
              </div>
              <span aria-hidden="true">↓</span>
            </div>
          </a>
          <a
            className="download-card"
            href="/assets/Social Media Posts.png"
            download
          >
            <div className="download-preview ">
              <img src="/assets/Social Media Posts.png" alt="" loading="lazy" />
            </div>
            <div className="download-label">
              <div>
                <strong>Campaign artwork</strong>
                <small>PNG file</small>
              </div>
              <span aria-hidden="true">↓</span>
            </div>
          </a>
          <a className="download-card" href="/assets/Artboard 1.png" download>
            <div className="download-preview ">
              <img src="/assets/Artboard 1.png" alt="" loading="lazy" />
            </div>
            <div className="download-label">
              <div>
                <strong>Digital identity</strong>
                <small>PNG file</small>
              </div>
              <span aria-hidden="true">↓</span>
            </div>
          </a>
          <a
            className="download-card"
            href="/assets/Folder Mockup.png"
            download
          >
            <div className="download-preview ">
              <img src="/assets/Folder Mockup.png" alt="" loading="lazy" />
            </div>
            <div className="download-label">
              <div>
                <strong>Stationery</strong>
                <small>PNG file</small>
              </div>
              <span aria-hidden="true">↓</span>
            </div>
          </a>
          <a className="download-card" href="/assets/USB Drive.png" download>
            <div className="download-preview ">
              <img src="/assets/USB Drive.png" alt="" loading="lazy" />
            </div>
            <div className="download-label">
              <div>
                <strong>Accessories</strong>
                <small>PNG file</small>
              </div>
              <span aria-hidden="true">↓</span>
            </div>
          </a>
        </div>
      </div>
    </section>
  );
}
