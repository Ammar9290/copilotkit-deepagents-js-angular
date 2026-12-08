// https://docs.copilotkit.ai/deepagents/generative-ui/components/from-a2ui — "Convert a custom catalog",
// Angular tab, "After", verbatim apart from the ADDED imports (owner decision 2026-12-08: the page converts the
// reader's existing catalog, so `Airport` / `Arrow` are the reader's renderers, and `z` is a missing import).
import { z } from "zod"; // ADDED: the page uses `z` with no import
import { Airport, Arrow } from "./renderers"; // ADDED: the reader's own renderers, never printed
import {
  createGenerativeUI,
  standardUI,
} from "@copilotkit/angular/generative-ui";

export const appUI = createGenerativeUI({
  id: "acme/flights@1",
  extends: [standardUI],
  components: {
    Airport: {
      component: Airport,
      description: "An airport by IATA code, with its city under it.",
      props: z.object({ code: z.string(), city: z.string() }),
    },
    Arrow: { component: Arrow, description: "An arrow between two airports." },
  },
});
