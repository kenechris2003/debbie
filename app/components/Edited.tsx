import { Fragment } from "react";
import type { EditedLine } from "@/lib/projects";

/**
 * One correction inside a sentence. The struck words stay readable, and the
 * hidden phrase tells screen reader users what the pen marks show.
 */
export default function Edited({
  line,
  drawn = false,
}: {
  line: EditedLine;
  /** Plays the pen stroke once. Only the page's opening line should use it. */
  drawn?: boolean;
}) {
  // The caret stays on the same line as the first word it inserts.
  const [first, ...rest] = line.add.split(" ");
  return (
    <span className={drawn ? "edited edited--drawn" : "edited"}>
      {line.before}{" "}
      <del>
        {line.cut}
        <svg viewBox="0 0 200 20" preserveAspectRatio="none" aria-hidden="true">
          <path d="M1 12 C 30 8, 58 13, 92 10 S 158 7, 199 9" />
        </svg>
      </del>
      <span className="sr-only"> (crossed out and replaced with) </span>{" "}
      <ins>
        <span className="nowrap">
          <svg className="caret" viewBox="0 0 12 10" aria-hidden="true">
            <path d="M1 9 L6 1 L11 9" />
          </svg>
          {first}
        </span>{" "}
        {rest.map((word, i) => (
          <Fragment key={i}>
            {i > 0 && " "}
            {word.includes("-") ? <span className="nowrap">{word}</span> : word}
          </Fragment>
        ))}
      </ins>
      {line.after}
    </span>
  );
}
