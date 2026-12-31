const quotes = [
  {
    quote:
      "Deborah was such a valuable hire for True Women Foundation. She took ownership of our social media and brought consistency and creativity we truly needed. We've seen growth not just online, but in how our community engages with us.",
    name: "Blossom",
    role: "CEO, True Women Foundation",
  },
  {
    quote:
      "Working with Deborah to revamp my LinkedIn profile was transformative. She didn't just update my page; she created an authentic presence that truly reflects who I am. I've noticed an increase in meaningful connections and new opportunities.",
    name: "Dorcas Damilola",
    role: "Virtual Assistant",
  },
  {
    quote:
      "Deborah has transformed our social media presence and brought our brand to life in a way we hadn't imagined. … Her creativity and dedication have truly elevated our digital presence.",
    name: "Ayomide Feyi-Robinson",
    role: "CEO, Captain Huk",
  },
  {
    quote:
      "Deborah's strategic approach and creative execution helped us achieve a 22% increase in visibility. Her work is outstanding!",
    name: "Head of Communications",
    role: "True Women Foundation",
  },
];

export default function Clients() {
  return (
    <section id="clients" className="section" aria-labelledby="clients-title">
      <div className="sheet">
        <h2 id="clients-title">What clients say</h2>
      </div>
      {quotes.map((q) => (
        <figure key={q.name} className="sheet quote">
          <blockquote>&ldquo;{q.quote}&rdquo;</blockquote>
          <figcaption>
            <strong>{q.name}</strong>
            {q.role}
          </figcaption>
        </figure>
      ))}
    </section>
  );
}
