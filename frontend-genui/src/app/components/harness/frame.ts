// ADDED (harness, 2026-12-08): the frame around each Components and surfaces sub-page demo — a title bar, one
// link per tab of the page (each tab is a different root provider config, so a tab is a full page load), and
// the page's content. Nothing here comes from the docs.
import { Component, input } from "@angular/core";

export interface FrameTab {
  id: string;
  label: string;
}

@Component({
  selector: "harness-frame",
  template: `
    <div class="hf">
      <header class="hf-bar">
        <strong>{{ heading() }}</strong>
        @for (tab of tabs(); track tab.id) {
          <a [href]="'?tab=' + tab.id" [class.on]="tab.id === active()">{{ tab.label }}</a>
        }
        @if (hint()) {
          <span class="hf-hint">{{ hint() }}</span>
        }
      </header>
      <div class="hf-body"><ng-content /></div>
    </div>
  `,
  styles: `
    :host { display: block; height: 100vh; }
    .hf { display: flex; flex-direction: column; height: 100%; font-family: system-ui, sans-serif; }
    .hf-bar { display: flex; flex-wrap: wrap; align-items: center; gap: 6px; padding: 8px 16px; border-bottom: 1px solid #e2e8f0; font-size: 14px; }
    .hf-bar strong { margin-right: 12px; }
    .hf-bar a { padding: 3px 10px; border-radius: 6px; color: #475569; text-decoration: none; }
    .hf-bar a.on { background: #0f172a; color: #fff; }
    .hf-hint { margin-left: auto; color: #64748b; font-size: 12px; }
    .hf-body { flex: 1; min-height: 0; }
    :host ::ng-deep .hf-body > * { display: block; height: 100%; }
  `,
})
export class HarnessFrame {
  readonly heading = input.required<string>();
  readonly tabs = input<FrameTab[]>([]);
  readonly active = input<string>("");
  readonly hint = input<string>("");
}

/** The `?tab=` of the current URL, or the first tab. */
export function activeTab(tabs: FrameTab[]): string {
  const tab = new URLSearchParams(location.search).get("tab");
  return tabs.some((t) => t.id === tab) ? (tab as string) : tabs[0]!.id;
}
