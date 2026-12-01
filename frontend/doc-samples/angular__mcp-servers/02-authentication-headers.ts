const builtInAgent = new BuiltInAgent({
  model: "openai:gpt-6-luna",
  mcpServers: [
    {
      type: "sse",
      url: "https://my-mcp-server.example.com/sse",
      headers: {
        Authorization: `Bearer ${process.env.MCP_API_KEY}`,
      },
    },
  ],
});
