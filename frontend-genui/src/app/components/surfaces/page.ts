// ADDED (harness): the Surfaces demo root — the page's FeaturedProducts target and its standalone
// `sidebar-notes` target ("Scroll to the surface", verbatim) beside a chat, under the page's error config.
// `[products]="[]"` is the only value supplied: the page never says where `products` comes from.
import { Component, ViewEncapsulation } from "@angular/core";
import { CopilotChat } from "@copilotkit/angular";
import { CopilotGenerativeUISurface } from "@copilotkit/angular/generative-ui";
import { HarnessFrame } from "../harness/frame";
import { FeaturedProducts } from "./featured-products.component";
import { appConfig } from "./app.config";

@Component({
  selector: "app-root",
  imports: [CopilotChat, CopilotGenerativeUISurface, HarnessFrame, FeaturedProducts],
  encapsulation: ViewEncapsulation.None, // ADDED: so the page's CSS rule below applies as a global rule
  template: `
    <harness-frame heading="Surfaces — catalog: acme/shop@1">
      <div class="surfaces-grid">
        <div class="surfaces-targets">
          <p class="surfaces-label">target: featured</p>
          <app-featured-products [products]="[]" />
          <p class="surfaces-label">target: sidebar-notes</p>
          <!-- "Scroll to the surface", Angular tab, verbatim -->
          <copilot-generative-ui-surface id="sidebar-notes" [autoScroll]="false" />
        </div>
        <div class="surfaces-chat"><copilot-chat /></div>
      </div>
    </harness-frame>
  `,
  styles: `
    /* "On the web, with a sticky header, give surfaces some room at the top in your CSS", verbatim */
    [data-generative-ui-surface] {
      scroll-margin-top: 6rem;
    }

    /* ADDED (harness layout) */
    .surfaces-grid { display: grid; grid-template-columns: 1fr 1fr; height: 100%; }
    .surfaces-targets { overflow-y: auto; padding: 24px; }
    .surfaces-label { margin: 16px 0 6px; font-size: 12px; font-weight: 600; text-transform: uppercase; color: #64748b; }
    .surfaces-chat { min-height: 0; border-left: 1px solid #e2e8f0; }
    .surfaces-chat > * { height: 100%; }
  `,
})
export class SurfacesApp {}

export function page() {
  return { App: SurfacesApp, appConfig };
}
