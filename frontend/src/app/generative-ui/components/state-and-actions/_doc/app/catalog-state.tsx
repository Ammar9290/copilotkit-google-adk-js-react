// https://docs.copilotkit.ai/google-adk-js/generative-ui/components/state-and-actions, "Show live app state"
import { z } from "zod"; // ADDED: the snippet uses z without importing it
import { createGenerativeUI, type GenerativeUIComponentProps } from "@copilotkit/react-core/v2/generative-ui"; // ADDED: not imported in the snippet
import type { Cart } from "../../../_harness/stand-ins"; // ADDED: Cart is never defined on the page

// ADDED: the page never shows this ProductCard (productId, name, bound inCart)
function ProductCard({ name, inCart }: GenerativeUIComponentProps<typeof shopUI, "ProductCard">) {
  return (
    <article className="rounded border p-3">
      <h4>{name}</h4>
      <p data-testid="in-cart">In cart: {inCart}</p>
    </article>
  );
}

// --- app/catalog.tsx ---
const cartSchema = z.object({
  items: z.array(z.object({ productId: z.string(), quantity: z.number() })),
});

export const shopUI = createGenerativeUI({
  id: "acme/shop@1",
  state: { cart: cartSchema },
  components: {
    ProductCard: {
      component: ProductCard,
      props: z.object({ productId: z.string(), name: z.string(), inCart: z.number() }),
      bind: {
        inCart: (state, { productId }) =>
          state.cart.items.find((item) => item.productId === productId)?.quantity ?? 0,
      },
    },
  },
});

// --- "Then give the state its value from your app" ---
import { useGenerativeUIState } from "@copilotkit/react-core/v2/generative-ui";

export function CartState({ cart }: { cart: Cart }) { // CHANGED: `export` added so the demo can mount it
  useGenerativeUIState(shopUI, "cart", { items: cart.items });
  return null;
}
