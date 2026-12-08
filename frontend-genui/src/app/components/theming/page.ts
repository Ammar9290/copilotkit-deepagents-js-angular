// ADDED (harness): the Theming demo root. A tab per theme of the page, each on standardUI:
//   theme       the page's first `theme` (app.config.ts), verbatim
//   dark mode   the "Colors for each mode" theme, with the `dark` class on <html> (the page's rule)
//   map styles  the `mapStyle` theme (tiles.example.com, as printed); no map provider, so a Map is a list
//   css         no theme; the page's `.a2ui-surface` CSS rule instead
import { Component, ViewEncapsulation } from "@angular/core";
import { CopilotChat, provideCopilotKit } from "@copilotkit/angular";
import { provideGenerativeUI, standardUI, type GenerativeUITheme } from "@copilotkit/angular/generative-ui";
import { activeTab, HarnessFrame } from "../harness/frame";
import { appConfig } from "./app.config";
import { darkModeTheme, mapStylesTheme } from "./themes";

const TABS = [
  { id: "theme", label: "theme" },
  { id: "dark", label: "dark mode" },
  { id: "map", label: "map styles" },
  { id: "css", label: "CSS" },
];

@Component({
  selector: "app-root",
  imports: [CopilotChat, HarnessFrame],
  encapsulation: ViewEncapsulation.None,
  template: `
    <harness-frame heading="Theming — standardUI + theme" [tabs]="tabs" [active]="active">
      <copilot-chat [class.theming-css-tab]="active === 'css'" />
    </harness-frame>
  `,
  styles: `
    /* "Set variables in CSS", verbatim, scoped to the CSS tab (ADDED: .theming-css-tab) */
    .theming-css-tab .a2ui-surface {
      --a2ui-color-accent: #d97706;
    }
  `,
})
export class ThemingApp {
  protected readonly tabs = TABS;
  protected readonly active = activeTab(TABS);
}

export function page() {
  const tab = activeTab(TABS);
  if (tab === "theme") return { App: ThemingApp, appConfig };
  if (tab === "dark") document.documentElement.classList.add("dark"); // the page's <html class="dark">
  const theme: GenerativeUITheme | undefined = tab === "dark" ? darkModeTheme : tab === "map" ? mapStylesTheme : undefined;
  return {
    App: ThemingApp,
    appConfig: {
      providers: [
        provideCopilotKit({ runtimeUrl: "http://localhost:8600/api/copilotkit" }), // CHANGED: as app.config.ts
        provideGenerativeUI({ ui: standardUI, ...(theme ? { theme } : {}) }),
      ],
    },
  };
}
