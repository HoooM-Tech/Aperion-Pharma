"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { FOOTER_LINKS } from "@/lib/site";

export function SiteFooter() {
  const pathname = usePathname();

  return (
    <footer>
      <div className="wrap">
        <div>
          <Link href="/" aria-label="Aperion home">
            <img width={162} src="/assets/wordmark.png" alt="Aperion" />
          </Link>
          <p>
            Aperion Advisory is the strategy and market-entry practice of
            Aperion Pharma Ltd.
          </p>
          <p>
            Pharmaceutical strategy for entering Nigeria, launching products and
            building supply that lasts.
          </p>
        </div>
        <div className="links">
          {FOOTER_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={
                item.href === "/privacy-policy" && pathname === "/privacy-policy"
                  ? "page"
                  : undefined
              }
            >
              {item.label}
            </Link>
          ))}
        </div>
      </div>
      <div className="wrap bottom">
        Lagos, Nigeria <span>© 2026 Aperion Pharma Ltd. All rights reserved.</span>
      </div>
    </footer>
  );
}
