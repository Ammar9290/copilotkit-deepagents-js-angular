// https://docs.copilotkit.ai/deepagents/generative-ui/components/standard-catalog — "Drop components"
// (shared by every tab), verbatim.
import { createGenerativeUI, standardUI } from "@copilotkit/angular/generative-ui"; // ADDED: import not on the page

export const appUI = createGenerativeUI({
  id: "acme/app@1",
  extends: [standardUI.omit(["Map", "Video", "HtmlView"])],
  components: {},
});
