import Link from "next/link";
import Image from "next/image";

export default function BrandSection() {
  return (
    <section className="panel essence-panel" id="brand">
      <div className="essence">
        <Image
          src="/assets/Modern Couple Examines Orange SUV.png"
          alt=""
          fill
          style={{ objectFit: "cover", objectPosition: "right center" }}
          sizes="(max-width: 680px) 100vw, 60vw"
          quality={85}
        />
        <div className="essence-copy">
          <span className="hero-kicker">01 / ROOTS THREE®</span>
          <h1>Roots Three® — Brand Essence</h1>
          <p>
            Roots Three is a diversified Ethiopian holding platform that brings
            local expertise and international partnerships together. Our
            identity is rooted in structural strength, reliability and the
            ambition to move forward with purpose.
          </p>
          <p>
            Our visual and verbal identity connects strategic vision with local
            execution. From corporate communications to mobility campaigns,
            every touchpoint should express stability, innovation and corporate
            leadership.
          </p>
          <h2>Our purpose.</h2>
          <p>
            Connect global standards with local expertise to support lasting
            industrial and mobility platforms in Ethiopia.
          </p>
          <h2>Our direction.</h2>
          <p>
            Build on a strong foundation while expanding into new opportunities
            through collaboration and purposeful innovation.
          </p>
          <h2>Our principles.</h2>
          <p>
            Structural strength, reliability, collaboration and a long-term
            approach to growth.
          </p>
          <Link className="essence-link" href="/framework">
            Explore the design framework ↗
          </Link>
        </div>
      </div>
    </section>
  );
}
