// ADDED: the page's error config names `MyFallback` and describes it ("A component with the inputs `message`
// and `componentId`, and `retry` if it declares it") but never prints it. A minimal one with those inputs.
import { Component, input } from "@angular/core";

@Component({
  selector: "app-my-fallback",
  template: `
    <p>{{ componentId() }} failed: {{ message() }}</p>
    @if (retry(); as retry) {
      <button (click)="retry()">Try again</button>
    }
  `,
})
export class MyFallback {
  readonly message = input<string>();
  readonly componentId = input<string>();
  readonly retry = input<() => void>();
}
