// https://docs.copilotkit.ai/google-adk-js/generative-ui/components/state-and-actions, "Keep what the user types"
import { z } from "zod"; // ADDED: not imported in the snippet
import { createGenerativeUI, type GenerativeUIComponentProps } from "@copilotkit/react-core/v2/generative-ui"; // ADDED: not imported in the snippet

export const shopUI = createGenerativeUI({ // ADDED: the page shows only the catalog entry
  id: "acme/shop@1", // ADDED
  components: { // ADDED
CheckoutForm: {
  component: CheckoutForm,
  props: z.object({ email: z.string().optional() }),
  writable: ["email"],
},
  }, // ADDED
}); // ADDED

function CheckoutForm({ email, setEmail }: GenerativeUIComponentProps<typeof shopUI, "CheckoutForm">) {
  return <input value={email ?? ""} onChange={(event) => setEmail(event.target.value)} />;
}
