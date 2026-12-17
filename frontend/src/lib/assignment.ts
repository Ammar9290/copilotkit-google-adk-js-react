import "server-only";

import { readFileSync } from "node:fs";
import path from "node:path";

/** HARNESS: a page's status is written once, in the repo's assignment.json. */
export interface AssignmentPage {
  id: string;
  label: string;
  docPath: string;
  status: string;
  findings?: number[];
  notes?: string[];
}

export function assignmentPage(id: string): AssignmentPage | undefined {
  try {
    const file = path.resolve(process.cwd(), "..", "assignment.json");
    const a = JSON.parse(readFileSync(file, "utf8")) as { pages: AssignmentPage[] };
    return a.pages.find((p) => p.id === id);
  } catch {
    return undefined;
  }
}
