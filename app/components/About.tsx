import Image from "next/image";

const facts = [
  ["Experience", "Over three years, seven sectors"],
  ["Markets", "US, UK, India and Nigeria"],
  ["Open to", "Remote work worldwide"],
];

export default function About() {
  return (
    <section id="about" className="section about" aria-labelledby="about-title">
      <figure className="about__portrait">
        <Image
          src="/deborah-about.webp"
          alt="Deborah Ifeoluwa in a tailored maroon suit against a teal studio backdrop"
          width={1400}
          height={1750}
          sizes="(min-width: 60rem) 26rem, (min-width: 40rem) 36vw, 92vw"
        />
      </figure>
      <div className="about__text">
        <h2 id="about-title">About me</h2>
        <p className="about__lead">
          I build marketing systems that move people from awareness to action.
        </p>
        <dl className="about__facts">
          {facts.map(([label, value]) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
        <div className="prose">
          <p>
            I&rsquo;m a marketing professional who specialises in social media
            strategy, content marketing and community management.
          </p>
          <p>
            Before I&rsquo;d ever formalised my approach, I was already building
            brands: managing communications for a startup founder, sitting in on
            every team meeting, and figuring out what audiences actually respond
            to. That hands-on start shaped everything about how I work today.
          </p>
          <h3>How I approach it</h3>
          <p>
            <mark>
              I don&rsquo;t believe you can content-create your way out of a
              positioning problem.
            </mark>{" "}
            So I start by understanding the audience, then refine the messaging,
            then build systems that actually convert, not just content that
            looks good in isolation. Strategy is what gives content direction,
            purpose and results.
          </p>
          <h3>Why I start with founders</h3>
          <p>
            Founders and their teams are among the most underutilised assets in a
            growing business. When their voices are built into the content
            strategy, not as an afterthought but as a distribution channel, it
            changes what&rsquo;s possible.
          </p>
          <p>
            I work best with brands that value intentional growth over quick
            wins, and that want a genuine marketing partner, not just someone to
            fill a content calendar.
          </p>
        </div>
      </div>
    </section>
  );
}
