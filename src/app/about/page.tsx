import type { Metadata } from "next";
import Link from "next/link";
import { ArrowIcon } from "@/components/ArrowIcon";
import { SITE_OG } from "@/lib/site";

export const metadata: Metadata = {
  title: "About Aperion Advisory | Pharmaceutical Strategy and Execution",
  description:
    "Learn about Aperion Pharma Ltd and Aperion Advisory, a pharmaceutical strategy and market-entry practice grounded in local market knowledge and practical execution experience.",
  openGraph: SITE_OG,
  twitter: { card: "summary" },
};

export default function AboutPage() {
  return (
    <main id="main">
      <section className="hero">
        <div className="wrap">
          <div>
            <h1>Pharmaceutical insight grounded in market realities.</h1>
            <p>
              Aperion helps pharmaceutical businesses make better market-entry,
              launch and supply decisions in Nigeria and across West Africa. Our
              Advisory practice combines local market knowledge with practical
              experience in regulation, sourcing, partnerships and distribution.
            </p>
          </div>
          <img
            src="/assets/sourcing-daylight.webp"
            alt="A healthcare professional reviewing pharmaceutical packaging"
          />
        </div>
      </section>

      <section className="feature wash">
        <div className="wrap">
          <div>
            <small>Who we are</small>
            <h2>
              An understanding of the industry. A focus on what it takes to
              execute.
            </h2>
            <p>
              Aperion Pharma Ltd is an Africa-focused pharmaceutical and
              healthcare company founded in 2024. Through Aperion Advisory, we
              support manufacturers, investors and distributors with
              market-entry strategy, product launch planning, partner assessment
              and supply-related decisions.
            </p>
            <p>
              Our perspective is informed by more than 25 years of combined
              pharmaceutical experience, including commercial strategy, product
              launches, market development and strategic partnerships across
              Nigeria and Ghana.
            </p>
            <p>
              Our practical understanding of sourcing, manufacturing partners,
              logistics and distribution helps ensure that our recommendations
              reflect the realities of bringing pharmaceutical products to
              market.
            </p>
          </div>
        </div>
      </section>

      <section className="feature image">
        <div className="wrap">
          <div>
            <small>Our story</small>
            <h2>Built around the decisions that shape market success.</h2>
            <p>
              Our experience in the pharmaceutical industry has shown us that a
              promising product is only one part of a successful business.
              Organisations also need to understand the market, navigate the
              regulatory environment, select the right partners and build a
              route to sustainable supply.
            </p>
            <p>
              Aperion was established to bring these considerations together. We
              help clients assess opportunities, make informed decisions and
              develop plans that can be translated into action.
            </p>
          </div>
          <img src="/assets/advisory-daylight.webp" alt="" />
        </div>
      </section>

      <section className="dark">
        <div className="wrap">
          <div className="grid pair">
            <article>
              <small>Our vision</small>
              <p>
                To contribute to a pharmaceutical and healthcare ecosystem where
                sound strategy, responsible partnerships and reliable supply
                support better health outcomes.
              </p>
            </article>
            <article>
              <small>Our mission</small>
              <p>
                We help healthcare businesses turn market opportunities into
                regulatory compliant, commercially sound and executable plans.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section>
        <div className="wrap">
          <small>Our values</small>
          <h2>The principles that guide our advice and delivery.</h2>
          <div className="grid">
            <article>
              <h3>Integrity</h3>
              <p>
                We act honestly and transparently. We make our assumptions
                clear, disclose relevant interests and approach partner
                assessments objectively.
              </p>
            </article>
            <article>
              <h3>Quality</h3>
              <p>
                We bring rigour and attention to detail to our analysis,
                recommendations and delivery. We take quality seriously in the
                products and partners considered through our work.
              </p>
            </article>
            <article>
              <h3>Reliability</h3>
              <p>
                We set clear expectations, communicate openly and take our
                commitments seriously. Our clients should understand what we
                will deliver, when and how.
              </p>
            </article>
            <article>
              <h3>Partnership</h3>
              <p>
                We build constructive working relationships based on respect,
                trust and shared objectives. We listen, collaborate and keep the
                client&apos;s business context at the centre of our work.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="end">
        <div className="wrap">
          <small>Aperion Advisory</small>
          <h2>
            Aperion Advisory is the strategy and market-entry practice of
            Aperion Pharma Ltd.
          </h2>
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
