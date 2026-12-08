// https://docs.copilotkit.ai/deepagents/generative-ui/components/surfaces — the page's other Angular snippets,
// verbatim, for the compiler only (not mounted). Each `@ts-expect-error` (ADDED) is consumed by a real error.
/* eslint-disable */
import { Component, input } from "@angular/core"; // ADDED: imports not on the page
import { CopilotGenerativeUISurface } from "@copilotkit/angular/generative-ui"; // ADDED
import { shopUI } from "./shop-ui"; // ADDED

// ADDED: "Limit the components" prints a bare template line; it sits in a component so it compiles. Not
// mounted: it reuses the id "featured" of the mounted FeaturedProducts.
@Component({
  selector: "app-limit-components",
  imports: [CopilotGenerativeUISurface],
  template: `
    <copilot-generative-ui-surface id="featured" [ui]="shopUI" [components]="['ProductGrid', 'ProductCard']" />
  `,
})
export class LimitComponents {
  protected readonly shopUI = shopUI;
}

//#region one-target-per-item
@Component({
  selector: "app-product-page",
  imports: [CopilotGenerativeUISurface],
  template: `
    <copilot-generative-ui-surface
      [id]="'recommendations-' + product().id"
      [description]="recommendationsDescription(product())"
    />
  `,
})
export class ProductPage {
  // @ts-expect-error -- ADDED: TS2304, `Product` is never imported or defined on the page
  readonly product = input.required<Product>();

  // @ts-expect-error -- ADDED: TS2304, same `Product`
  protected recommendationsDescription({ name }: Product) {
    return `The "You might also like" row under ${name}. Show related products here. Never include ${name} itself.`;
  }
}
//#endregion
