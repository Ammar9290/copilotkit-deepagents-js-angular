// https://docs.copilotkit.ai/deepagents/generative-ui/components/transports — the runtime option, verbatim,
// for the compiler only. Not applied to frontend/server.ts: `generativeUI: true` would give every agent of this
// harness the render_ui tool; left out, the page says the tool is added "for every run that carries a
// tool-transport catalog", which is what these tabs run on (same as deepagents-js/react).
/* eslint-disable */
import { CopilotRuntime } from "@copilotkit/runtime/v2"; // ADDED: import not on the page

const runtime = new CopilotRuntime({
  // @ts-expect-error -- ADDED: TS2304, `agent` is never defined on the page
  agents: { default: agent },
  generativeUI: true,
});

void runtime; // ADDED
