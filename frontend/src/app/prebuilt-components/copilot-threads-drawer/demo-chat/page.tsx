"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

import {
  ControlledPage,
  NewButtonPage,
  SetupPage,
  SidebarPage,
} from "./drawer";

/**
 * HARNESS: the page's snippets use `height: 100dvh`, so the tab switch floats over the page
 * (top-right) instead of taking a row above it. `?tab=<id>` picks a tab.
 */
const TABS = [
  { id: "setup", label: "Set up (verbatim)", render: () => <SetupPage /> },
  { id: "sidebar", label: "Sidebar chat", render: () => <SidebarPage /> },
  { id: "new-button", label: "Own New button", render: () => <NewButtonPage /> },
  { id: "controlled", label: "Controlled threadId", render: () => <ControlledPage /> },
];

export default function Page() {
  const [active, setActive] = useState(TABS[0].id);
  useEffect(() => {
    const want = new URLSearchParams(window.location.search).get("tab");
    if (want && TABS.some((t) => t.id === want)) setActive(want);
  }, []);
  const tab = TABS.find((t) => t.id === active) ?? TABS[0];
  return (
    <>
      <div key={tab.id}>{tab.render()}</div>
      <div className="fixed right-3 top-2 z-50 flex flex-wrap items-center gap-1 rounded-md bg-white/90 px-2 py-1 text-xs shadow">
        {TABS.map((t) => (
          <button
            key={t.id}
            data-demo-tab={t.id}
            onClick={() => setActive(t.id)}
            className={`rounded px-2 py-0.5 ${t.id === tab.id ? "bg-slate-900 text-white" : "text-slate-600 hover:bg-slate-100"}`}
          >
            {t.label}
          </button>
        ))}
        <Link href="/prebuilt-components/copilot-threads-drawer" className="ml-2 text-slate-500 underline">
          ← Notes
        </Link>
      </div>
    </>
  );
}
