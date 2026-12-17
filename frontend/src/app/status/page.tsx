import Link from "next/link";

import { Panel } from "@/components/ui";
import { assignmentPage } from "@/lib/assignment";
import { NAV, demoPath, docUrl } from "@/lib/nav-config";

export const dynamic = "force-dynamic";

export default function Page() {
  return (
    <>
      <header className="border-b border-slate-200 pb-5 dark:border-slate-800">
        <h1 className="text-2xl font-semibold tracking-tight">Status overview</h1>
        <p className="mt-2 text-sm text-slate-600">Statuses are read from assignment.json.</p>
      </header>
      {NAV.map((group) => (
        <Panel key={group.title} title={group.title}>
          <table className="w-full text-left text-sm">
            <tbody>
              {group.routes.map((r) => {
                const p = assignmentPage(r.id);
                const demo = demoPath(r);
                return (
                  <tr key={r.path} className="border-t border-slate-100">
                    <td className="py-1.5 pr-3">{p?.status ?? "?"}</td>
                    <td className="py-1.5 pr-3">
                      <Link href={r.path} className="underline">{r.title}</Link>
                    </td>
                    <td className="py-1.5 pr-3">{demo && <Link href={demo} className="underline">demo</Link>}</td>
                    <td className="py-1.5"><a href={docUrl(r)} className="underline" target="_blank" rel="noreferrer">doc</a></td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </Panel>
      ))}
    </>
  );
}
