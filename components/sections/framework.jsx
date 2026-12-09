import Link from "next/link";
export default function FrameworkSection(){
 return (
<section className="panel standalone framework-page" id="framework">
<div className="framework-hero"><div><span className="eyebrow">Roots Three® / The design framework</span><h1>Built on a strong foundation.</h1><p>Our design system connects structural strength, innovation and purposeful simplicity across every Roots Three touchpoint.</p></div><img src="/assets/pattern.webp" alt="Roots Three graphic pattern" loading="lazy" /></div>
<div className="page-inner"><div className="page-intro"><span className="eyebrow">The design system</span><h2>One identity.<br />Every expression.</h2><p className="intro">A foundational framework for designers and channel teams, supporting visual and verbal consistency across digital campaigns, corporate documents, signage and partner collateral.</p></div>
<div className="principle-grid"><article><span>01</span><h3>Consistency</h3><p>Maintain a coherent identity across communication channels and markets.</p></article><article><span>02</span><h3>Grid &amp; color</h3><p>Use structured layouts, visual rhythm and a disciplined color framework to make content clear and easy to navigate.</p></article><article><span>03</span><h3>Restraint</h3><p>Remove non-essential elements and preserve focus, structural clarity and purposeful simplicity.</p></article></div>
<div className="feature-split"><img src="/assets/orange.webp" alt="Roots Three expressive orange artwork" loading="lazy" /><div><span className="eyebrow">The visual language</span><h2>Energy meets structure.</h2><p className="intro">Our corporate navy communicates stability, while red-orange brings momentum. Geometric patterns and carefully considered typography unify the system.</p><Link href="/color" className="action primary">Explore the color system ↗</Link></div></div></div>
</section>
 );
}
