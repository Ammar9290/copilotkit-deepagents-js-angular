/**
 * Tool Call Rendering — "Pass the class as `component` when the tool runs in
 * the browser". The `registerFrontendTool` call is verbatim.
 * https://docs.copilotkit.ai/angular/deepagents/generative-ui/tool-rendering
 *
 * Broken as published against this stack: the handler fetches
 * `/api/weather?city=…`, and nothing here serves that route. On `ng serve`
 * the request falls through to the Angular SSR server, which answers with the
 * app's HTML — so the card's `call.result` is an HTML document, not weather.
 *
 * The wrapper component is harness code; the call needs an injection context.
 */
import { Component } from '@angular/core';
import { CopilotChat, registerFrontendTool } from '@copilotkit/angular';
import { z } from 'zod';

import { WeatherCardComponent } from './weather-card.component';

@Component({
  selector: 'app-weather-frontend-tool',
  imports: [CopilotChat],
  template: `<div style="height: 100%"><copilot-chat /></div>`,
})
export class WeatherFrontendToolComponent {
  constructor() {
    registerFrontendTool({
      name: "getWeather",
      description: "Get the current weather for a city",
      parameters: z.object({ city: z.string() }),
      component: WeatherCardComponent,
      handler: async ({ city }, { signal }) => {
        const response = await fetch(`/api/weather?city=${encodeURIComponent(city)}`, {
          signal,
        });
        return response.text();
      },
    });
  }
}
