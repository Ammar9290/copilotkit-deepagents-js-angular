// title="src/copilotkit.ts"
const agent = new BuiltInAgent({
  model: "openai:gpt-6-luna",
  maxSteps: 5,
  tools: [searchDocs, createTicket],
});
