import Link from "next/link";

import { assignmentPage } from "@/lib/assignment";
import { demoPath, docUrl, findRoute } from "@/lib/nav-config";

/**
 * Every route renders this. Title and links come from the nav; status, findings
 * and notes come from assignment.json, so nothing is written twice.
 */
export function RouteHeader({ path }: { path: string }) {
  const route = findRoute(path);
  const demo = route ? demoPath(route) : undefined;

  if (!route) {
    return (
      <header className="border-b border-rose-300 pb-4">
        <p className="text-sm text-rose-700">
          No nav entry registered for <code>{path}</code>.
        </p>
      </header>
    );
  }
  const page = assignmentPage(route.id);

  return (
    <header className="border-b border-slate-200 pb-5 dark:border-slate-800">
      <div className="flex flex-wrap items-center gap-3">
        <h1 className="text-2xl font-semibold tracking-tight text-slate-900 dark:text-slate-50">
          {route.title}
        </h1>
        {page && (
          <span className="inline-flex shrink-0 items-center rounded-full border border-slate-300 px-2.5 py-0.5 text-xs font-medium">
            {page.status}
            {page.findings?.length ? ` · FINDINGS.md #${page.findings.join(", #")}` : ""}
          </span>
        )}
      </div>

      <p className="mt-2 max-w-3xl text-sm text-slate-600 dark:text-slate-400">
        {route.summary}
      </p>

      {page?.notes?.map((n) => (
        <p key={n} className="mt-2 max-w-3xl text-sm text-slate-500">
          {n}
        </p>
      ))}

      <div className="mt-4 flex flex-wrap items-center gap-3 text-sm">
        {demo && (
          <Link
            href={demo}
            target="_blank"
            rel="noreferrer"
            className="rounded-md bg-[var(--accent)] px-3 py-1.5 font-medium text-white"
          >
            Open demo ↗
          </Link>
        )}
        <a
          href={docUrl(route)}
          target="_blank"
          rel="noreferrer"
          className="font-medium text-[var(--accent)] underline underline-offset-4"
        >
          Doc page being tested ↗
        </a>
        <Link
          href="/status"
          className="text-slate-500 underline underline-offset-4 hover:text-slate-800 dark:hover:text-slate-200"
        >
          All statuses
        </Link>
      </div>
    </header>
  );
}
