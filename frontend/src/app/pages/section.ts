import { Component, computed, input } from '@angular/core';

import { RouteHeader } from '../components/route-header';
import { Callout, Panel, SourceCode, TryIt } from '../components/ui';
import { docPathToSlug, normalizeDocPath } from '../lib/doc-sync/paths';
import { SOURCES } from '../lib/generated-sources';
import { findRoute } from '../lib/nav-config';
import { SECTIONS } from '../lib/sections';

/**
 * One page for every doc route. Content comes from `lib/sections.ts`; the
 * quoted doc code comes from `doc-samples/<doc slug>/`, so every code block on
 * the doc page is listed whether or not this repo mounts it.
 */
@Component({
  selector: 'app-section-page',
  imports: [RouteHeader, Panel, Callout, TryIt, SourceCode],
  template: `
    <app-route-header [path]="path()" />

    <div class="space-y-6">
      @let content = section();

      @if (content.tryIt) {
        <ui-try-it><p [innerHTML]="content.tryIt"></p></ui-try-it>
      }

      @for (note of content.notes ?? []; track note.title) {
        <ui-callout [title]="note.title" [tone]="note.tone ?? 'info'">
          <p [innerHTML]="note.body"></p>
        </ui-callout>
      }

      @for (panel of content.panels ?? []; track panel.heading) {
        <ui-panel [heading]="panel.heading">
          @if (panel.body) {
            <p class="mb-3 text-sm" [innerHTML]="panel.body"></p>
          }
          <div class="space-y-4">
            @for (source of panel.sources ?? []; track source) {
              <ui-source [path]="source" />
            }
          </div>
        </ui-panel>
      }

      <ui-panel [heading]="'Quoted from the doc page (' + quoted().length + ')'">
        @if (quoted().length === 0) {
          <p class="text-sm">
            No code blocks are stored for this page. Run a sync on
            <code>/doc-sync</code>, then <code>npm run gen:sources</code>.
          </p>
        } @else {
          <p class="mb-3 text-sm">
            Every fenced block on the doc page, in order, extracted from the
            stored snapshot. Only the docs site's <code>[!code highlight]</code>
            markers are removed.
          </p>
          <div class="space-y-3">
            @for (sample of quoted(); track sample) {
              <details class="group" [open]="content.quotedOpen ?? false">
                <summary
                  class="cursor-pointer font-mono text-xs text-[var(--ink-soft)] hover:text-[var(--accent-ink)]"
                >
                  {{ sample.split('/').pop() }}
                </summary>
                <div class="mt-2">
                  <ui-source [path]="sample" note="quoted · not mounted" />
                </div>
              </details>
            }
          </div>
        }
      </ui-panel>
    </div>
  `,
})
export default class SectionPage {
  /** Bound from route data. */
  readonly path = input.required<string>();

  protected readonly section = computed(() => SECTIONS[this.path()] ?? {});

  protected readonly quoted = computed(() => {
    const route = findRoute(this.path());
    if (!route) return [];
    const prefix = `doc-samples/${docPathToSlug(normalizeDocPath(route.docPath))}/`;
    return Object.keys(SOURCES)
      .filter((key) => key.startsWith(prefix))
      .sort();
  });
}
