// title="src/app/app.config.ts"
provideCopilotKit({
  runtimeUrl: "/api/copilotkit",
  properties: {
    model: "anthropic/claude-sonnet-4-6",
    temperature: 0.3,
  },
})
