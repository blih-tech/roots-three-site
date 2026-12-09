import Link from "next/link";
export default function ManualSection(){
 return (
<section className="panel landing-panel" id="manual">
<div className="media-stack">
<figure className="artwork"><Link href="/visual-application"><img src="/assets/social-campaigns.webp" alt="Roots Three automotive, electric charging and tyre campaigns" loading="eager" /></Link><figcaption><strong>Roots Three in action</strong><Link href="/visual-application">Explore visual applications ↗</Link></figcaption></figure>
<figure className="artwork"><Link href="/stationery"><img src="/assets/stationery.webp" alt="Roots Three stationery and corporate identity" loading="lazy" /></Link><figcaption><strong>Corporate identity</strong><Link href="/stationery">Explore stationery ↗</Link></figcaption></figure>
<figure className="artwork"><Link href="/media-kit"><img src="/assets/social-profile.webp" alt="Roots Three digital brand identity" loading="lazy" /></Link><figcaption><strong>Digital identity</strong><Link href="/media-kit">Explore media kit ↗</Link></figcaption></figure>
</div>
</section>
 );
}
