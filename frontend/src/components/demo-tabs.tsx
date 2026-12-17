"use client";

import { useEffect, useState } from "react";

/**
 * HARNESS: a row of tab buttons above a demo, one tab per doc snippet. The
 * first tab is what the recorder sees. `key` remounts the panel per tab so
 * every snippet is checked fresh.
 */
export function DemoTabs({
  tabs,
}: {
  tabs: { id: string; label: string; render: () => React.ReactNode }[];
}) {
  const [active, setActive] = useState(tabs[0].id);
  // `?tab=<id>` opens another tab first (probes and takes of a non-default snippet).
  useEffect(() => {
    const want = new URLSearchParams(window.location.search).get("tab");
    if (want && tabs.some((t) => t.id === want)) setActive(want);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const tab = tabs.find((t) => t.id === active) ?? tabs[0];
  return (
    <div className="flex h-full flex-col">
      <div className="flex shrink-0 flex-wrap gap-1 border-b border-slate-200 px-4 py-2 dark:border-slate-800">
        {tabs.map((t) => (
          <button
            key={t.id}
            data-demo-tab={t.id}
            onClick={() => setActive(t.id)}
            className={`rounded-md px-3 py-1 text-sm ${
              t.id === tab.id
                ? "bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-900"
                : "text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>
      <div key={tab.id} className="relative min-h-0 flex-1">
        {tab.render()}
      </div>
    </div>
  );
}
