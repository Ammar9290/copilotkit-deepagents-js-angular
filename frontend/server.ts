/**
 * Copilot Runtime for this harness.
 *
 * Shape: "Setting up the runtime" on
 * https://docs.copilotkit.ai/angular/deepagents/backend/copilot-runtime —
 * `CopilotRuntime` from `@copilotkit/runtime/v2` with an explicit
 * `InMemoryAgentRunner`. That page's sample is a Next.js route; Angular has
 * no server route, so the handler is `createCopilotNodeListener` from
 * `@copilotkit/runtime/v2/node`, the plain-Node handler the same page names in
 * its v1-migration callout and Runtime HTTP endpoints lists as multi-route.
 *
 * The DeepAgents binding is NOT from the docs. The quickstart's backend step
 * says to continue with the Copilot Runtime guide "for its runtime adapter",
 * and that guide never shows one for DeepAgents. `LangGraphAgent` from
 * `@copilotkit/runtime/langgraph` is what this repo used before; the graph is
 * still a LangGraph server (`createDeepAgent` in backend/agent.ts, served by
 * `langgraph dev` on :2024 as the `sample_agent` graph).
 *
 * Agent keys. The frontend can only ask for a key of `agents`
 * ("Which name identifies an agent"). Doc snippets address four ids, so each
 * is registered against the same graph and runs verbatim:
 *   default        — every prebuilt component with no agentId
 *   support        — Prebuilt Components, Threads Drawer, Headless Threads
 *   ticketing      — Headless Interrupts
 *   research-agent — Connect AG-UI agents
 * Each gets its own `LangGraphAgent` instance; the adapter keeps per-agent run
 * state. `echo` is the doc's `EchoAgent` from Write your own AG-UI agent,
 * registered under its own key so the graph keeps `default`.
 *
 * No `intelligence` here: Copilot Runtime's setup uses a runner, and
 * AgentRunner and persistence says an Intelligence runtime accepts no
 * `runner`. The Intelligence steps are quoted on the Runtime HTTP endpoints
 * route instead.
 */
import { createServer } from "node:http";
import { CopilotRuntime, InMemoryAgentRunner } from "@copilotkit/runtime/v2";
import { createCopilotNodeListener } from "@copilotkit/runtime/v2/node";
import { LangGraphAgent } from "@copilotkit/runtime/langgraph";

import { EchoAgent } from "./runtime/echo-agent";
// ADDED (harness): the sidebar's Advanced Configuration page (Built-in Agent) shows only
// `new BuiltInAgent({...})` snippets; each runnable one is registered on its own runtime below.
// Ported from the claude-sdk-typescript/angular harness.
import { BuiltInAgent } from "@copilotkit/runtime/v2";
import * as advancedConfiguration from "./agents/advanced-configuration";

// `langgraph dev` from backend/ serves the LangGraph API on port 2024.
const deploymentUrl =
  process.env["DEEPAGENTS_DEPLOYMENT_URL"] ?? "http://localhost:2024";

// The graph key in backend/langgraph.json.
const graphId = process.env["DEEPAGENTS_GRAPH_ID"] ?? "sample_agent";

const deepAgent = () => new LangGraphAgent({ deploymentUrl, graphId });

const runtime = new CopilotRuntime({
  agents: {
    default: deepAgent(),
    support: deepAgent(),
    ticketing: deepAgent(),
    "research-agent": deepAgent(),
    echo: new EchoAgent(),
  },
  runner: new InMemoryAgentRunner(),
});

// ADDED (harness): runtime for the Advanced Configuration snippets, on the same port under
// /api/copilotkit-builtin. OpenAI models run on gpt-6-luna (user's instruction).
const builtInAgentRuntime = new CopilotRuntime({
  agents: {
    "adv-tool-choice": advancedConfiguration.toolChoice(),
    "adv-system-prompt": advancedConfiguration.systemPrompt(),
    "adv-generation": advancedConfiguration.generationParameters(),
    "adv-openai-reasoning": advancedConfiguration.openAiReasoningEffort(),
    "adv-anthropic-thinking": advancedConfiguration.anthropicAdaptiveThinking(),
    "adv-overridable": advancedConfiguration.overridableProperties(),
    "adv-message-forwarding": advancedConfiguration.messageForwarding(),
    "adv-url-download": advancedConfiguration.urlAttachments(),
  } as Record<string, BuiltInAgent>,
});

const port = Number(process.env["PORT"] ?? 8200); // harness sets PORT=8600 (doc's own override, QA-RULES §4)

const listener = createCopilotNodeListener({
  runtime,
  basePath: "/api/copilotkit",
  cors: true,
});
// ADDED (harness): second listener for the Advanced Configuration page, routed by path.
const builtInAgentListener = createCopilotNodeListener({
  runtime: builtInAgentRuntime,
  basePath: "/api/copilotkit-builtin",
  cors: true,
});

createServer((req, res) =>
  req.url?.startsWith("/api/copilotkit-builtin")
    ? builtInAgentListener(req, res)
    : listener(req, res),
).listen(port, () => {
  console.log(
    `Copilot Runtime listening at http://localhost:${port}/api/copilotkit`,
  );
  console.log(`DeepAgents graph "${graphId}" at ${deploymentUrl}`);
});
