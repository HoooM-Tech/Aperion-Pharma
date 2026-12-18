import type { Metadata } from "next";
import Link from "next/link";
import { ArrowIcon } from "@/components/ArrowIcon";
import { SITE_OG } from "@/lib/site";

export const metadata: Metadata = {
  title: "Pharmaceutical Supply Capability | Aperion Pharma Ltd",
  description:
    "Explore Aperion's practical experience in pharmaceutical sourcing, manufacturer assessment, logistics and distribution in support of market-entry and launch execution.",
  openGraph: SITE_OG,
  twitter: { card: "summary" },
};

export default function SupplyCapabilityPage() {
  return (
    <main id="main">
      <section className="hero">
        <div className="wrap">
          <div>
            <h1>Supply knowledge that strengthens strategy.</h1>
            <p>
              Our understanding of pharmaceutical sourcing, manufacturing
              partners, logistics and distribution helps us develop market-entry
              and launch recommendations grounded in operational realities.
            </p>
          </div>
          <img src="/assets/home-daylight.webp" alt="" />
        </div>
      </section>

      <section className="wash">
        <div className="wrap">
          <small>Execution support</small>
          <h2>From partner assessment to supply planning.</h2>
          <div className="grid">
            <article>
              <h3>Sourcing and partner assessment</h3>
              <p>
                We help define sourcing requirements, identify potential
                partners and assess options against relevant quality, capability
                and commercial considerations.
              </p>
            </article>
            <article>
              <h3>Contract manufacturing assessment</h3>
              <p>
                We support the identification and evaluation of contract
                manufacturing options, considering relevant manufacturing
                capability, quality systems, registrations, capacity, minimum
                order quantities and commercial terms.
              </p>
            </article>
            <article>
              <h3>Supply and distribution understanding</h3>
              <p>
                We consider the practical requirements of product handling,
                logistics, channel structure and distribution when developing
                launch and supply recommendations.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="feature image">
        <div className="wrap">
          <div>
            <small>How this connects to Advisory</small>
            <h2>Advice informed by the realities of execution.</h2>
            <p>
              Supply considerations are part of a credible pharmaceutical
              strategy. Our practical understanding helps clients identify
              issues early, assess trade-offs and plan for continuity and scale.
            </p>
            <p>
              Where a client requires additional sourcing or supply support, the
              scope and commercial arrangement will be discussed separately and
              transparently.
            </p>
            <div className="actions">
              <Link className="btn" href="/contact#enquiry">
                Discuss your opportunity
                <ArrowIcon />
              </Link>
              <Link className="btn outline" href="/advisory">
                Explore Advisory
                <ArrowIcon />
              </Link>
            </div>
          </div>
          <img src="/assets/partner-editorial.webp" alt="" />
        </div>
      </section>
    </main>
  );
}
