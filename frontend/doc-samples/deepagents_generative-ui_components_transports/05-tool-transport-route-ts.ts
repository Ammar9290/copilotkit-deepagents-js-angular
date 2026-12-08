// title="app/api/copilotkit/route.ts"
const runtime = new CopilotRuntime({
  agents: { default: agent },
  generativeUI: true,
});
