import type { GenerativeUIComponentInputs } from "@copilotkit/angular/generative-ui";

type ProductCardInputs = GenerativeUIComponentInputs<typeof shopUI, "ProductCard">;

export class ProductCard {
  readonly price = input.required<ProductCardInputs["price"]>(); // number
  readonly color = input<ProductCardInputs["color"]>(); // type error: not a prop of ProductCard
}
