// https://docs.copilotkit.ai/deepagents/generative-ui/components/state-and-actions — "Show live app state",
// Angular tab (also titled src/app/shop-ui.ts), verbatim, with its CartState. Not mounted: it is a second
// `shopUI` for the same file as the mounted functions catalog, and its ProductCard (with `inCart`) is never
// printed. Each `@ts-expect-error` (ADDED) is consumed by a real error.
/* eslint-disable */
import { Component, inject } from "@angular/core";
import { z } from "zod"; // ADDED: import not on the page
import { connectGenerativeUIState, createGenerativeUI } from "@copilotkit/angular/generative-ui";
import { CartStore } from "./cart.store";

const cartSchema = z.object({
  items: z.array(z.object({ productId: z.string(), quantity: z.number() })),
});

export const shopUI = createGenerativeUI({
  id: "acme/shop@1",
  state: { cart: cartSchema },
  components: {
    ProductCard: {
      // @ts-expect-error -- ADDED: TS2304, this snippet's `ProductCard` (with `inCart`) is never defined
      component: ProductCard,
      props: z.object({ productId: z.string(), name: z.string(), inCart: z.number() }),
      bind: {
        inCart: (state, { productId }) =>
          state.cart.items.find((item) => item.productId === productId)?.quantity ?? 0,
      },
    },
  },
});

@Component({ selector: "app-cart-state", template: "" }) // CHANGED: the page's `/* ... */`
export class CartState {
  readonly #cart = inject(CartStore);

  constructor() {
    connectGenerativeUIState(shopUI, "cart", () => ({ items: this.#cart.items() }));
  }
}
