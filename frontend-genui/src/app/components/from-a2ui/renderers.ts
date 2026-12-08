// ADDED: the reader's own renderers. The page converts an existing catalog ("Your renderers stay as they are")
// and never prints `Airport` or `Arrow`; owner decision 2026-12-08: minimal stand-ins, a minor note.
import { Component, input } from "@angular/core";

@Component({
  selector: "app-airport",
  template: `<span class="airport"><strong>{{ code() }}</strong> <small>{{ city() }}</small></span>`,
})
export class Airport {
  readonly code = input<string>();
  readonly city = input<string>();
}

@Component({
  selector: "app-arrow",
  template: `<span aria-hidden="true">→</span>`,
})
export class Arrow {}
