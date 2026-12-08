// title="src/app/app.config.ts"
providers: [
  provideCopilotKit({ runtimeUrl: "/api/copilotkit" }),
  provideGenerativeUI({ ui: shopUI }),
],
