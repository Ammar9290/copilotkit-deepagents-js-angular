import { NgComponentOutlet } from '@angular/common';
import { Component, computed, input } from '@angular/core';

import { DemoFrame } from '../components/demo-frame';
import { DEMOS } from './demos';

/** Mounts the demo registered for a doc route inside the chrome-free frame. */
@Component({
  selector: 'app-demo-host',
  imports: [DemoFrame, NgComponentOutlet],
  template: `
    <app-demo-frame [backTo]="path()">
      @if (demo(); as component) {
        <ng-container *ngComponentOutlet="component" />
      }
    </app-demo-frame>
  `,
})
export default class DemoHost {
  /** Doc route path, bound from route data. */
  readonly path = input.required<string>();

  protected readonly demo = computed(() => DEMOS[this.path()]);
}
