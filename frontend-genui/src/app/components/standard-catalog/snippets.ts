// https://docs.copilotkit.ai/deepagents/generative-ui/components/standard-catalog — "Add your own components",
// Angular tab, verbatim, for the compiler only (not mounted). Each `@ts-expect-error` (ADDED) is consumed by a
// real error.
/* eslint-disable */
import { createGenerativeUI, standardUI } from "@copilotkit/angular/generative-ui";

export const appUI = createGenerativeUI({
  id: "acme/app@1",
  extends: [standardUI],
  components: {
    // @ts-expect-error -- ADDED: TS2304, `ProductCard` and `productSchema` are never defined on the page
    ProductCard: { component: ProductCard, props: productSchema },
  },
});
