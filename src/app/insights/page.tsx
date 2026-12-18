import type { Metadata } from "next";
import Link from "next/link";
import { ArrowIcon } from "@/components/ArrowIcon";
import { SITE_OG } from "@/lib/site";

export const metadata: Metadata = {
  title: "Pharmaceutical Market Entry Insights in Nigeria | Aperion Advisory",
  description:
    "Practical perspectives on pharmaceutical market entry, NAFDAC registration pathways, partner selection, contract manufacturing, launch strategy and commercial due diligence.",
  openGraph: SITE_OG,
  twitter: { card: "summary" },
};

export default function InsightsPage() {
  return (
    <main id="main">
      <section className="hero">
        <div className="wrap">
          <div>
            <h1>Insight for better pharmaceutical decisions.</h1>
            <p>
              Explore practical perspectives on the questions manufacturers,
              investors and distributors should consider when entering Nigeria,
              launching products and building reliable supply.
            </p>
          </div>
          <img src="/assets/supply-daylight.webp" alt="" />
        </div>
      </section>

      <section className="wash">
        <div className="wrap">
          <small>Content themes</small>
          <div className="grid">
            <article>
              <h3>Market entry in Nigeria</h3>
              <p>
                Understand the market opportunity, competitive context and
                considerations that shape an informed entry decision.
              </p>
            </article>
            <article>
              <h3>Regulation and registration pathways</h3>
              <p>
                Explore regulatory routes, dossier readiness, approval
                considerations and the importance of building regulatory
                assumptions into launch planning.
              </p>
            </article>
            <article>
              <h3>Partner selection</h3>
              <p>
                Consider how to identify and assess local partners, define
                selection criteria and establish effective working
                relationships.
              </p>
            </article>
            <article>
              <h3>Contract manufacturing and supply</h3>
              <p>
                Understand the considerations involved in assessing
                manufacturing capability, quality systems, capacity, minimum
                order quantities and commercial terms.
              </p>
            </article>
            <article>
              <h3>Launch and commercial strategy</h3>
              <p>
                Explore pricing, channel strategy, healthcare professional
                engagement and the commercial decisions that influence launch
                performance.
              </p>
            </article>
            <article>
              <h3>Commercial due diligence</h3>
              <p>
                Consider the market, regulatory, partner and supply questions
                that help investors evaluate pharmaceutical opportunities.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="end">
        <div className="wrap">
          <h2>Working through a market or launch decision?</h2>
          <p>Let&apos;s discuss the questions you need to answer.</p>
          <div className="actions">
            <Link className="btn" href="/contact#enquiry">
              Discuss your opportunity
              <ArrowIcon />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
