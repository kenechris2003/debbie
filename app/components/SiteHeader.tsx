import Link from "next/link";
import { site } from "@/lib/site";

const links = [
  { label: "Work", href: "/work" },
  { label: "Services", href: "/#services" },
  { label: "About", href: "/#about" },
  { label: "Clients", href: "/#clients", wideOnly: true },
];

export default function SiteHeader() {
  return (
    <header className="header">
      <div className="header__bar">
        <Link href="/" className="logo" aria-label={`${site.name}, home`}>
          <span className="logo__mark" aria-hidden="true">
            D<span>I</span>
          </span>
          <span className="logo__name">{site.name}</span>
        </Link>
        <nav aria-label="Main">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={l.wideOnly ? "wide-only" : undefined}
            >
              {l.label}
            </Link>
          ))}
          <Link href="/#contact" className="btn btn--small">
            Contact
          </Link>
        </nav>
      </div>
    </header>
  );
}
