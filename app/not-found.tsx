import Link from "next/link";
import Edited from "./components/Edited";

export default function NotFound() {
  return (
    <main id="main" className="sheet plain">
      <div>
        <h1>
          <Edited
            line={{
              before: "This page was",
              cut: "published",
              add: "cut from the final draft",
              after: ".",
            }}
          />
        </h1>
        <div className="actions">
          <Link href="/" className="btn">
            Go to the home page
          </Link>
          <Link href="/work" className="link">
            See the work
          </Link>
        </div>
      </div>
    </main>
  );
}
