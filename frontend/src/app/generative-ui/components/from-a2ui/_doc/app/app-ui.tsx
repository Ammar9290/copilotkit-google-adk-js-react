// https://docs.copilotkit.ai/google-adk-js/generative-ui/components/from-a2ui, "Convert a custom catalog" (After)
import { z } from "zod"; // ADDED: the snippet uses z without importing it
import { Airport, Arrow } from "../../../_harness/stand-ins"; // ADDED: Airport / Arrow renderers are never shown
import {
  createGenerativeUI,
  standardUI,
} from "@copilotkit/react-core/v2/generative-ui";

export const appUI = createGenerativeUI({
  id: "acme/flights@1",
  extends: [standardUI],
  components: {
    Airport: {
      component: Airport,
      description: "An airport by IATA code, with its city under it.",
      props: z.object({ code: z.string(), city: z.string() }),
    },
    Arrow: { component: Arrow, description: "An arrow between two airports." },
  },
});
