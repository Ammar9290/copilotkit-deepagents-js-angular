// https://docs.copilotkit.ai/deepagents/generative-ui/components/from-a2ui — "Convert a custom catalog",
// Angular tab, "Before", verbatim apart from the ADDED imports (owner decision 2026-12-08: the page converts the
// reader's existing catalog, so `Airport` / `Arrow` are the reader's renderers, and `z` is a missing import).
import { z } from "zod"; // ADDED: the page uses `z` with no import
import { Airport, Arrow } from "./renderers"; // ADDED: the reader's own renderers, never printed
import { createAngularCatalog, DynamicStringSchema } from "@copilotkit/angular/a2ui";

const definitions = {
  Airport: {
    props: z.object({ code: DynamicStringSchema, city: DynamicStringSchema }),
  },
  Arrow: { props: z.object({}) },
};
const renderers = { Airport, Arrow };
export const myCatalog = createAngularCatalog(definitions, renderers, {
  catalogId: "acme/flights",
  includeBasicCatalog: true,
});
