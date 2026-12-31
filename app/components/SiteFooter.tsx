import { site } from "@/lib/site";

const profiles = [
  { label: "LinkedIn", href: site.linkedin },
  { label: "Instagram", href: site.instagram },
].filter((p): p is { label: string; href: string } => Boolean(p.href));

export default function SiteFooter() {
  return (
    <footer className="footer">
      <div className="footer__bar">
        <p>&copy; {site.name}. All rights reserved.</p>
        <ul>
          {profiles.map((p) => (
            <li key={p.label}>
              <a href={p.href} className="link">
                {p.label}
              </a>
            </li>
          ))}
          <li>
            <a href={`mailto:${site.email}`} className="link">
              Email
            </a>
          </li>
        </ul>
      </div>
    </footer>
  );
}
