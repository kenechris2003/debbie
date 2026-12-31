import Image from "next/image";
import Link from "next/link";
import { featuredProjects, projects } from "@/lib/projects";
import Edited from "./Edited";
import Results from "./Results";

/** Finished pieces, each linking to the project it came from. */
const pieces = projects.flatMap((p) =>
  (p.galleries ?? [])
    .filter(() => p.categories.includes("design"))
    .slice(0, p.featured ? 2 : 1)
    .map((g) => ({ slug: p.slug, title: p.title, name: g.title, slide: g.slides[0] })),
);

export default function Work() {
  return (
    <section id="work" className="section" aria-labelledby="work-title">
      <div className="sheet">
        <h2 id="work-title">Four brands, before and after the edit</h2>
      </div>
      {featuredProjects.map((p) => (
        <article key={p.slug} className="sheet case">
          <div>
            <h3 className="case__brand">
              {p.title}
              <span>{p.sector}</span>
            </h3>
            <p className="case__line">
              {p.line ? <Edited line={p.line} /> : p.headline}
            </p>
            <Link href={`/work/${p.slug}`} className="link">
              Read how<span className="sr-only">: {p.title}</span>
            </Link>
          </div>
          <Results items={p.results} />
        </article>
      ))}
      <div className="sheet sheet--wide pieces">
        <h3 className="pieces__title">Straight from the design files</h3>
        <ul>
          {pieces.map((x) => (
            <li key={x.slide.src}>
              <Link href={`/work/${x.slug}`}>
                <Image
                  src={x.slide.src}
                  alt=""
                  width={1080}
                  height={1350}
                  sizes="(min-width: 60rem) 17rem, 46vw"
                />
                <strong>{x.title}</strong>
                {x.name}
              </Link>
            </li>
          ))}
        </ul>
        <Link href="/work" className="btn">
          See all {projects.length} projects
        </Link>
      </div>
    </section>
  );
}
