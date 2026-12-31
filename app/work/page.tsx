import type { Metadata } from "next";
import JsonLd from "@/app/components/JsonLd";
import ProjectBrowser from "@/app/components/ProjectBrowser";
import { categories, projects, type Category } from "@/lib/projects";
import { absoluteUrl, site } from "@/lib/site";
import { statusNote } from "@/lib/status";

const title = "Work: social media, carousels and articles";
const description =
  "Client projects by Deborah Ifeoluwa: social media management, carousel design, long-form writing and launch content, with results and the finished pieces.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/work" },
};

export default function WorkPage() {
  const filters = [
    { id: "all", label: "All", count: projects.length },
    ...(Object.keys(categories) as Category[])
      .map((id) => ({
        id: id as string,
        label: categories[id] as string,
        count: projects.filter((p) => p.categories.includes(id)).length,
      }))
      .filter((f) => f.count > 0),
  ];

  return (
    <main id="main">
      <JsonLd
        data={{
          "@type": "CollectionPage",
          name: title,
          description,
          author: { "@type": "Person", name: site.name, jobTitle: site.role },
          mainEntity: {
            "@type": "ItemList",
            itemListElement: projects.map((p, i) => ({
              "@type": "ListItem",
              position: i + 1,
              name: p.title,
              url: absoluteUrl(`/work/${p.slug}`),
            })),
          },
        }}
      />
      <div className="sheet sheet--wide work-index">
        <h1>The work, marked up</h1>
        <p className="intro">
          Client projects, with the numbers where they were measured and the
          finished pieces where I can show them.
        </p>
        <ProjectBrowser
          filters={filters}
          cards={projects.map((p) => ({
            slug: p.slug,
            title: p.title,
            sector: p.sector,
            categories: p.categories,
            note: statusNote[p.status],
            line: p.line,
            headline: p.headline,
            cover: p.cover,
            stat: p.results[0] && `${p.results[0].stat} ${p.results[0].label}`,
          }))}
        />
      </div>
    </main>
  );
}
