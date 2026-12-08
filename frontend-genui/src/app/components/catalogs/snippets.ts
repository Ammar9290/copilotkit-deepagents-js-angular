// https://docs.copilotkit.ai/deepagents/generative-ui/components/catalogs — the page's other Angular snippets,
// verbatim, for the compiler only. Nothing imports this file. Each snippet uses names the page never defines;
// each `@ts-expect-error` (ADDED) is consumed by a real error, or `ng build` fails (TS2578).
/* eslint-disable */
import { Component, input } from "@angular/core"; // ADDED: import not on the page
import { z } from "zod"; // ADDED: import not on the page
import { shopUI } from "./shop-ui"; // ADDED: import not on the page

//#region type-your-components
import type { GenerativeUIComponentInputs } from "@copilotkit/angular/generative-ui";

type ProductCardInputs = GenerativeUIComponentInputs<typeof shopUI, "ProductCard">;

// ADDED: the page prints the class without its @Component; input() only compiles inside one (NG8110).
@Component({ selector: "app-typed-product-card", template: "" })
export class ProductCard {
  readonly price = input.required<ProductCardInputs["price"]>(); // number
  // @ts-expect-error -- ADDED: TS2339, the page's point ("type error: not a prop of ProductCard")
  readonly color = input<ProductCardInputs["color"]>(); // type error: not a prop of ProductCard
}
//#endregion

//#region combine-catalogs
import { createGenerativeUI, standardUI } from "@copilotkit/angular/generative-ui";

export const appUI = createGenerativeUI({
  id: "acme/app@1",
  // @ts-expect-error -- ADDED: TS2304, `cartUI` is never defined on the page
  extends: [standardUI, cartUI],
  // @ts-expect-error -- ADDED: TS2304, `Hero` is never defined on the page
  components: { Hero: { component: Hero, props: z.object({ title: z.string() }) } },
});
//#endregion

//#region export-catalog
import { exportA2UICatalog } from "@copilotkit/angular/generative-ui";

const catalog = exportA2UICatalog(appUI, { title: "Acme app" });
// @ts-expect-error -- ADDED: TS2304, `fs` is never imported on the page
fs.writeFileSync("acme-catalog.json", JSON.stringify(catalog, null, 2));
//#endregion

// ADDED: "Who may call a function" prints a bare `functions: {...}` fragment; it sits in a `const` object
// literal, the minimum syntax to compile it, and is otherwise unchanged.
//#region who-may-call
const whoMayCall = {
functions: {
  addToCart: { parameters: z.object({ productId: z.string() }), allowedCallers: "rendererOrAgent", returnType: "object" },
  track: { parameters: z.object({ event: z.string() }), returnType: "void" },
  reload: { parameters: z.object({}), allowedCallers: "agentOnly" },
},
};
//#endregion

//#region parameter-order
const ui = createGenerativeUI({
  id: "acme/panel@1",
  components: {
    Panel: {
      // @ts-expect-error -- ADDED: TS2304, `Panel` is never defined on the page
      component: Panel,
      props: z.object({ title: z.string(), color: z.string().optional() }),
      slots: { children: "multiple" },
      parameterOrder: ["title", "children"],
    },
  },
});
//#endregion

void whoMayCall; // ADDED
void ui; // ADDED
