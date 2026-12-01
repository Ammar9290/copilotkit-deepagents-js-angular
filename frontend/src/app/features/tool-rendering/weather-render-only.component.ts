/**
 * Tool Call Rendering — "Use `registerRenderToolCall` instead when the tool
 * runs on the server". The call is verbatim.
 * https://docs.copilotkit.ai/angular/deepagents/generative-ui/tool-rendering
 *
 * Broken as published against this stack: the renderer matches the agent's
 * tool by exact name. The DeepAgents graph (backend/agent.ts) declares
 * `get_weather` with a `location` argument, not `getWeather(city)`, so the
 * server tool runs and the agent answers in plain text, and this card never
 * renders.
 *
 * The wrapper component is harness code; the call needs an injection context.
 */
import { Component } from '@angular/core';
import { CopilotChat, registerRenderToolCall } from '@copilotkit/angular';
import { z } from 'zod';

import { WeatherCardComponent } from './weather-card.component';

@Component({
  selector: 'app-weather-render-only',
  imports: [CopilotChat],
  template: `<div style="height: 100%"><copilot-chat /></div>`,
})
export class WeatherRenderOnlyComponent {
  constructor() {
    registerRenderToolCall({
      name: "getWeather",
      args: z.object({ city: z.string() }),
      component: WeatherCardComponent,
    });
  }
}
