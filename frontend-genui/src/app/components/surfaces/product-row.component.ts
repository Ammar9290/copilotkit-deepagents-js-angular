// ADDED: the page imports "./product-row.component" and never prints it — the reader's own product row,
// shown as the target's fallback. A minimal stand-in.
import { Component, input } from "@angular/core";
import type { Product } from "./product";

@Component({
  selector: "app-product-row",
  template: `
    <p class="row-fallback">Your own product row (the target's fallback): {{ products().length }} products.</p>
  `,
})
export class ProductRow {
  readonly products = input.required<Product[]>();
}
