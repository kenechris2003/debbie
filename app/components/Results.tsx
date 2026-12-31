import type { Project } from "@/lib/projects";

export default function Results({ items }: { items: Project["results"] }) {
  return (
    <dl className="results">
      {items.map((r) => (
        <div key={r.label}>
          <dt>{r.label}</dt>
          <dd>{r.stat}</dd>
        </div>
      ))}
    </dl>
  );
}
