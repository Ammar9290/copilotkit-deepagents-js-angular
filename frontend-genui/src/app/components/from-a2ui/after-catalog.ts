// https://docs.copilotkit.ai/deepagents/generative-ui/components/from-a2ui — "Convert a custom catalog",
// Angular tab, "After", verbatim. `z`, `Airport` and `Arrow` are never imported or defined on the page. Each
// `@ts-expect-error` (ADDED) only lets `ng serve` compile the app so the error shows at runtime, on this route
// only (as printed, ng serve stops the whole app with TS2304).
import {
  createGenerativeUI,
  standardUI,
} from "@copilotkit/angular/generative-ui";

export const appUI = createGenerativeUI({
  id: "acme/flights@1",
  extends: [standardUI],
  components: {
    Airport: {
      // @ts-expect-error -- ADDED: TS2304, `Airport` is never defined on the page
      component: Airport,
      description: "An airport by IATA code, with its city under it.",
      // @ts-expect-error -- ADDED: TS2304, `z` is never imported on the page
      props: z.object({ code: z.string(), city: z.string() }),
    },
    // @ts-expect-error -- ADDED: TS2304, `Arrow` is never defined on the page
    Arrow: { component: Arrow, description: "An arrow between two airports." },
  },
});
