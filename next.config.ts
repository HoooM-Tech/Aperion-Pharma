import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  async redirects() {
    return [
      { source: "/index.html", destination: "/", permanent: true },
      { source: "/advisory.html", destination: "/advisory", permanent: true },
      { source: "/who-we-help.html", destination: "/who-we-help", permanent: true },
      { source: "/how-we-work.html", destination: "/how-we-work", permanent: true },
      { source: "/about.html", destination: "/about", permanent: true },
      { source: "/insights.html", destination: "/insights", permanent: true },
      {
        source: "/supply-capability.html",
        destination: "/supply-capability",
        permanent: true,
      },
      { source: "/contact.html", destination: "/contact", permanent: true },
      {
        source: "/privacy-policy.html",
        destination: "/privacy-policy",
        permanent: true,
      },
      // Legacy redirects preserved from site/partners.html and site/what-we-do.html
      { source: "/partners", destination: "/who-we-help", permanent: true },
      { source: "/partners.html", destination: "/who-we-help", permanent: true },
      { source: "/what-we-do", destination: "/supply-capability", permanent: true },
      {
        source: "/what-we-do.html",
        destination: "/supply-capability",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
