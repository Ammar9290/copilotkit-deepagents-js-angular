// https://docs.copilotkit.ai/deepagents/generative-ui/components/state-and-actions — the page's remaining
// snippets, verbatim, for the compiler only (not mounted).
/* eslint-disable */
import { Component, model } from "@angular/core";
import { z } from "zod"; // ADDED: import not on the page

// ADDED: "Send a click to the agent" and the `writable` example print bare fragments; each sits in a `const`
// object literal, the minimum syntax to compile it, and is otherwise unchanged.
//#region send-a-click
const sendAClick = {
events: {
  onChoose: {
    description: "The user picked a plan",
    parameters: z.object({ plan: z.string() }),
  },
},
};
//#endregion

//#region writable
const writable = {
CheckoutForm: {
  // @ts-expect-error -- ADDED: TS2448, the fragment's `CheckoutForm` is the class below, used before it is declared
  component: CheckoutForm,
  props: z.object({ email: z.string().optional() }),
  writable: ["email"],
},
};
//#endregion

//#region checkout-form
@Component({
  selector: "app-checkout-form",
  template: `<input [value]="email() ?? ''" (input)="email.set($any($event.target).value)" />`,
})
export class CheckoutForm {
  readonly email = model<string>();
}
//#endregion

void sendAClick; // ADDED
void writable; // ADDED
