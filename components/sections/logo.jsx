import Link from "next/link";
export default function LogoSection(){
 return (
<section className="panel" id="logo">
<div className="panel-heading"><span className="eyebrow">02 / The logotype</span><h1>Our logo.</h1><p className="intro">The structural three-pillar logotype expresses strength and stability. Use the existing brand artwork without altering its proportions, orientation or colors.</p></div>
<div className="logo-grid"><figure><div className="logo-tile"><img src="/assets/logo-light.svg" alt="Roots Three dark logotype on a light background" /></div><figcaption><strong>Light background</strong><a href="/assets/logo-light.svg" download>Download SVG ↓</a></figcaption></figure><figure><div className="logo-tile dark"><img src="/assets/logo-dark.svg" alt="Roots Three white logotype on corporate navy" /></div><figcaption><strong>Dark background</strong><a href="/assets/logo-dark.svg" download>Download SVG ↓</a></figcaption></figure></div>
<div className="section-copy"><h2>Usage standards.</h2><div className="rule-list"><article><h3>Clear space</h3><p>Keep sufficient breathing room around the logotype and follow the clear-space diagrams in the original brand manual.</p></article><article><h3>Minimum size</h3><p>Primary combination mark: 120 px on screen or 35 mm in print. Icon only: 32 px on screen or 12 mm in print.</p></article><article><h3>Incorrect usage</h3><p>Do not stretch, rotate, recolor, outline, distort, apply artificial shadows or place the logo over low-contrast or busy imagery.</p></article><article><h3>Logotype typography</h3><p>The custom MiseryCase all-caps logotype is supplied as artwork and should not be recreated with a substitute font.</p></article></div></div>
</section>
 );
}
