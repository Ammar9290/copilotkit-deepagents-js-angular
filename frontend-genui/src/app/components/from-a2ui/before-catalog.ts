// https://docs.copilotkit.ai/deepagents/generative-ui/components/from-a2ui — "Convert a custom catalog",
// Angular tab, "Before", verbatim. `z`, `Airport` and `Arrow` are never imported or defined on the page. Each
// `@ts-expect-error` (ADDED) only lets `ng serve` compile the app so the error shows at runtime, on this route
// only (as printed, ng serve stops the whole app with TS2304).
import { createAngularCatalog, DynamicStringSchema } from "@copilotkit/angular/a2ui";

const definitions = {
  Airport: {
    // @ts-expect-error -- ADDED: TS2304 (x2), `z` is never imported on the page
    props: z.object({ code: DynamicStringSchema, city: DynamicStringSchema }),
  },
  // @ts-expect-error -- ADDED: TS2304, `z` is never imported on the page
  Arrow: { props: z.object({}) },
};
// @ts-expect-error -- ADDED: TS2304 (x2), `Airport` and `Arrow` are never defined on the page
const renderers = { Airport, Arrow };
export const myCatalog = createAngularCatalog(definitions, renderers, {
  catalogId: "acme/flights",
  includeBasicCatalog: true,
});
