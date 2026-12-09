import Link from "next/link";
export default function TypographySection(){
 return (
<section className="panel" id="typography">
<div className="panel-heading"><span className="eyebrow">03 / The typeface</span><h1>Typography.</h1><p className="intro">A clean, modern type system for English and Amharic. Typeface previews use the named fonts when installed, otherwise browser fallback fonts.</p></div>
<div className="specimen"><h3>Helvetica Now Display</h3><p>Primary display typeface · Black / Medium / Regular</p><div className="sample">Built to stay.</div><div className="alphabet">ABCDEFGHIJKLMNOPQRSTUVWXYZ<br />abcdefghijklmnopqrstuvwxyz<br />0123456789 !@#$%&amp;</div></div>
<div className="specimen" style={{"fontFamily":"'Plus Jakarta Sans',Arial,sans-serif"}}><h3>Plus Jakarta Sans</h3><p>English · Digital content and interfaces</p><div className="sample">Aa Bb Cc</div><div className="alphabet">ABCDEFGHIJKLMNOPQRSTUVWXYZ<br />abcdefghijklmnopqrstuvwxyz<br />0123456789</div></div>
<div className="specimen ethiopic"><h3>Noto Sans Ethiopic</h3><p>Amharic · Sans serif</p><div className="sample" lang="am">ሀሁሂሃሄህ</div><div className="alphabet" lang="am">ለሉሊላሌልሎ ሐሑሒሓሔሕሖ</div></div>
<div className="specimen serif-ethiopic"><h3>Noto Serif Ethiopic</h3><p>Amharic · Serif</p><div className="sample" lang="am">ሀሁሂሃሄህ</div><div className="alphabet" lang="am">፩፪፫፬፭፮፯፰፱</div></div>
</section>
 );
}
