import Image from "next/image";
import { site } from "@/lib/site";
import Edited from "./Edited";

export default function Hero() {
  return (
    <section className="sheet hero" aria-labelledby="hero-title">
      <div className="hero__text">
        <h1 id="hero-title">
          <Edited
            drawn
            line={{
              before: "I build brands on",
              cut: "random posting",
              add: "structured, results-driven marketing",
              after: ".",
            }}
          />
        </h1>
        <p className="hero__note">
          Most brands don&rsquo;t struggle with content. They struggle with
          direction.
        </p>
        <div className="actions">
          <a href="#contact" className="btn">
            Tell me about your brand
          </a>
          <a href="#work" className="link">
            See the work
          </a>
          {site.cv && (
            <a href={site.cv} className="link" download>
              Download CV (PDF)
            </a>
          )}
        </div>
      </div>
      <figure className="hero__portrait">
        <Image
          src="/deborah.jpg"
          alt="Deborah Ifeoluwa looking straight to camera with folded arms, in a black dress and gold watch"
          width={1968}
          height={2752}
          preload
          fetchPriority="high"
          sizes="(min-width: 60rem) 26rem, (min-width: 40rem) 32vw, 92vw"
        />
        <figcaption>
          <strong>{site.name}</strong>
          {site.role}
        </figcaption>
      </figure>
    </section>
  );
}
