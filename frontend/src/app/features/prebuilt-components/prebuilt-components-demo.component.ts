/**
 * Harness code, not doc code: puts the doc's two components on one page.
 *
 * The "Open sidebar" button is the only addition. The doc's `AppComponent`
 * gives the sidebar no launcher, so without it the sidebar could never open.
 */
import { Component, viewChild } from '@angular/core';

import { AppComponent } from './app.component';
import { SupportChatComponent } from './support-chat.component';

@Component({
  selector: 'app-prebuilt-components-demo',
  imports: [SupportChatComponent, AppComponent],
  template: `
    <div class="space-y-4 p-6">
      <button
        type="button"
        class="rounded-md border border-slate-300 bg-white px-3 py-1.5 text-sm font-medium text-slate-800 hover:bg-slate-50"
        (click)="openSidebar()"
      >
        Open sidebar
      </button>
      <app-support-chat />
      <app-popup-sidebar />
    </div>
  `,
})
export class PrebuiltComponentsDemoComponent {
  private readonly surfaces = viewChild.required(AppComponent);

  protected openSidebar(): void {
    this.surfaces().sidebarOpen.set(true);
  }
}
