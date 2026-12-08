// title="src/FeaturedProducts.tsx"
import { GenerativeUISurface } from "@copilotkit/react-native/generative-ui";
import { ProductRow } from "./ProductRow";
import { shopUI } from "./shopUI";

export function FeaturedProducts({ products }: { products: Product[] }) {
  return (
    <GenerativeUISurface
      id="featured"
      ui={shopUI}
      description="The Featured Products row of the home screen. When the customer asks to see products here, show them as a ProductGrid with one ProductCard for each product. When they ask for the featured products again, delete this surface."
      components={["ProductGrid", "ProductCard"]}
      fallback={<ProductRow products={products} />}
      style={{ marginVertical: 16 }}
    />
  );
}
