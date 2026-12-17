import type { Metadata } from "next";

import { AppChrome } from "@/components/app-chrome";
import { Providers } from "@/components/providers"; // CHANGED: HARNESS: the Quickstart's ./providers lives in src/components/
import "@copilotkit/react-core/v2/styles.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "CopilotKit Google ADK (JS) + React QA harness",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-full bg-slate-50 text-slate-900">
        <Providers>
          {/* ADDED: HARNESS: nav sidebar and notes chrome around every route; /demo-chat routes render full-bleed */}
          <AppChrome>{children}</AppChrome>
        </Providers>
      </body>
    </html>
  );
}
