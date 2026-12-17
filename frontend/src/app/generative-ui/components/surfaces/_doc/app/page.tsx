"use client"; // ADDED: the component renders GenerativeUISurface (a client component)
// https://docs.copilotkit.ai/google-adk-js/generative-ui/components/surfaces, "Add a page target" (app/page.tsx)
import { GenerativeUISurface } from "@copilotkit/react-core/v2/generative-ui";
import { shopUI } from "./catalog";
import { ProductRow, type Product } from "../../../_harness/stand-ins"; // ADDED: Product and ProductRow are never defined on the page

export function FeaturedProducts({ products }: { products: Product[] }) {
  return (
    <GenerativeUISurface
      id="featured"
      ui={shopUI}
      description="The Featured Products row of the home page. When the customer asks to see products here, show them as a ProductGrid with one ProductCard for each product. When they ask for the featured products again, delete this surface."
      components={["ProductGrid", "ProductCard"]}
      fallback={<ProductRow products={products} />}
    />
  );
}
