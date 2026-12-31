import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Edited from "@/app/components/Edited";
import JsonLd from "@/app/components/JsonLd";
import Results from "@/app/components/Results";
import { categories, projects } from "@/lib/projects";
import { absoluteUrl, site } from "@/lib/site";
import { statusNote } from "@/lib/status";

type Props = { params: Promise<{ slug: string }> };

/** Projects with their own share image in /public/work/<slug>/share.jpg. */
const hasShareImage = (slug: string) =>
  ["numbers-with-nina", "luxe-tribes", "solene-eleve-events"].includes(slug);

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  if (!p) return {};
  return {
    title: `${p.title}: ${p.categories.map((c) => categories[c].toLowerCase()).join(", ")}`,
    description: p.summary,
    alternates: { canonical: `/work/${slug}` },
    openGraph: {
      type: "article",
      siteName: site.name,
      locale: "en_GB",
      title: p.title,
      description: p.summary,
      url: `/work/${slug}`,
      images: [
        hasShareImage(slug)
          ? { url: `/work/${slug}/share.jpg`, width: 1200, height: 630, alt: `Designs for ${p.title}` }
          : { url: "/opengraph-image.png", width: 1200, height: 630, alt: site.name },
      ],
    },
  };
}

function List({ title, items }: { title: string; items?: string[] }) {
  if (!items?.length) return null;
  return (
    <div className="margin">
      <h3>{title}</h3>
      <ul>
        {items.map((i) => (
          <li key={i}>{i}</li>
        ))}
      </ul>
    </div>
  );
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const index = projects.findIndex((x) => x.slug === slug);
  if (index === -1) notFound();
  const p = projects[index];
  const next = projects[(index + 1) % projects.length];

  const facts = [
    ["Client", p.client],
    ["Role", p.role],
    ["Type", p.categories.map((c) => categories[c]).join(", ")],
    ["Tools and channels", p.tools.join(", ")],
    ["Timeline", p.timeline],
    ["Status", statusNote[p.status]],
  ].filter((f): f is [string, string] => Boolean(f[1]));

  return (
    <main id="main">
      <JsonLd
        data={{
          "@type": "CreativeWork",
          name: p.title,
          description: p.summary,
          url: absoluteUrl(`/work/${slug}`),
          creator: { "@type": "Person", name: site.name, jobTitle: site.role },
          keywords: p.categories.map((c) => categories[c]).join(", "),
          ...(p.cover && { image: absoluteUrl(p.cover.src) }),
        }}
      />
      <JsonLd
        data={{
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Work", item: absoluteUrl("/work") },
            { "@type": "ListItem", position: 2, name: p.title },
          ],
        }}
      />

      <div className="sheet case-top">
        <div>
          <Link href="/work" className="link">
            All work
          </Link>
          <h1 className="case__brand">
            {p.title}{" "}
            <span>{p.sector}</span>
          </h1>
          <p className="case-top__line">
            {p.line ? <Edited line={p.line} drawn /> : p.headline}
          </p>
        </div>
        {p.results.length > 0 && <Results items={p.results} />}
      </div>

      <div className="sheet passage">
        <section className="prose">
          <h2>{p.challenge ? "Where it started" : "The project"}</h2>
          <p>{p.summary}</p>
          {p.challenge && <p>{p.challenge}</p>}
          {p.objectives && (
            <>
              <h3 className="prose__label">The aims</h3>
              <ul className="prose__list">
                {p.objectives.map((o) => (
                  <li key={o}>{o}</li>
                ))}
              </ul>
            </>
          )}
        </section>
        <dl className="margin facts">
          {facts.map(([label, value]) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
      </div>

      <div className="sheet passage">
        <section className="prose">
          <h2>What I did</h2>
          {p.approach && <p>{p.approach}</p>}
          {p.implementation && <p>{p.implementation}</p>}
        </section>
        <List title="My part" items={p.contributions} />
      </div>

      {p.galleries?.map((g, n) => (
        <section key={g.title} className="gallery" aria-labelledby={`gallery-${n}`}>
          <div className="sheet">
            <h2 id={`gallery-${n}`}>{g.title}</h2>
          </div>
          <ul
            className={g.slides.length > 2 ? "strip" : "strip strip--short"}
            tabIndex={g.slides.length > 1 ? 0 : undefined}
            aria-labelledby={`gallery-${n}`}
          >
            {g.slides.map((s) => (
              <li key={s.src}>
                <Image
                  src={s.src}
                  alt={s.alt}
                  width={1080}
                  height={1350}
                  sizes="(min-width: 60rem) 22rem, 74vw"
                />
              </li>
            ))}
          </ul>
        </section>
      ))}

      <div className="sheet passage">
        <section className="prose">
          <h2>What I delivered</h2>
          <ul className="prose__list">
            {p.deliverables.map((d) => (
              <li key={d}>{d}</li>
            ))}
          </ul>
          {p.links?.map((l) => (
            <a key={l.href} href={l.href} className="link" rel="noopener">
              {l.label}
            </a>
          ))}
        </section>
        <List title="Also came out of it" items={p.also} />
      </div>

      {p.lesson && (
        <div className="sheet passage">
          <section className="prose">
            <h2>What I&rsquo;d tell the next client</h2>
            <p>{p.lesson}</p>
          </section>
        </div>
      )}

      <div className="sheet case-end">
        <div className="actions">
          <Link href="/#contact" className="btn">
            Tell me about your brand
          </Link>
          <Link href={`/work/${next.slug}`} className="link">
            Next: {next.title}
          </Link>
        </div>
      </div>
    </main>
  );
}
