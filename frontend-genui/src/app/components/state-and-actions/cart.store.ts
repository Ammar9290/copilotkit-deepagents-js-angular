// ADDED: the page imports `CartStore` from "./cart.store" and never prints it — the reader's own cart store.
// A minimal one with the two members the page's snippets call: `items()` and `addItem(productId, quantity)`.
import { Injectable, signal } from "@angular/core";

@Injectable({ providedIn: "root" })
export class CartStore {
  readonly #items = signal<{ productId: string; quantity: number }[]>([]);
  readonly items = this.#items.asReadonly();

  addItem(productId: string, quantity: number) {
    this.#items.update((items) => {
      const found = items.find((item) => item.productId === productId);
      return found
        ? items.map((item) => (item === found ? { ...item, quantity: item.quantity + quantity } : item))
        : [...items, { productId, quantity }];
    });
  }
}
