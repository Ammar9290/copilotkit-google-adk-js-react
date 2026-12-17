import { findRoute } from "@/lib/nav-config";

import { RouteHeader } from "./route-header";
import { SourceCodeGroup } from "./source-code";
import { Panel } from "./ui";

/**
 * HARNESS: the notes page of one doc route: header (status from assignment.json)
 * plus the repo files that hold the page's doc code, read from disk.
 */
export function DocRoute({ path }: { path: string }) {
  const route = findRoute(path);
  return (
    <>
      <RouteHeader path={path} />
      {route?.files?.length ? (
        <Panel title="The doc's code, as implemented in this repo">
          <SourceCodeGroup files={route.files.map((file) => ({ file }))} />
        </Panel>
      ) : null}
    </>
  );
}
