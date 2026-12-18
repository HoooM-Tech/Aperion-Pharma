import type { Metadata } from "next";
import Link from "next/link";
import { ArrowIcon } from "@/components/ArrowIcon";
import { SITE_OG } from "@/lib/site";

export const metadata: Metadata = {
  title:
    "Aperion Advisory | Pharmaceutical Market Entry and Launch Strategy in Nigeria",
  description:
    "Aperion Advisory helps pharmaceutical manufacturers, investors and distributors enter Nigeria, plan product launches, assess partners and secure reliable supply.",
  openGraph: SITE_OG,
  twitter: { card: "summary" },
};

export default function HomePage() {
  return (
    <main id="main">
      <section className="home">
        <div className="wrap">
          <div>
            <h1>
              Enter Nigeria with a pharmaceutical strategy built for execution.
            </h1>
            <p>
              Aperion Advisory helps manufacturers, investors and distributors
              validate opportunities, navigate market entry, launch products and
              secure supply.
            </p>
            <div className="actions">
              <Link className="btn" href="/contact#enquiry">
                Discuss your opportunity
                <ArrowIcon />
              </Link>
              <Link className="btn outline" href="/advisory#services">
                See our Advisory services
                <ArrowIcon />
              </Link>
            </div>
          </div>
          <figure>
            <img src="/assets/advisory-daylight.webp" alt="" />
          </figure>
          <dl>
            <div>
              <dt>25+ years</dt>
              <dd>Combined pharmaceutical experience</dd>
            </div>
            <div>
              <dt>West Africa</dt>
              <dd>Launch experience</dd>
            </div>
            <div>
              <dt>Pharmacist-led</dt>
              <dd>Commercial and clinical insight</dd>
            </div>
            <div>
              <dt>Nigeria-focused</dt>
              <dd>Local market knowledge</dd>
            </div>
          </dl>
        </div>
      </section>

      <section className="wash">
        <div className="wrap">
          <small>The challenge</small>
          <h2>A strong product is only the starting point.</h2>
          <p>
            Entering a market and building a sustainable pharmaceutical business
            takes more than a promising product. Regulatory pathway, supply
            decisions and distribution economics all shape whether an
            opportunity can become a successful launch.
          </p>
          <div className="grid">
            <article>
              <h3>Regulation</h3>
              <p>
                Registration routes, dossier requirements and approval timelines
                can change the shape and timing of a launch. The right plan
                starts with a clear understanding of the regulatory pathway.
              </p>
            </article>
            <article>
              <h3>Supply</h3>
              <p>
                Product quality, minimum order quantities and local
                manufacturing options affect cost, continuity and the ability to
                scale.
              </p>
            </article>
            <article>
              <h3>Distribution</h3>
              <p>
                Pricing, channel economics and route-to-market decisions
                influence whether a product can compete and reach the people who
                need it.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section>
        <div className="wrap">
          <small>Our advisory services</small>
          <h2>The decisions behind a successful pharmaceutical launch.</h2>
          <div className="grid">
            <article>
              <h3>Market entry strategy</h3>
              <p>
                Understand the opportunity before you commit. We support market
                sizing, opportunity assessment, regulatory route mapping and
                local partner selection to help you make informed entry
                decisions.
              </p>
            </article>
            <article>
              <h3>Product launch</h3>
              <p>
                Turn market understanding into a practical launch plan. We
                support go-to-market strategy, channel planning, pricing
                considerations and healthcare professional engagement.
              </p>
            </article>
            <article>
              <h3>Sourcing and contract manufacturer selection</h3>
              <p>
                Make informed supply decisions. We help identify, shortlist and
                assess sourcing and contract manufacturing partners against
                relevant quality, capability, registration, minimum-order and
                commercial considerations.
              </p>
            </article>
          </div>
          <Link className="text" href="/advisory#services">
            Explore Advisory services
            <ArrowIcon />
          </Link>
        </div>
      </section>

      <section className="dark">
        <div className="wrap">
          <small>Who we help</small>
          <h2>Support for the decisions you need to make.</h2>
          <div className="grid">
            <article>
              <h3>Manufacturers</h3>
              <p>
                Entering Nigeria? Understand the market, map the regulatory
                route, select local partners and build a launch plan before
                committing any investments.
              </p>
              <Link className="text" href="/contact?role=Manufacturer#enquiry">
                Discuss your opportunity
                <ArrowIcon />
              </Link>
            </article>
            <article>
              <h3>Investors</h3>
              <p>
                Assessing a pharmaceutical opportunity? Validate the market,
                understand the risks and decide what needs to be true before you
                invest.
              </p>
              <Link className="text" href="/contact?role=Investor#enquiry">
                Discuss your opportunity
                <ArrowIcon />
              </Link>
            </article>
            <article>
              <h3>Distributors</h3>
              <p>
                Expanding your portfolio? Evaluate product opportunities,
                explore private-label options and assess contract manufacturers
                and supply partners.
              </p>
              <Link className="text" href="/contact?role=Distributor#enquiry">
                Discuss your opportunity
                <ArrowIcon />
              </Link>
            </article>
          </div>
        </div>
      </section>

      <section>
        <div className="wrap">
          <small>How we work</small>
          <h2>A clear process. Practical outputs. Decisions you can act on.</h2>
          <div className="steps">
            <article>
              <h3>
                <b>01.</b> Scope
              </h3>
              <div>
                <p>
                  We clarify your objectives, the decisions you need to make and
                  the questions the engagement must answer.
                </p>
              </div>
            </article>
            <article>
              <h3>
                <b>02.</b> Diagnose
              </h3>
              <div>
                <p>
                  We assess the market, regulatory pathway, supply options and
                  commercial considerations relevant to your opportunity.
                </p>
              </div>
            </article>
            <article>
              <h3>
                <b>03.</b> Plan
              </h3>
              <div>
                <p>
                  We translate the findings into practical recommendations,
                  priorities and next steps.
                </p>
              </div>
            </article>
            <article>
              <h3>
                <b>04.</b> Execute
              </h3>
              <div>
                <p>
                  Where agreed, we support implementation through partner
                  assessment, negotiations, launch planning and other defined
                  workstreams.
                </p>
              </div>
            </article>
          </div>
          <div className="actions">
            <Link className="btn" href="/contact#enquiry">
              Discuss your opportunity
              <ArrowIcon />
            </Link>
          </div>
        </div>
      </section>

      <section className="feature wash image">
        <div className="wrap">
          <div>
            <small>Execution capability</small>
            <h2>Strategy grounded in the realities of supply.</h2>
            <p>
              Good pharmaceutical strategy must work beyond the slide deck. Our
              experience across sourcing, manufacturer assessment, logistics and
              distribution helps us consider the practical requirements of
              quality, continuity, cost and route to market when developing
              recommendations.
            </p>
            <p>
              Where an engagement requires it, we can also support partner
              evaluation and agreed supply-related workstreams. Any advisory and
              supply roles are made clear at the outset.
            </p>
            <Link className="text" href="/supply-capability">
              Explore supply capability
              <ArrowIcon />
            </Link>
          </div>
          <img src="/assets/home-daylight.webp" alt="" />
        </div>
      </section>

      <section className="feature">
        <div className="wrap">
          <div>
            <small>Insights</small>
            <h2>Clear thinking for complex market decisions.</h2>
            <p>
              Explore practical perspectives on pharmaceutical market entry,
              NAFDAC and other regulators registration pathway, local partner
              selection, contract manufacturing, launch pricing and commercial
              due diligence.
            </p>
            <Link className="text" href="/insights">
              Explore insights
              <ArrowIcon />
            </Link>
          </div>
        </div>
      </section>

      <section className="end">
        <div className="wrap">
          <h2>Have a product, market or investment decision to make?</h2>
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
