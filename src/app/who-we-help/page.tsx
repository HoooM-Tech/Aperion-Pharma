import type { Metadata } from "next";
import Link from "next/link";
import { ArrowIcon } from "@/components/ArrowIcon";
import { SITE_OG } from "@/lib/site";

export const metadata: Metadata = {
  title:
    "Who We Help | Pharmaceutical Manufacturers, Investors and Distributors",
  description:
    "Aperion Advisory supports pharmaceutical manufacturers, investors and distributors evaluating market entry, product launches and supply options in Nigeria.",
  openGraph: SITE_OG,
  twitter: { card: "summary" },
};

export default function WhoWeHelpPage() {
  return (
    <main id="main">
      <section className="hero">
        <div className="wrap">
          <div>
            <h1 className="audience-title">
              Different businesses.
              <br />
              Critical decisions.
              <br />
              Practical
              <br />
              Pharmaceutical insight.
            </h1>
            <p>
              We work with manufacturers, investors and distributors who need to
              understand the Nigerian market, assess opportunities and make
              informed commercial and supply decisions.
            </p>
            <div className="actions">
              <Link className="btn" href="/contact#enquiry">
                Discuss your opportunity
                <ArrowIcon />
              </Link>
            </div>
          </div>
          <img src="/assets/partner-editorial.webp" alt="" />
        </div>
      </section>

      <section className="feature wash image">
        <div className="wrap">
          <div>
            <small>Manufacturers</small>
            <h2>Entering the Nigerian pharmaceutical market?</h2>
            <p>
              A new market brings questions about demand, regulation, local
              partners, pricing and route to market. We help you assess the
              opportunity and build a practical entry and launch plan.
            </p>
            <p>
              Support may include market assessment, regulatory route mapping,
              partner identification and assessment, launch planning and
              sourcing or manufacturing partner evaluation.
            </p>
            <Link className="text" href="/contact?role=Manufacturer#enquiry">
              Discuss your opportunity
              <ArrowIcon />
            </Link>
          </div>
          <img src="/assets/sourcing-daylight.webp" alt="" />
        </div>
      </section>

      <section className="feature reverse image">
        <div className="wrap">
          <div>
            <small>Investors</small>
            <h2>Considering a pharmaceutical investment?</h2>
            <p>
              Before committing capital, you need a clear view of the
              opportunity, market assumptions and execution risks. We help
              investors assess commercial potential and understand the
              regulatory, partner and supply requirements behind a viable plan.
            </p>
            <p>
              Support may include market validation, commercial due diligence
              inputs, opportunity assessment, supply and manufacturing
              assessment, and launch-roadmap development.
            </p>
            <Link className="text" href="/contact?role=Investor#enquiry">
              Discuss your opportunity
              <ArrowIcon />
            </Link>
          </div>
          <img src="/assets/advisory-daylight.webp" alt="" />
        </div>
      </section>

      <section className="feature wash image">
        <div className="wrap">
          <div>
            <small>Distributors</small>
            <h2>Looking to expand your product portfolio?</h2>
            <p>
              Portfolio growth requires more than identifying a product. It
              requires a view of demand, competitive positioning, sourcing
              options, manufacturing capability and commercial terms.
            </p>
            <p>
              We support product opportunity assessment, private-label sourcing
              strategy and contract manufacturer identification and assessment.
            </p>
            <Link className="text" href="/contact?role=Distributor#enquiry">
              Discuss your opportunity
              <ArrowIcon />
            </Link>
          </div>
          <img src="/assets/logistics-daylight.webp" alt="" />
        </div>
      </section>

      <section className="end">
        <div className="wrap">
          <h2>Let&apos;s start with the decision you need to make.</h2>
          <p>
            Share a little about your organisation, product and objectives. We
            will help identify the most useful next step.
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
