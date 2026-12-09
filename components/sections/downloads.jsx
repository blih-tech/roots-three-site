import Link from "next/link";
import PdfManual from "../pdf-manual";
export default function DownloadsSection(){
 return (
<section className="panel standalone downloads-page" id="downloads">
<div className="download-banner"><div className="page-inner"><span className="hero-kicker">ROOTS THREE® / BRAND RESOURCES</span><h1>Downloads.</h1><p>Everything you need to work with the Roots Three identity.</p></div></div><div className="page-inner download-inner">
<h2>Brand assets.</h2><p className="intro">Choose a file to download the available artwork directly.</p>
<div className="download-grid"><a className="download-card" href="/assets/logo-light.svg" download><div className="download-preview light-logo"><img src="/assets/logo-light.svg" alt="" loading="lazy" /></div><div className="download-label"><div><strong>Dark logotype</strong><small>SVG file</small></div><span aria-hidden="true">↓</span></div></a><a className="download-card" href="/assets/logo-dark.svg" download><div className="download-preview dark-logo"><img src="/assets/logo-dark.svg" alt="" loading="lazy" /></div><div className="download-label"><div><strong>White logotype</strong><small>SVG file</small></div><span aria-hidden="true">↓</span></div></a><a className="download-card" href="/assets/social-campaigns.webp" download><div className="download-preview "><img src="/assets/social-campaigns.webp" alt="" loading="lazy" /></div><div className="download-label"><div><strong>Campaign artwork</strong><small>WEBP file</small></div><span aria-hidden="true">↓</span></div></a><a className="download-card" href="/assets/social-profile.webp" download><div className="download-preview "><img src="/assets/social-profile.webp" alt="" loading="lazy" /></div><div className="download-label"><div><strong>Digital identity</strong><small>WEBP file</small></div><span aria-hidden="true">↓</span></div></a><a className="download-card" href="/assets/stationery.webp" download><div className="download-preview "><img src="/assets/stationery.webp" alt="" loading="lazy" /></div><div className="download-label"><div><strong>Stationery</strong><small>WEBP file</small></div><span aria-hidden="true">↓</span></div></a><a className="download-card" href="/assets/usb-accessories.webp" download><div className="download-preview "><img src="/assets/usb-accessories.webp" alt="" loading="lazy" /></div><div className="download-label"><div><strong>Accessories</strong><small>WEBP file</small></div><span aria-hidden="true">↓</span></div></a></div>

<PdfManual /></div>
</section>
 );
}
