/**
 * Harness host for CSS Customization — "Scope CSS changes".
 * https://docs.copilotkit.ai/angular/deepagents/custom-look-and-feel/css
 *
 * The doc's CSS (verbatim, at the end of src/styles.css) targets
 * `.support-chat`, and says to "put a scope class on your feature host". The
 * doc does not show that host, so this is it: one wrapper with the class and a
 * real height, and a default `copilot-chat` inside.
 */
import { Component } from '@angular/core';
import { CopilotChat } from '@copilotkit/angular';

@Component({
  selector: 'app-scoped-chat',
  imports: [CopilotChat],
  template: `
    <div class="support-chat" style="height: 100%">
      <copilot-chat />
    </div>
  `,
})
export class ScopedChatComponent {}
