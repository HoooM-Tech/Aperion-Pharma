export const SITE_OG = {
  title:
    "Aperion Advisory | Pharmaceutical Market Entry and Launch Strategy in Nigeria",
  description:
    "We help pharmaceutical manufacturers, investors and distributors validate opportunities, navigate market entry, launch products and secure reliable supply.",
  type: "website" as const,
};

export const CONTACT_EMAIL = "info@aperionpharma.com";
export const CONTACT_PHONE_DISPLAY = "+234 808 743 7245";
export const CONTACT_PHONE_HREF = "tel:+2348087437245";

export const NAV_LINKS = [
  { href: "/advisory", label: "Advisory" },
  { href: "/who-we-help", label: "Who we help" },
  { href: "/how-we-work", label: "How we work" },
  { href: "/about", label: "About" },
  { href: "/insights", label: "Insights" },
  { href: "/contact", label: "Contact" },
] as const;

export const FOOTER_LINKS = [
  { href: "/advisory", label: "Advisory" },
  { href: "/who-we-help", label: "Who we help" },
  { href: "/how-we-work", label: "How we work" },
  { href: "/about", label: "About" },
  { href: "/insights", label: "Insights" },
  { href: "/contact", label: "Contact" },
  { href: "/supply-capability", label: "Supply capability" },
  { href: "/privacy-policy", label: "Privacy policy" },
] as const;

export const ENQUIRY_ROLES = [
  "Manufacturer",
  "Investor",
  "Distributor",
  "Other",
] as const;
