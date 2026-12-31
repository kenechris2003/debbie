import type { Project } from "./projects";

/** Shown next to work that isn't confirmed as finished and published. */
export const statusNote: Record<Project["status"], string | undefined> = {
  Completed: undefined,
  Draft: "Article drafts",
  Sample: "Design samples",
};
