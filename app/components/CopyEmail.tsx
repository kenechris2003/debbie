"use client";

import { useEffect, useState } from "react";

type State = "idle" | "copied" | "failed";

const message: Record<State, string> = {
  idle: "",
  copied: "Address copied.",
  failed: "Your browser blocked copying. Select the address above instead.",
};

export default function CopyEmail({ email }: { email: string }) {
  const [state, setState] = useState<State>("idle");

  useEffect(() => {
    if (state !== "copied") return;
    const timer = setTimeout(() => setState("idle"), 4000);
    return () => clearTimeout(timer);
  }, [state]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setState("copied");
    } catch {
      setState("failed");
    }
  }

  return (
    <>
      <button type="button" className="btn btn--quiet" onClick={copy}>
        Copy address
      </button>
      <p className="copy-status" role="status">
        {message[state]}
      </p>
    </>
  );
}
