// https://docs.copilotkit.ai/deepagents/generative-ui/components/theming — the page's shared (untabbed)
// `theme:` fragments, verbatim; each sits in a `const` object literal (ADDED), the minimum to compile it.
import type { GenerativeUITheme } from "@copilotkit/angular/generative-ui"; // ADDED

//#region colors-for-each-mode
const darkMode = {
theme: {
  "--a2ui-color-accent": "#d97706",
  dark: {
    "--a2ui-color-panel": "#1f2937",
    "--a2ui-color-surface": "#111827",
  },
},
};
//#endregion

//#region the-map
const mapStyles = {
theme: {
  mapStyle: "https://tiles.example.com/light.json",
  dark: { mapStyle: "https://tiles.example.com/dark.json" },
},
};
//#endregion

export const darkModeTheme: GenerativeUITheme = darkMode.theme; // ADDED
export const mapStylesTheme: GenerativeUITheme = mapStyles.theme; // ADDED
