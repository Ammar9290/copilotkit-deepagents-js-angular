// https://docs.copilotkit.ai/deepagents/generative-ui/components/state-and-actions — the handler for
// addToCart, Angular tab, verbatim apart from the page's `/* ... */`.
import { Component, inject } from "@angular/core";
import { registerGenerativeUIFunction } from "@copilotkit/angular/generative-ui";
import { CartStore } from "./cart.store";
import { shopUI } from "./shop-ui";

@Component({ selector: "app-cart-actions", template: "" }) // CHANGED: the page's `/* ... */`; a component needs a template
export class CartActions {
  readonly #cart = inject(CartStore);

  constructor() {
    registerGenerativeUIFunction(shopUI, "addToCart", ({ productId, quantity }) => {
      this.#cart.addItem(productId, quantity);
      return { added: productId };
    });
  }
}
