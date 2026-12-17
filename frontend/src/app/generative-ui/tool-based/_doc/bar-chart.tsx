//#region bar-chart-schema (https://docs.copilotkit.ai/google-adk-js/generative-ui/tool-based, "Define the props of your component as a Zod schema", bar-chart.tsx)
import { z } from "zod";

export const barChartPropsSchema = z.object({
  title: z.string().describe("Chart title"),
  description: z.string().describe("Brief description or subtitle"),
  data: z.array(
    z.object({
      label: z.string(),
      value: z.number(),
    }),
  ),
});
//#endregion
// "Pass the schema and your component to useComponent:" -- the page shows no code after this
// sentence, and never gives `BarChart` ("BarChart is your own React component ... The demo builds
// it with Recharts").
