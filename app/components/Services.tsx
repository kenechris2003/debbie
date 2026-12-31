const services = [
  {
    title: "Social media management",
    sub: "Content calendars, daily publishing, community engagement and monthly performance reports.",
    note: "Instagram, LinkedIn, TikTok, Pinterest, YouTube, Facebook and X",
  },
  {
    title: "Content marketing",
    sub: "Carousels, long-form articles, newsletters and campaign content, written for your audience and in your voice.",
  },
  {
    title: "Community building",
    sub: "Engagement strategy, online community management, events, and the follow-up that keeps people around.",
  },
  {
    title: "Marketing and brand strategy",
    sub: "Platform audits, competitor analysis, audience research, messaging and go-to-market content, with KPIs to track.",
  },
];

const skills = [
  "Social media strategy",
  "Marketing strategy",
  "Go-to-market content",
  "Long-form copy",
  "Email and newsletters",
  "Carousel design",
  "Community management",
];

export default function Services() {
  return (
    <section id="services" className="section sheet" aria-labelledby="services-title">
      <div>
        <h2 id="services-title">What I do</h2>
        <p className="intro">
          I help businesses build strong brands, engage their audiences and
          achieve measurable results.
        </p>
        <ul className="services">
          {services.map((s) => (
            <li key={s.title}>
              <h3>{s.title}</h3>
              <div>
                <p>{s.sub}</p>
                {s.note && <p className="services__note">{s.note}</p>}
              </div>
            </li>
          ))}
        </ul>
      </div>
      <aside className="margin margin--end" aria-labelledby="skills-title">
        <h3 id="skills-title">Core skills</h3>
        <ul>
          {skills.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ul>
      </aside>
    </section>
  );
}
