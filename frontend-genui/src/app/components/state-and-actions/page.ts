// ADDED (harness): the State and actions demo root — the page's functions catalog in the provider, its
// CartActions mounted (handler for addToCart), and the cart shown beside the chat so a click is visible.
import { Component, inject } from "@angular/core";
import { CopilotChat } from "@copilotkit/angular";
import { HarnessFrame } from "../harness/frame";
import { CartActions } from "./cart-actions.component";
import { CartStore } from "./cart.store";
import { appConfig } from "./app.config";

@Component({
  selector: "app-root",
  imports: [CopilotChat, HarnessFrame, CartActions],
  template: `
    <harness-frame heading="State and actions — catalog: acme/shop@1 (functions)">
      <div class="sa">
        <app-cart-actions />
        <p class="sa-cart" data-testid="cart">
          Cart (CartStore):
          @for (item of cart.items(); track item.productId) {
            <span>{{ item.productId }} × {{ item.quantity }}</span>
          } @empty {
            <span>empty</span>
          }
        </p>
        <div class="sa-chat"><copilot-chat /></div>
      </div>
    </harness-frame>
  `,
  styles: `
    .sa { display: flex; flex-direction: column; height: 100%; }
    .sa-cart { margin: 0; padding: 8px 16px; font-size: 13px; border-bottom: 1px solid #e2e8f0; display: flex; gap: 8px; }
    .sa-chat { flex: 1; min-height: 0; }
    .sa-chat > * { height: 100%; }
  `,
})
export class StateAndActionsApp {
  protected readonly cart = inject(CartStore);
}

export function page() {
  return { App: StateAndActionsApp, appConfig };
}
