// https://docs.copilotkit.ai/deepagents/generative-ui/components/from-a2ui — "Runtime, before" and "Runtime,
// after", verbatim, for the compiler only (frontend/server.ts already runs with no `a2ui` option).
/* eslint-disable */
import { CopilotRuntime } from "@copilotkit/runtime/v2"; // ADDED: import not on the page

function before() { // ADDED: one scope per snippet (both declare `runtime`)
const runtime = new CopilotRuntime({
  // @ts-expect-error -- ADDED: TS18004, `agents` is never defined on the page
  agents,
  a2ui: { injectA2UITool: false, agents: ["shop"] },
});
return runtime; // ADDED
} // ADDED

function after() { // ADDED
// Nothing: a run that carries a catalog gets the render_ui tool and the guide.
// To force or limit it: generativeUI: true, or generativeUI: { agents: ["shop"] }.
// @ts-expect-error -- ADDED: TS18004, `agents` is never defined on the page
const runtime = new CopilotRuntime({ agents });
return runtime; // ADDED
} // ADDED

void before; // ADDED
void after; // ADDED
