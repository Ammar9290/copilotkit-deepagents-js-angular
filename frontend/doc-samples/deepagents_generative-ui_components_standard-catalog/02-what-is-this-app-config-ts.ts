// title="src/app/app.config.ts"
import { provideGenerativeUI, standardUI } from "@copilotkit/angular/generative-ui";

providers: [
  provideCopilotKit({ runtimeUrl: "/api/copilotkit" }),
  provideGenerativeUI({ ui: standardUI }),
],
