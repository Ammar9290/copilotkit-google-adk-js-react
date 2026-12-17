// https://docs.copilotkit.ai/google-adk-js/generative-ui/components/state-and-actions, "Run your code on a click"
import { z } from "zod"; // ADDED: the snippet uses z without importing it
import { createGenerativeUI } from "@copilotkit/react-core/v2/generative-ui"; // ADDED: the snippet uses createGenerativeUI without importing it
import type { Cart } from "../../../_harness/stand-ins"; // ADDED: Cart is never defined on the page

// --- app/catalog.tsx ---
export const shopUI = createGenerativeUI({
  id: "acme/shop@1",
  functions: {
    addToCart: {
      description: "Add a product to the cart",
      parameters: z.object({ productId: z.string(), quantity: z.number().default(1) }),
    },
  },
  components: {
    ProductCard: {
      component: ProductCard,
      props: z.object({ productId: z.string(), name: z.string() }),
      events: { onAddToCart: {} },
    },
  },
});

// --- the handler ---
import { useGenerativeUIFunction } from "@copilotkit/react-core/v2/generative-ui";

export function CartActions({ cart }: { cart: Cart }) { // CHANGED: `export` added so the demo can mount it
  useGenerativeUIFunction(shopUI, "addToCart", ({ productId, quantity }) => {
    cart.addItem(productId, quantity);
    return { added: productId };
  });
  return null;
}

// --- the component ("In the component, the event is a typed prop") ---
import { useState } from "react";
import type { GenerativeUIComponentProps } from "@copilotkit/react-core/v2/generative-ui";

function ProductCard({ productId, name, onAddToCart }: GenerativeUIComponentProps<typeof shopUI, "ProductCard">) {
  const [error, setError] = useState<string>();
  return (
    <article>
      <h4>{name}</h4>
      <button
        onClick={async () => {
          const result = await onAddToCart?.({ productId });
          if (result) setError(result.ok ? undefined : result.error.message);
        }}
      >
        Add to cart
      </button>
      {error ? <p role="alert">{error}</p> : null}
    </article>
  );
}
