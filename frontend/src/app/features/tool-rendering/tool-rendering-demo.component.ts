/**
 * Harness code: switches between the doc's two registrations.
 *
 * Both register a tool named `getWeather`, so only one is ever mounted. Each
 * registration is removed when its component's injector is destroyed, which
 * is what the `@if` does on every switch.
 */
import { Component, signal } from '@angular/core';

import { WeatherFrontendToolComponent } from './weather-frontend-tool.component';
import { WeatherRenderOnlyComponent } from './weather-render-only.component';

type Mode = 'frontend' | 'render-only';

@Component({
  selector: 'app-tool-rendering-demo',
  imports: [WeatherFrontendToolComponent, WeatherRenderOnlyComponent],
  template: `
    <div class="flex h-full flex-col">
      <div class="flex shrink-0 gap-2 border-b border-slate-200 bg-slate-50 px-4 py-2 text-sm" role="group" aria-label="Registration">
        <button
          type="button"
          class="rounded-md px-3 py-1 font-medium"
          [class]="mode() === 'frontend' ? 'bg-indigo-600 text-white' : 'bg-white text-slate-700 ring-1 ring-slate-300'"
          [attr.aria-pressed]="mode() === 'frontend'"
          (click)="mode.set('frontend')"
        >
          registerFrontendTool
        </button>
        <button
          type="button"
          class="rounded-md px-3 py-1 font-medium"
          [class]="mode() === 'render-only' ? 'bg-indigo-600 text-white' : 'bg-white text-slate-700 ring-1 ring-slate-300'"
          [attr.aria-pressed]="mode() === 'render-only'"
          (click)="mode.set('render-only')"
        >
          registerRenderToolCall
        </button>
      </div>
      <div class="min-h-0 flex-1">
        @if (mode() === 'frontend') {
          <app-weather-frontend-tool />
        } @else {
          <app-weather-render-only />
        }
      </div>
    </div>
  `,
})
export class ToolRenderingDemoComponent {
  protected readonly mode = signal<Mode>('frontend');
}
