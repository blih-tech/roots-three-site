import Link from "next/link";
export default function VisualApplicationSection(){
 return (
<section className="panel" id="visual-application">
<div className="panel-heading"><span className="eyebrow">05 / Brand in action</span><h1>Visual application.</h1><p className="intro">Explore Roots Three campaign concepts, automotive imagery and digital brand touchpoints.</p></div>
<div className="media-stack">
<figure className="artwork"><img src="/assets/social-campaigns.webp" alt="Roots Three automotive, electric charging and tyre advertising concepts" loading="lazy" /><figcaption><strong>Automotive &amp; mobility campaigns</strong><span>Campaign design</span></figcaption></figure>
<figure className="artwork"><img src="/assets/social-profile.webp" alt="Roots Three digital and social media profile design" loading="lazy" /><figcaption><strong>Digital brand presence</strong><span>Social media design</span></figcaption></figure>
<figure className="artwork"><img src="/assets/cars.webp" alt="Automotive showroom and vehicles" loading="lazy" /><figcaption><strong>Automotive imagery</strong><span>Mobility</span></figcaption></figure>
<figure className="artwork"><img src="/assets/truck.webp" alt="Commercial transport and logistics imagery" loading="lazy" /><figcaption><strong>Transport and logistics</strong><span>Brand imagery</span></figcaption></figure>
<figure className="artwork"><img src="/assets/stationery.webp" alt="Roots Three corporate stationery and presentation materials" loading="lazy" /><figcaption><strong>Corporate touchpoints</strong><Link href="/stationery">View stationery ↗</Link></figcaption></figure>
</div>
</section>
 );
}
