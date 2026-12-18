import type { Metadata } from "next";
import Link from "next/link";
import { ArrowIcon } from "@/components/ArrowIcon";
import { SITE_OG } from "@/lib/site";

export const metadata: Metadata = {
  title: "Our Process | Pharmaceutical Advisory and Market Entry Support",
  description:
    "See how Aperion Advisory scopes, assesses, plans and supports pharmaceutical market-entry and launch engagements.",
  openGraph: SITE_OG,
  twitter: { card: "summary" },
};

export default function HowWeWorkPage() {
  return (
    <main id="main">
      <section className="hero">
        <div className="wrap">
          <div>
            <h1>
              Structured thinking. Practical outputs. Clear next steps.
            </h1>
            <p>
              Our approach is phased and focused on the decision you need to
              make. We agree on the scope, assess the opportunity, develop a
              plan and support execution where required.
            </p>
            <div className="actions">
              <Link className="btn" href="/contact#enquiry">
                Discuss your opportunity
                <ArrowIcon />
              </Link>
            </div>
          </div>
          <img
            src="/assets/logistics-daylight.webp"
            alt="An aisle of neatly organised pharmaceutical stock"
          />
        </div>
      </section>

      <section className="wash">
        <div className="wrap">
          <div className="steps">
            <article>
              <h3>
                <b>01.</b> Scope
              </h3>
              <div>
                <p>
                  We begin by understanding your business, objectives, product
                  and target market. Together, we define the decision the work
                  must support, the questions to answer and the boundaries of
                  the engagement.
                </p>
                <p className="output">
                  Output: Agreed scope, deliverables, timeline and workplan.
                </p>
              </div>
            </article>
            <article>
              <h3>
                <b>02.</b> Diagnose
              </h3>
              <div>
                <p>
                  We assess the relevant market, regulatory pathway, commercial
                  assumptions, supply options and partner landscape. The work is
                  tailored to the opportunity rather than driven by a generic
                  checklist.
                </p>
                <p className="output">
                  Output: Structured assessment of the opportunity, constraints,
                  assumptions and risks.
                </p>
              </div>
            </article>
            <article>
              <h3>
                <b>03.</b> Plan
              </h3>
              <div>
                <p>
                  We translate the findings into a practical roadmap.
                  Recommendations are prioritised and linked to the decisions,
                  resources and milestones required to move forward.
                </p>
                <p className="output">
                  Output: A tailored deliverable such as a market assessment,
                  regulatory route map, partner shortlist or launch plan.
                </p>
              </div>
            </article>
            <article>
              <h3>
                <b>04.</b> Execute
              </h3>
              <div>
                <p>
                  Where agreed, we support implementation through defined
                  workstreams, partner engagements and progress reviews.
                  Execution support is scoped separately so expectations and
                  responsibilities remain clear.
                </p>
                <p className="output">
                  Output: agreed implementation support and progress against
                  defined milestones.
                </p>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className="feature image">
        <div className="wrap">
          <div>
            <small>Engagement principles</small>
            <h2>Clear scope. Transparent advice. Practical delivery.</h2>
            <ul>
              <li>We agree on deliverables and timelines before work begins.</li>
              <li>
                We distinguish verified information, assumptions and
                recommendations.
              </li>
              <li>We communicate risks and limitations clearly.</li>
              <li>
                We disclose relevant interests and discuss potential conflicts.
              </li>
              <li>
                We tailor the work to the decision and stage of the opportunity.
              </li>
            </ul>
          </div>
          <img src="/assets/advisory-daylight.webp" alt="" />
        </div>
      </section>

      <section className="end">
        <div className="wrap">
          <h2>Have a decision you need to move forward?</h2>
          <p>
            Tell us what you are evaluating and we will outline the right next
            step.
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
