import type { Metadata } from "next";
import Link from "next/link";
import { ArrowIcon } from "@/components/ArrowIcon";
import { SITE_OG } from "@/lib/site";

export const metadata: Metadata = {
  title:
    "Pharmaceutical Market Entry, Launch and Supply Strategy | Aperion Advisory",
  description:
    "Plan your pharmaceutical entry into Nigeria with market insight, launch strategy, partner assessment and practical supply planning from Aperion Advisory.",
  openGraph: SITE_OG,
  twitter: { card: "summary" },
};

export default function AdvisoryPage() {
  return (
    <main id="main">
      <section className="hero">
        <div className="wrap">
          <div>
            <h1>
              From market entry to the patient: pharmaceutical strategy built
              for Nigeria.
            </h1>
            <p>
              We help manufacturers, investors and distributors understand the
              opportunity, navigate market entry, plan product launches and
              build reliable supply routes.
            </p>
            <div className="actions">
              <Link className="btn" href="/contact#enquiry">
                Discuss your opportunity
                <ArrowIcon />
              </Link>
              <a className="btn outline" href="#services">
                Explore our services
                <ArrowIcon />
              </a>
            </div>
          </div>
          <img src="/assets/advisory-daylight.webp" alt="" />
        </div>
      </section>

      <section className="wash">
        <div className="wrap">
          <small>Who we help</small>
          <h2>The right advice for the decision in front of you.</h2>
          <div className="grid">
            <article>
              <h3>Manufacturers entering Nigeria</h3>
              <p>
                Understand the market, assess the regulatory pathway, identify
                suitable local partners and build a launch plan grounded in
                local commercial realities.
              </p>
            </article>
            <article>
              <h3>Investors assessing a pharmaceutical opportunity</h3>
              <p>
                Test the market opportunity, understand the risks and evaluate
                the commercial, regulatory and supply considerations before
                committing capital.
              </p>
            </article>
            <article>
              <h3>Distributors expanding a portfolio</h3>
              <p>
                Assess product opportunities, explore private-label sourcing and
                evaluate contract manufacturers and supply partners to support
                portfolio growth.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section>
        <div className="wrap">
          <small>The challenge</small>
          <h2>Three connected decisions can determine the outcome.</h2>
          <div className="grid">
            <article>
              <h3>Regulation</h3>
              <p>
                A market-entry plan needs to account for the applicable
                registration pathway, dossier readiness, relevant permits and
                approval timing. Regulatory assumptions should be tested early,
                not left until launch.
              </p>
            </article>
            <article>
              <h3>Supply</h3>
              <p>
                Quality standards, manufacturing capability, minimum order
                quantities, cost and continuity all affect whether a product can
                be supplied sustainably.
              </p>
            </article>
            <article>
              <h3>Distribution</h3>
              <p>
                Pricing, channel structure, margins and route-to-market choices
                influence commercial viability and product access.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="dark" id="services">
        <div className="wrap">
          <small>Services</small>
          <h2>Focused support across the pharmaceutical launch journey.</h2>
          <div className="grid">
            <article>
              <h3>Market entry strategy</h3>
              <p>
                We help you understand where the opportunity lies and what it
                will take to enter the market.
              </p>
              <ul>
                <li>Market sizing and opportunity assessment</li>
                <li>Market-entry options and commercial considerations</li>
                <li>
                  Regulatory route mapping and registration pathway assessment
                </li>
                <li>Local partner identification and assessment</li>
                <li>Market-entry recommendations and prioritised next steps</li>
              </ul>
            </article>
            <article>
              <h3>Product launch</h3>
              <p>
                We help translate market understanding into a launch approach
                that is commercially grounded and practical to execute.
              </p>
              <ul>
                <li>Go-to-market and channel strategy</li>
                <li>Pricing and commercial model considerations</li>
                <li>Launch planning and prioritisation</li>
                <li>Healthcare professional engagement strategy</li>
                <li>Launch readiness and execution planning</li>
              </ul>
            </article>
            <article>
              <h3>Sourcing and contract manufacturer selection</h3>
              <p>
                We help you assess supply options and identify partners whose
                capabilities align with your product and business requirements.
              </p>
              <ul>
                <li>Sourcing strategy and partner requirements</li>
                <li>Contract manufacturer identification and shortlisting</li>
                <li>
                  Assessment of relevant GMP status, registrations and
                  capabilities
                </li>
                <li>
                  Review of minimum order quantities, capacity and commercial
                  terms
                </li>
                <li>Partner evaluation and selection recommendations</li>
              </ul>
            </article>
          </div>
        </div>
      </section>

      <section>
        <div className="wrap">
          <small>How we work</small>
          <h2>Phased, focused and built around the decision you need to make.</h2>
          <div className="steps">
            <article>
              <h3>
                <b>01.</b> Scope
              </h3>
              <div>
                <p>
                  We agree on the business question, scope, deliverables,
                  timelines and measures of success.
                </p>
                <p className="output">
                  Output: Agreed scope of work, key questions and proposed
                  workplan.
                </p>
              </div>
            </article>
            <article>
              <h3>
                <b>02.</b> Diagnose
              </h3>
              <div>
                <p>
                  We review the market, regulatory considerations, supply
                  options and relevant commercial assumptions.
                </p>
                <p className="output">
                  Output: Structured assessment of the opportunity, constraints
                  and key risks.
                </p>
              </div>
            </article>
            <article>
              <h3>
                <b>03.</b> Plan
              </h3>
              <div>
                <p>
                  We turn the assessment into a practical roadmap with clear
                  priorities and decision points.
                </p>
                <p className="output">
                  Output: A tailored deliverable such as a market assessment,
                  regulatory route map, partner shortlist or launch plan,
                  depending on the agreed scope.
                </p>
              </div>
            </article>
            <article>
              <h3>
                <b>04.</b> Execute
              </h3>
              <div>
                <p>
                  Where included in the engagement, we support agreed
                  implementation activities and help maintain momentum through
                  defined milestones.
                </p>
                <p className="output">
                  Output: Execution support against the agreed workplan.
                </p>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className="feature wash image" id="why-aperion">
        <div className="wrap">
          <div>
            <small>Why Aperion</small>
            <h2>Industry understanding with an execution mindset.</h2>
            <p>
              Our perspective is shaped by pharmaceutical experience across
              Nigeria and Ghana, including commercial strategy, product
              launches, market development and partnerships. We combine local
              market understanding with practical knowledge of the decisions
              that affect supply and route to market.
            </p>
            <p>
              Our team brings over 25 years of combined pharmaceutical
              experience. We are pharmacist-led and bring commercial and
              clinical insight to the work.
            </p>
          </div>
          <img
            src="/assets/logistics-daylight.webp"
            alt="Shelves of packaged products in a distribution centre"
          />
        </div>
      </section>

      <section className="feature">
        <div className="wrap">
          <div>
            <small>Confidentiality and conflicts</small>
            <h2>Clear advice. Transparent interests.</h2>
            <p>
              We treat client information with care and discuss any actual or
              potential conflicts of interest openly. Where Aperion may also
              provide sourcing or supply support, the scope, role and commercial
              interests will be disclosed so clients can make informed
              decisions.
            </p>
          </div>
        </div>
      </section>

      <section className="end">
        <div className="wrap">
          <h2>Have a pharmaceutical opportunity to evaluate?</h2>
          <p>
            Tell us about your organisation, product and target market, and the
            decision you need to make. We will review your enquiry and respond
            with the appropriate next step.
          </p>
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
