import type { Metadata } from "next";
import { ArrowIcon } from "@/components/ArrowIcon";
import { EnquiryForm } from "@/components/EnquiryForm";
import {
  CONTACT_EMAIL,
  CONTACT_PHONE_DISPLAY,
  CONTACT_PHONE_HREF,
  SITE_OG,
} from "@/lib/site";

export const metadata: Metadata = {
  title: "Discuss Your Pharmaceutical Market Opportunity | Aperion Advisory",
  description:
    "Contact Aperion Advisory to discuss pharmaceutical market entry, product launch strategy, partner assessment and supply opportunities in Nigeria.",
  openGraph: SITE_OG,
  twitter: { card: "summary" },
};

export default function ContactPage() {
  return (
    <main id="main">
      <section className="hero">
        <div className="wrap">
          <div>
            <h1>Discuss your opportunity.</h1>
            <p>
              Tell us what you are evaluating, where you are in the process and
              the decision you need to make. We will review your enquiry and
              respond with the appropriate next step.
            </p>
            <a className="btn" href="#enquiry">
              Discuss your opportunity
              <ArrowIcon />
            </a>
          </div>
          <img src="/assets/contact-light.webp" alt="" />
        </div>
      </section>

      <section className="wash contact">
        <div className="wrap">
          <EnquiryForm />
          <aside>
            <small>Contact details</small>
            <p>Aperion Pharma Ltd | Lagos, Nigeria</p>
            <p>
              <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
              <br />
              <a href={CONTACT_PHONE_HREF}>{CONTACT_PHONE_DISPLAY}</a>
            </p>
            <small>Confidentiality</small>
            <p>
              We treat the information you share with care. If your enquiry
              involves commercially sensitive information or parties with
              potentially competing interests, please tell us so we can discuss
              the appropriate next step. We will clarify relevant interests and
              any potential conflicts before proceeding.
            </p>
            <small>Other enquiries</small>
            <p>
              For product sourcing or distribution enquiries, please select
              “Other” in the form and describe the nature of your request.
            </p>
          </aside>
        </div>
      </section>
    </main>
  );
}
